package app.yidian.chinese;

import android.content.Context;
import android.content.Intent;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;

/** Today's ten words. A big widget lists them all; a smaller one turns pages; the smallest shows one word. */
public class WordsWidget extends WidgetBase {
    @Override
    RemoteViews draw(Context context, int id, float width, float height) {
        Deck deck = Deck.load(context);
        if (deck.isEmpty()) return empty(context, "daily");
        JSONArray words = deck.words();
        int count = words.length();
        int page = Deck.prefs(context).getInt("page" + id, 0);

        if (height < 120) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_word_small);
            JSONArray word = words.optJSONArray(page % count);
            word(views, word.optString(0), word.optString(1));
            views.setTextViewText(R.id.english, word.optString(2));
            views.setOnClickPendingIntent(android.R.id.background, open(context, "daily"));
            views.setOnClickPendingIntent(R.id.next, tap(context, id, "next", null));
            return views;
        }

        // Fit as many rows as the size allows, in two columns when there is room.
        int space = (int) height - 24 - 56;
        int columns = width >= 330 && space / 40 < count ? 2 : 1;
        boolean tall = (width - 24) / columns < 230;
        int rows = Math.max(1, Math.min(space / (tall ? 54 : 40), (count + columns - 1) / columns));
        int fit = rows * columns;
        int pages = (count + fit - 1) / fit;
        int start = page % pages * fit;

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_words);
        views.setTextViewText(R.id.day, String.valueOf(deck.day()));
        views.setTextViewText(R.id.title, deck.title());
        views.setTextViewText(R.id.status, deck.isDone() ? "Done for today" : "Today's 10 words");
        views.setViewVisibility(R.id.titles, width < 170 ? View.INVISIBLE : View.VISIBLE);
        views.setViewVisibility(R.id.next, pages > 1 ? View.VISIBLE : View.GONE);
        views.setOnClickPendingIntent(R.id.next, tap(context, id, "next", null));
        views.setOnClickPendingIntent(android.R.id.background, open(context, "daily"));
        views.setViewVisibility(R.id.column2, columns == 2 ? View.VISIBLE : View.GONE);
        int[] targets = {R.id.column1, R.id.column2};
        for (int c = 0; c < 2; c++) {
            views.removeAllViews(targets[c]);
            for (int r = 0; c < columns && r < rows; r++) {
                int i = start + c * rows + r;
                RemoteViews row = new RemoteViews(context.getPackageName(),
                        tall ? R.layout.widget_row_tall : R.layout.widget_row);
                if (i < count) {
                    JSONArray word = words.optJSONArray(i);
                    word(row, word.optString(0), word.optString(1));
                    row.setTextViewText(R.id.english, word.optString(2));
                    boolean last = r == rows - 1 || i == count - 1;
                    row.setInt(R.id.row, "setBackgroundResource", rows == 1 ? R.drawable.w_row_one
                            : r == 0 ? R.drawable.w_row_top : last ? R.drawable.w_row_bottom : R.drawable.w_row);
                } else {
                    // Keeps the rows of a short last page the same height.
                    row.setViewVisibility(R.id.row, View.INVISIBLE);
                }
                views.addView(targets[c], row);
            }
        }
        return views;
    }

    @Override
    void tapped(Context context, Intent intent) {
        String key = "page" + intent.getIntExtra("id", 0);
        int page = Deck.prefs(context).getInt(key, 0);
        Deck.prefs(context).edit().putInt(key, (page + 1) % 2520).apply();
    }
}
