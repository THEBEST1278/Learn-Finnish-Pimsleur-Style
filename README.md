# Learn Finnish by Ear

*Opi suomea kuuntelemalla*

A free, audio-first course in **Finnish** (*suomi*) for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start**. Every phrase
comes with a **pronunciation guide in English letters**: *kiitos* is *KEE-tos*, *hyvää huomenta* is
*HEW-vaa HWO-men-tah*, and the stressed syllable is in capitals.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Turkish by Ear and Learn Indonesian by Ear: the same method and engine, adapted
for Finnish.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** The letters that surprise, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep in
  step by hand. Finnish is written exactly as it is said, and the first syllable is always the strong one.
  *a* is ah, *ä* is a (as in cat), *y* is ew, *ö* is eu; a double letter is held longer (*aa* aah, *ää* aa,
  *ii* ee, *oo* aw, *uu* oo). Compounds the rules would divide wrongly are listed in `SPLIT`.
- **Sounds** ([app/letters.js](app/letters.js)): 23 cards in 4 groups: what the letters say: long and short, *ä*, *ö* and *y*,
  and the vowels that glide together (*uo*, *ie*, *yö*).
  **Read** shows phrases you know by ear in Finnish spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 13 cards that show how endings do the work of small words (*talo*,
  *talossa*, *talosta*, *taloon*), and how a word softens in the middle (*kauppa*, *kaupassa*).
- **Listen › Tricky sounds:** 17 sets a sound apart: a long or a short vowel (*tuli* / *tuuli*), one
  consonant or two (*kuka* / *kukka*), *a* or *ä* (*saari* / *sääri*), *u* or *y* (*suu* / *syy*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Finnish → English) and *How do you say…?* (English → Finnish).
- **One register.** The course teaches the standard everyday forms, with *sinä* for you, as Finns do with
  almost everyone. Spoken short forms (*mä*, *sä*, *oon*) are mentioned, not taught. Finnish doesn't change for
  a man or a woman, so both voices say the same words, apart from the learner's own name: Mikko's or Aino's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *kirja*, a book, in *kirjasto*, a library; *kone*, a
  machine, in *tietokone*, a computer; and the stories behind long words.
- **Songs:** *Jaakko kulta*, *Ukko Nooa*, the first verse of *Maamme*, and Psalm 23.

### The voices

Microsoft's Finnish neural voices, Harri (called Mikko here) and Noora (Aino), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 29** and **A2, Units 30 to 35**: 446 phrases, 35 conversations, 140 new sentences for
  listening, 4 songs, 23 sound cards, 13 word-building cards, 17 sound sets, 29 word stories and 14 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Finnish the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the word-building cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/fi.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('a-coffee', 'a coffee, please', 'Yksi kahvi, kiitos.'),
I('my-name', 'my name is {Mikko|Aino}', 'Minun nimeni on {Mikko|Aino}.'),   // the male voice's name | the female voice's
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
