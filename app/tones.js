// Finnish's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Finnish builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Finnish, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'person', title: "The ending says who", note: "Finnish puts I, you and we on the end of the verb, so the little words are often left out.",
      words: [W("puhun", "I speak"), W("puhut", "you speak"), W("puhuu", "he or she speaks"), W("puhumme", "we speak"), W("puhutte", "you speak (you all)"), W("puhuvat", "they speak")] },
    { key: 'inside', title: "In, out of, into", note: "Where English puts a small word in front, Finnish adds an ending: ssa is in, sta is out of, and a longer vowel with n is into.",
      words: [W("talo", "a house"), W("talossa", "in the house"), W("talosta", "out of the house"), W("taloon", "into the house")] },
    { key: 'at', title: "At, from, to", note: "The second set, for surfaces and open places: lla is at or on, lta is from, lle is to.",
      words: [W("asema", "a station"), W("asemalla", "at the station"), W("asemalta", "from the station"), W("asemalle", "to the station")] },
    { key: 'harmony', title: "Vowels that match", note: "A word has either a, o, u or their dotted sisters ä, ö, y, and the ending follows along: ssa or ssä.",
      words: [W("talossa", "in the house"), W("metsässä", "in the forest"), W("autolla", "by car"), W("pyörällä", "by bicycle")] },
    { key: 'my', title: "My and your", note: "My is ni at the end, your is si.",
      words: [W("nimi", "a name"), W("nimeni", "my name"), W("nimesi", "your name"), W("koti", "a home"), W("kotini", "my home"), W("kotisi", "your home")] },
    { key: 'ask', title: "Asking", note: "Add ko or kö and you have a question.",
      words: [W("on", "is"), W("onko", "is it?"), W("haluat", "you want"), W("haluatko", "do you want?"), W("menet", "you go"), W("menetkö", "are you going?")] },
    { key: 'no', title: "Saying no", note: "No is a verb: en, I don’t; et, you don’t; ei, he or she doesn’t. The other verb loses its ending.",
      words: [W("tiedän", "I know"), W("en tiedä", "I don’t know"), W("et tiedä", "you don’t know"), W("ei tiedä", "he or she doesn’t know")] },
    { key: 'some', title: "Some of it", note: "For some coffee, or after a number or a no, words take a, ä or ta. You hear this form all day long.",
      words: [W("kahvi", "coffee"), W("kahvia", "some coffee"), W("tee", "tea"), W("teetä", "some tea"), W("vesi", "water"), W("vettä", "some water")] },
    { key: 'many', title: "More than one", note: "T at the end makes it many.",
      words: [W("auto", "a car"), W("autot", "the cars"), W("lippu", "a ticket"), W("liput", "the tickets"), W("talo", "a house"), W("talot", "the houses")] },
    { key: 'grade1', title: "Double becomes single", note: "When an ending closes the syllable, kk, pp and tt lose one letter.",
      words: [W("kukka", "a flower"), W("kukan", "of the flower"), W("kauppa", "a shop"), W("kaupassa", "in the shop"), W("kortti", "a card"), W("kortilla", "with a card")] },
    { key: 'grade2', title: "K, p and t get softer", note: "In the same way p becomes v, t becomes d, and k often disappears.",
      words: [W("leipä", "bread"), W("leivän", "of the bread"), W("katu", "a street"), W("kadulla", "on the street"), W("jalka", "a foot"), W("jalan", "of the foot")] },
    { key: 'past', title: "Yesterday is an i", note: "To make the past, slip in an i.",
      words: [W("puhun", "I speak"), W("puhuin", "I spoke"), W("olen", "I am"), W("olin", "I was"), W("syön", "I eat"), W("söin", "I ate")] },
    { key: 'compound', title: "Words in a row", note: "Finnish builds long words out of short ones. Find the pieces and they stop being long.",
      words: [W("jää", "ice"), W("kaappi", "a cupboard"), W("jääkaappi", "a fridge: an ice cupboard"), W("tieto", "knowledge"), W("kone", "a machine"), W("tietokone", "a computer: a knowledge machine")] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'vlen-1', kind: 'vlen', title: "one u or two", words: [W("tuli", "a fire"), W("tuuli", "the wind")] },
    { key: 'vlen-2', kind: 'vlen', title: "one a or two", words: [W("tapan", "I kill"), W("tapaan", "I meet")] },
    { key: 'vlen-3', kind: 'vlen', title: "one i or two", words: [W("vili", "cereal, grain"), W("viili", "a kind of yoghurt")] },
    { key: 'vlen-4', kind: 'vlen', title: "one u or two", words: [W("muta", "mud"), W("muuta", "something else")] },
    { key: 'clen-1', kind: 'clen', title: "k or kk", words: [W("kuka", "who"), W("kukka", "a flower")] },
    { key: 'clen-2', kind: 'clen', title: "t or tt", words: [W("mato", "a worm"), W("matto", "a carpet")] },
    { key: 'clen-3', kind: 'clen', title: "l or ll", words: [W("tuli", "a fire"), W("tulli", "the customs")] },
    { key: 'clen-4', kind: 'clen', title: "s or ss", words: [W("kisa", "a contest"), W("kissa", "a cat")] },
    { key: 'clen-5', kind: 'clen', title: "k or kk", words: [W("laki", "a law"), W("lakki", "a cap")] },
    { key: 'dots-1', kind: 'dots', title: "a or ä", words: [W("saari", "an island"), W("sääri", "a shin")] },
    { key: 'dots-2', kind: 'dots', title: "a or ä", words: [W("vaara", "a danger"), W("väärä", "wrong")] },
    { key: 'dots-3', kind: 'dots', title: "ä or e", words: [W("väri", "a colour"), W("veri", "blood")] },
    { key: 'dots-4', kind: 'dots', title: "a or ä", words: [W("talli", "a stable"), W("tälli", "a bang, a blow")] },
    { key: 'uy-1', kind: 'uy', title: "u or y", words: [W("suu", "a mouth"), W("syy", "a reason")] },
    { key: 'uy-2', kind: 'uy', title: "u or y", words: [W("ulos", "out"), W("ylös", "up")] },
    { key: 'uy-3', kind: 'uy', title: "uo or yö", words: [W("suo", "a swamp"), W("syö", "eats")] },
    { key: 'vlen-5', kind: 'vlen', title: "three words", words: [W("tule", "come!"), W("tulee", "comes"), W("tuulee", "it is windy")] },
  ];
  const KINDS = {"vlen": "short or long vowel", "clen": "one consonant or two", "dots": "a or ä, o or ö", "uy": "u or y"};

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
