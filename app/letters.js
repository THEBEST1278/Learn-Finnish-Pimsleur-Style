// Finnish sounds and spelling, for the Sounds tab. Finnish is written exactly as it is said: every letter has
// one sound, always, and a double letter is simply held longer. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Finnish voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: "Sounds 1 · Vowels",
        items: [
          S("a", 'vowel', "a", "sauna", "ah", "A is ah, as in father, never the a of cat", ex("Sauna on kuuma.", "The sauna is hot.")),
          S("ae", 'vowel', "ä", "päivä", "a", "A with two dots is the a of cat, said clearly. It is a letter of its own, not a kind of a", ex("Hyvää päivää!", "Hello!")),
          S("o", 'vowel', "o", "iso", "o", "O is a short, round o, as in the British hot", ex("Se on iso.", "It's big.")),
          S("oe", 'vowel', "ö", "työ", "eu", "O with two dots: say eh, and round your lips as if for oh. It is close to the u of British fur", ex("Hyvää yötä!", "Good night!")),
          S("u", 'vowel', "u", "kuka", "u", "U is oo, short, with round lips, as in put", ex("Kuka tuo on?", "Who is that?")),
          S("y", 'vowel', "y", "hyvä", "ew", "Y is always a vowel: say ee, keep your tongue there, and round your lips", ex("Hyvä!", "Good!")),
          S("ei", 'vowel', "e, i", "nimi", "e, i", "E is the e of bed and i the i of sit. They keep their sound even at the end of a word: nimi, a name", ex("Mikä sinun nimesi on?", "What's your name?"), ["e", "i"]),
        ],
      },
      {
        key: 'long', title: "Sounds 2 · Long and short",
        items: [
          S("aa", 'vowel', "aa", "saa", "aah", "A double vowel is the same sound held twice as long. Length changes the word: tuli is a fire, tuuli is the wind", ex("Kyllä, saa.", "Yes, you may.")),
          S("uu", 'vowel', "uu", "kuuma", "oo", "Double u is a long oo, as in moon", ex("Kuuma kahvi.", "A hot coffee.")),
          S("ii", 'vowel', "ii", "kiitos", "ee", "Double i is a long ee, as in see", ex("Paljon kiitoksia!", "Thank you very much!")),
          S("aeae", 'vowel', "ää", "hyvää", "aa", "Double a with dots is the a of cat, held long", ex("Kiitos, hyvää.", "I'm fine, thanks.")),
          S("kk", 'cons', "kk, pp, tt", "kukka", "k-k", "A double consonant is held too: stop for a moment before you let it go. Kuka is who, kukka is a flower", ex("Missä on kauppa?", "Where is the shop?"), ["kk", "pp", "tt"]),
        ],
      },
      {
        key: 'glides', title: "Sounds 3 · Two vowels together",
        items: [
          S("uo", 'vowel', "uo", "Suomi", "wo", "U and o glide in one breath: Suomi, Finland", ex("Tervetuloa Suomeen!", "Welcome to Finland!")),
          S("ie", 'vowel', "ie", "tiedän", "ye", "I and e glide in one breath: ee-eh, quickly", ex("En tiedä.", "I don't know.")),
          S("yoe", 'vowel', "yö", "yö", "weu", "Y and ö glide in one breath. Yö is night, a whole word made of vowels", ex("Hyvää yötä!", "Good night!")),
          S("ai", 'vowel', "ai, äi", "maito", "ai", "A and i are the sound of eye. With dots, äi starts from the a of cat: äiti, a mother", ex("Tee maidolla, kiitos.", "A tea with milk, please."), ["ai", "äi"]),
          S("au", 'vowel', "au", "kauppa", "ow", "A and u are ow, as in now. That is why sauna is SOW-nah", ex("Mennäänkö saunaan?", "Shall we go to the sauna?")),
        ],
      },
      {
        key: 'cons', title: "Sounds 4 · Letters that surprise",
        items: [
          S("j", 'cons', "j", "juna", "y", "J is y, as in yes", ex("Milloin juna lähtee?", "When does the train leave?")),
          S("r", 'cons', "r", "ruoka", "r", "R is rolled with the tip of the tongue, always, also at the end", ex("Hyvä ravintola.", "A good restaurant.")),
          S("h", 'cons', "h", "kahvi", "h", "H is said everywhere, also before a consonant: kahvi, with a breath before the v", ex("Yksi kahvi, kiitos.", "A coffee, please.")),
          S("nk", 'cons', "nk, ng", "kaupunki", "ng", "N k is ngk, as in sink. N g is a long ng, as in singing, and the g is never said", ex("Asun Helsingissä.", "I live in Helsinki."), ["nk", "ng"]),
          S("ptk", 'cons', "p, t, k", "talo", "p, t, k", "P, t and k are said without the puff of air they have in English", ex("Minä tulen kotiin.", "I'm coming home."), ["p", "t", "k"]),
          S("stress", 'spell', "1 – 2 – 3", "anteeksi", "1st", "The first syllable is always the strong one, in every word, however long", ex("Anteeksi, en ymmärrä.", "Sorry, I don't understand."), ["an"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
