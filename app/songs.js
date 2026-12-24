// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Finnish), en (meaning), gloss: [English, Finnish] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'jaakko',
    title: "Jaakko kulta",
    titleEn: "Dear Jaakko",
    artist: "Traditional · a children’s round",
    source: yt("Jaakko kulta lastenlaulu"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? Kulta is gold, and what you call someone dear. The easiest place to start.",
    sections: [
      { name: 'Song', lines: [
        { th: "Jaakko kulta, Jaakko kulta", en: "dear Jaakko, dear Jaakko", gloss: [["Jaakko", "Jaakko"], ["dear", "kulta"]] },
        { th: "herää jo, herää jo", en: "wake up now, wake up now", gloss: [["wake up", "herää"], ["now", "jo"]] },
        { th: "kellojasi soita, kellojasi soita", en: "ring your bells, ring your bells", gloss: [["ring", "soita"], ["your bells", "kellojasi"]] },
        { th: "pium, paum, poum", en: "ding, dang, dong", gloss: [["ding", "pium"], ["dang", "paum"], ["dong", "poum"]] },
      ] },
    ],
    words: [
      { id: 'song-kulta', en: "gold; dear", th: "Kulta." },
      { id: 'song-wake', en: "wake up!", th: "Herää!" },
      { id: 'song-bell', en: "a bell; a clock", th: "Kello." },
    ],
  },
  {
    id: 'nooa',
    title: "Ukko Nooa",
    titleEn: "Old Man Noah",
    artist: "Traditional · after a Swedish song by Bellman",
    source: yt("Ukko Nooa lastenlaulu"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Every Finnish child sings about old man Noah, who was a fine fellow, and who of course went to the sauna.",
    sections: [
      { name: 'Song', lines: [
        { th: "ukko Nooa, ukko Nooa", en: "old man Noah, old man Noah", gloss: [["old man", "ukko"], ["Noah", "Nooa"]] },
        { th: "oli kunnon mies", en: "was a fine man", gloss: [["was", "oli"], ["fine", "kunnon"], ["man", "mies"]] },
        { th: "kun hän meni saunaan", en: "when he went to the sauna", gloss: [["when", "kun"], ["he", "hän"], ["went", "meni"], ["to the sauna", "saunaan"]] },
        { th: "laittoi laukun naulaan", en: "he put his bag on the nail", gloss: [["he put", "laittoi"], ["his bag", "laukun"], ["on the nail", "naulaan"]] },
        { th: "ukko Nooa, ukko Nooa", en: "old man Noah, old man Noah", gloss: [["old man", "ukko"], ["Noah", "Nooa"]] },
        { th: "oli kunnon mies", en: "was a fine man", gloss: [["was", "oli"], ["fine", "kunnon"], ["man", "mies"]] },
      ] },
    ],
    words: [
      { id: 'song-man', en: "a man", th: "Mies." },
      { id: 'song-bag', en: "a bag", th: "Laukku." },
      { id: 'song-old', en: "an old man", th: "Ukko." },
    ],
  },
  {
    id: 'maamme',
    title: "Maamme",
    titleEn: "Our Land, the Finnish anthem",
    artist: "J. L. Runeberg, 1848 · Finnish words by Paavo Cajander, 1889",
    source: yt("Maamme laulu Suomen kansallislaulu"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. Finland and Estonia sing the same melody. Synnyinmaa is the land you were born in.",
    sections: [
      { name: 'Song', lines: [
        { th: "oi maamme, Suomi, synnyinmaa", en: "oh our land, Finland, land of our birth", gloss: [["oh", "oi"], ["our land", "maamme"], ["Finland", "Suomi"], ["land of our birth", "synnyinmaa"]] },
        { th: "soi, sana kultainen", en: "ring out, golden word", gloss: [["ring out", "soi"], ["golden", "kultainen"], ["word", "sana"]] },
        { th: "ei laaksoa, ei kukkulaa", en: "no valley, no hill", gloss: [["no", "ei"], ["valley", "laaksoa"], ["hill", "kukkulaa"]] },
        { th: "ei vettä, rantaa rakkaampaa", en: "no water, no shore more dear", gloss: [["no", "ei"], ["water", "vettä"], ["shore", "rantaa"], ["more dear", "rakkaampaa"]] },
        { th: "kuin kotimaa tää pohjoinen", en: "than this northern homeland", gloss: [["than", "kuin"], ["this", "tää"], ["northern", "pohjoinen"], ["homeland", "kotimaa"]] },
        { th: "maa kallis isien", en: "the dear land of our fathers", gloss: [["dear", "kallis"], ["land", "maa"], ["fathers", "isien"]] },
      ] },
    ],
    words: [
      { id: 'song-land', en: "a land, a country", th: "Maa." },
      { id: 'song-word', en: "a word", th: "Sana." },
      { id: 'song-homeland', en: "a homeland", th: "Kotimaa." },
      { id: 'song-shore', en: "a shore, a beach", th: "Ranta." },
    ],
  },
  {
    id: 'psalmi',
    title: "Herra on minun paimeneni",
    titleEn: "The Lord Is My Shepherd",
    artist: "Psalm 23 · from the Finnish Bible of 1776",
    source: yt("Herra on minun paimeneni psalmi 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23:1, in the words of the old Finnish Bible of 1776.",
    sections: [
      { name: 'Song', lines: [
        { th: "Herra on minun paimeneni", en: "the Lord is my shepherd", gloss: [["the Lord", "Herra"], ["is", "on"], ["my", "minun"], ["shepherd", "paimeneni"]] },
        { th: "ei minulta mitään puutu", en: "I lack nothing", gloss: [["I", "minulta"], ["lack", "puutu"], ["nothing", "mitään"]] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: "the Lord", th: "Herra." },
      { id: 'song-shepherd', en: "a shepherd", th: "Paimen." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
