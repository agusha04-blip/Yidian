package app.yidian.chinese;

import android.content.Context;
import android.content.SharedPreferences;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * The widgets' own copy of today's words and the flashcards. The app writes it with {@link #save};
 * answers given on the widget are also queued, and the app collects them with {@link #takeGrades}.
 */
final class Deck {
    static final long DAY = 86400000L;
    /** Days until a card returns, for each level from 0 to 5. The same steps as in the app. */
    static final int[] WAIT = {0, 1, 3, 7, 16, 35};

    static final class Card {
        final String hz;
        final String py;
        final String en;
        /** "due" for a card to repeat, "new" for one of today's words, "extra" for free practice. */
        final String kind;
        final int left;

        Card(String hz, String py, String en, String kind, int left) {
            this.hz = hz;
            this.py = py;
            this.en = en;
            this.kind = kind;
            this.left = left;
        }
    }

    private final SharedPreferences prefs;
    private final JSONObject data;

    private Deck(Context context) {
        prefs = prefs(context);
        JSONObject saved;
        try {
            saved = new JSONObject(prefs.getString("data", "{}"));
        } catch (JSONException e) {
            saved = new JSONObject();
        }
        data = saved;
        startDay();
    }

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("widgets", Context.MODE_PRIVATE);
    }

    static Deck load(Context context) {
        return new Deck(context);
    }

    static synchronized void save(Context context, String json) {
        prefs(context).edit().putString("data", json).apply();
    }

    static synchronized String takeGrades(Context context) {
        String grades = prefs(context).getString("grades", "[]");
        prefs(context).edit().remove("grades").apply();
        return grades;
    }

    /** On a new day, move to the next set if the last one was finished. */
    private void startDay() {
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        if (isEmpty() || today.compareTo(data.optString("date")) <= 0) return;
        try {
            JSONArray sets = data.getJSONArray("sets");
            if (data.optBoolean("done") && sets.length() > 1) {
                sets.remove(0);
                data.put("day", day() + 1).put("done", false).put("got", new JSONArray());
            }
            data.put("date", today);
            store();
        } catch (JSONException e) {
            // Keep showing the last set.
        }
    }

    private void store() {
        prefs.edit().putString("data", data.toString()).apply();
    }

    boolean isEmpty() {
        JSONArray sets = data.optJSONArray("sets");
        return sets == null || sets.length() == 0;
    }

    int day() {
        return data.optInt("day", 1);
    }

    boolean isDone() {
        return data.optBoolean("done");
    }

    boolean chineseFirst() {
        return "hz".equals(data.optString("front"));
    }

    String title() {
        return isEmpty() ? "" : data.optJSONArray("sets").optJSONObject(0).optString("title");
    }

    /** Today's words, each as [Chinese, pinyin, English]. */
    JSONArray words() {
        return isEmpty() ? new JSONArray() : data.optJSONArray("sets").optJSONObject(0).optJSONArray("words");
    }

    /** What to show now: cards to repeat, then today's new words, then free practice. */
    Card current() {
        if (isEmpty()) return null;
        JSONArray cards = data.optJSONArray("cards");
        long now = System.currentTimeMillis();
        JSONObject first = null;
        int due = 0;
        for (int i = 0; cards != null && i < cards.length(); i++) {
            JSONObject card = cards.optJSONObject(i);
            if (card == null || card.optLong("due") > now) continue;
            due++;
            if (first == null || card.optLong("due") < first.optLong("due")) first = card;
        }
        if (first != null) return new Card(first.optString("hz"), first.optString("py"), first.optString("en"), "due", due);

        JSONArray words = words();
        int count = words.length();
        if (count == 0) return null;
        int turn = prefs.getInt("turn", 0);
        if (!isDone()) {
            Set<String> got = got();
            int left = 0;
            JSONArray next = null;
            for (int i = 0; i < count; i++) {
                JSONArray word = words.optJSONArray((turn + i) % count);
                if (got.contains(word.optString(0))) continue;
                left++;
                if (next == null) next = word;
            }
            if (next != null) return new Card(next.optString(0), next.optString(1), next.optString(2), "new", left);
        }
        JSONArray word = words.optJSONArray(turn % count);
        return new Card(word.optString(0), word.optString(1), word.optString(2), "extra", 0);
    }

    private Set<String> got() {
        Set<String> got = new HashSet<>();
        JSONArray list = data.optJSONArray("got");
        for (int i = 0; list != null && i < list.length(); i++) got.add(list.optString(i));
        return got;
    }

    boolean isFlipped(Card card) {
        return card.hz.equals(prefs.getString("flipped", null));
    }

    void flip(Card card) {
        prefs.edit().putString("flipped", isFlipped(card) ? null : card.hz).apply();
    }

    /** Records an answer. It is ignored if the widget was showing an older card. */
    void grade(String hz, boolean known) {
        Card card = current();
        if (card == null || !card.hz.equals(hz)) return;
        long now = System.currentTimeMillis();
        try {
            if (card.kind.equals("due")) {
                JSONArray cards = data.getJSONArray("cards");
                for (int i = 0; i < cards.length(); i++) {
                    JSONObject saved = cards.getJSONObject(i);
                    if (!hz.equals(saved.optString("hz"))) continue;
                    int box = known ? Math.min(5, saved.optInt("box") + 1) : 0;
                    saved.put("box", box).put("due", now + WAIT[box] * DAY);
                }
            } else {
                // The next word starts just after this one, so a missed word comes round again.
                JSONArray words = words();
                for (int i = 0; i < words.length(); i++) {
                    if (hz.equals(words.getJSONArray(i).optString(0))) {
                        prefs.edit().putInt("turn", (i + 1) % words.length()).apply();
                    }
                }
                if (card.kind.equals("new") && known) {
                    JSONArray got = data.optJSONArray("got");
                    if (got == null) got = new JSONArray();
                    got.put(hz);
                    data.put("got", got);
                    if (card.left == 1) finishDay(now);
                }
            }
            if (!card.kind.equals("extra")) {
                JSONArray grades = new JSONArray(prefs.getString("grades", "[]"));
                grades.put(new JSONObject().put("hz", hz).put("ok", known).put("t", now).put("k", card.kind));
                prefs.edit().putString("grades", grades.toString()).apply();
            }
            prefs.edit().remove("flipped").apply();
            store();
        } catch (JSONException e) {
            // Nothing was recorded, so the same card stays.
        }
    }

    /** All ten words are known: they become cards that return tomorrow, as in the app. */
    private void finishDay(long now) throws JSONException {
        data.put("done", true);
        JSONArray cards = data.optJSONArray("cards");
        if (cards == null) cards = new JSONArray();
        Set<String> known = new HashSet<>();
        for (int i = 0; i < cards.length(); i++) known.add(cards.getJSONObject(i).optString("hz"));
        JSONArray words = words();
        for (int i = 0; i < words.length(); i++) {
            JSONArray word = words.getJSONArray(i);
            if (known.contains(word.optString(0))) continue;
            cards.put(new JSONObject().put("hz", word.optString(0)).put("py", word.optString(1)).put("en", word.optString(2))
                    .put("box", 1).put("due", now + DAY));
        }
        data.put("cards", cards);
    }
}
