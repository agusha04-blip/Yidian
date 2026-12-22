package app.yidian.chinese;

import android.content.Context;
import android.content.Intent;
import android.view.View;
import android.widget.RemoteViews;

/** Flashcards on the home screen: turn the card, then say whether you knew it. */
public class CardWidget extends WidgetBase {
    @Override
    RemoteViews draw(Context context, int id, float width, float height) {
        Deck deck = Deck.load(context);
        Deck.Card card = deck.current();
        if (card == null) return empty(context, "cards");
        boolean up = deck.isFlipped(card);
        boolean small = height < 130;
        boolean chinese = up || deck.chineseFirst();

        RemoteViews views = new RemoteViews(context.getPackageName(),
                small ? R.layout.widget_card_small : R.layout.widget_card);
        if (chinese) {
            word(views, card.hz, card.py);
        } else {
            views.setViewVisibility(R.id.pinyin, View.GONE);
            views.setTextViewText(R.id.word, card.en);
        }
        views.setTextViewText(R.id.english, up ? card.en
                : chinese ? "What does this mean?" : "In Chinese?");
        views.setInt(R.id.face, "setBackgroundResource", up ? R.drawable.w_card_back : R.drawable.w_card_front);
        views.setViewVisibility(R.id.again, up ? View.VISIBLE : View.GONE);
        views.setViewVisibility(R.id.got, up ? View.VISIBLE : View.GONE);
        views.setViewVisibility(R.id.turn, up ? View.GONE : View.VISIBLE);
        if (!small) {
            String status = card.kind.equals("due") ? card.left + " to repeat"
                    : card.kind.equals("new") ? card.left + " new today" : "Extra practice";
            views.setTextViewText(R.id.status, status);
            views.setViewVisibility(R.id.status, height < 190 ? View.GONE : View.VISIBLE);
            views.setOnClickPendingIntent(R.id.status, open(context, "cards"));
        }
        views.setOnClickPendingIntent(R.id.face, tap(context, id, "turn", card.hz));
        views.setOnClickPendingIntent(R.id.turn, tap(context, id, "turn", card.hz));
        views.setOnClickPendingIntent(R.id.again, tap(context, id, "again", card.hz));
        views.setOnClickPendingIntent(R.id.got, tap(context, id, "got", card.hz));
        return views;
    }

    @Override
    void tapped(Context context, Intent intent) {
        Deck deck = Deck.load(context);
        Deck.Card card = deck.current();
        String word = intent.getStringExtra("word");
        if (card == null || !card.hz.equals(word)) return;
        String action = String.valueOf(intent.getAction());
        if (action.endsWith(".turn")) deck.flip(card);
        if (action.endsWith(".again")) deck.grade(word, false);
        if (action.endsWith(".got")) deck.grade(word, true);
    }
}
