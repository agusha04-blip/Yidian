package app.yidian.chinese;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.view.View;
import android.widget.RemoteViews;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

/** What both widgets share: drawing for the current size, and taps. */
abstract class WidgetBase extends AppWidgetProvider {
    /** Builds the widget for a size in dp. */
    abstract RemoteViews draw(Context context, int id, float width, float height);

    /** Handles a tap on one of the widget's own buttons. */
    abstract void tapped(Context context, Intent intent);

    static void refresh(Context context) {
        new WordsWidget().drawAll(context);
        new CardWidget().drawAll(context);
    }

    void drawAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        onUpdate(context, manager, manager.getAppWidgetIds(new ComponentName(context, getClass())));
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) update(context, manager, id);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle options) {
        update(context, manager, id);
    }

    private void update(Context context, AppWidgetManager manager, int id) {
        Bundle options = manager.getAppWidgetOptions(id);
        if (Build.VERSION.SDK_INT >= 31) {
            // One drawing for each size the launcher uses, such as upright and sideways.
            ArrayList<SizeF> sizes = options.getParcelableArrayList(AppWidgetManager.OPTION_APPWIDGET_SIZES);
            if (sizes != null && !sizes.isEmpty()) {
                Map<SizeF, RemoteViews> views = new HashMap<>();
                for (SizeF size : sizes) {
                    if (views.size() < 8) views.put(size, draw(context, id, size.getWidth(), size.getHeight()));
                }
                manager.updateAppWidget(id, new RemoteViews(views));
                return;
            }
        }
        int width = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
        int height = options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0);
        manager.updateAppWidget(id, draw(context, id, width > 0 ? width : 250, height > 0 ? height : 180));
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = intent.getAction();
        if (action != null && action.startsWith("app.yidian.chinese.")) {
            tapped(context, intent);
            refresh(context);
        } else {
            super.onReceive(context, intent);
        }
    }

    /** A tap that stays on the home screen. */
    PendingIntent tap(Context context, int id, String action, String word) {
        Intent intent = new Intent(context, getClass()).setAction("app.yidian.chinese." + action)
                .putExtra("id", id).putExtra("word", word);
        return PendingIntent.getBroadcast(context, id * 8 + action.length() % 8, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** A tap that opens a screen of the app. */
    static PendingIntent open(Context context, String page) {
        Intent intent = new Intent(context, MainActivity.class).setAction("open." + page).putExtra("page", page)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(context, 0, intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static RemoteViews empty(Context context, String page) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_empty);
        views.setOnClickPendingIntent(android.R.id.background, open(context, page));
        return views;
    }

    /** Fills in a word and its pinyin. */
    static void word(RemoteViews views, String hz, String py) {
        views.setTextViewText(R.id.word, hz);
        views.setTextViewText(R.id.pinyin, py);
        views.setViewVisibility(R.id.pinyin, View.VISIBLE);
    }
}
