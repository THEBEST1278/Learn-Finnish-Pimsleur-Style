# Checking the Finnish: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches standard
   everyday Finnish with *sinä*, not the spoken short forms. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*kiitos* → *KEE-tos*). It is made by rules in
   [app/lang.js](../app/lang.js). Please look at long words: are the syllables divided in the right place?
   (`SPLIT` there holds the exceptions.)
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `fine`, `and-you` | *Kiitos, hyvää. Entä sinulle?*: natural as an everyday answer to *Mitä kuuluu?* |
| `whats-your-name` | *Mikä sinun nimesi on?* or simply *Mikä sun nimi on?*: is the standard form too stiff? |
| `bless-you` | *Terveydeksi!* after a sneeze: still the usual word? |
| `check-out` | *Milloin huone pitää luovuttaa?* |
| `arrive` | *Milloin laskeudumme?* for "when do we land?" |
| `hurts` | *Tähän sattuu* while pointing |
| `good-luck` | *Tsemppiä!* taught as "good luck, you can do it" |
| `more-steam`, `good-steam` | The sauna phrases: *Lisää löylyä?*, *Hyviä löylyjä!* |
| `i-think` | *Minusta se on hyvä* |
| `going-cook`, `visit` | *Aion kokata*, *Aion käydä vanhempieni luona*: or is the plain present more natural? |
| Tricky sounds | The word pairs, above all *vili* / *viili* and *talli* / *tälli* |
| `nooa` (song) | The words of *Ukko Nooa* as most people sing them? |
| `maamme` (song) | The first verse, letter for letter? |
| `psalmi` (song) | Psalm 23:1 as in the Bible of 1776? |
