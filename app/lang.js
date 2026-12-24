// The language this app teaches: Finnish. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Finnish is written exactly as it is said, one
// letter for one sound, and the first syllable is always the strong one (in capitals): kiitos KEE-tos,
// hyvää huomenta HEW-vaa HWO-men-tah.
//   a is ah, ä is a (as in cat), y is ew, ö is eu; a double letter is held twice as long:
//   aa aah, ää aa, ee ehh, ii ee, oo aw, uu oo, yy eew, öö euu. j is y.
// Two vowels in one syllable glide: ai (as in Thai), ei ay, uo wo, ie ye, yö weu, au ow, ou oh.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words put together from two words, or whose syllables the rules below get wrong: as written.
  const SPLIT = {
    rautatieasema: 'rau-ta-tie-a-se-ma', kasvissyöjä: 'kas-vis-syö-jä', matkalaukkuni: 'mat-ka-lauk-ku-ni', yksitoista: 'yk-si-tois-ta',
    menopaluu: 'me-no-pa-luu', kaksikymmentäyksi: 'kak-si-kym-men-tä-yk-si', viikonloppuna: 'vii-kon-lop-pu-na', kirjakauppa: 'kir-ja-kaup-pa', lempiruokani: 'lem-pi-ruo-ka-ni', 'äidinkieli': 'äi-din-kie-li',
  };
  // Words said other than their letters suggest.
  const SAID = { wifi: 'VI-fi', wifin: 'VI-fin' };

  const isV = c => 'aeiouyäöå'.includes(c);
  const LONG = { aa: 'aah', 'ää': 'aa', ee: 'ehh', ii: 'ee', oo: 'aw', uu: 'oo', yy: 'eew', 'öö': 'euu' };
  const GLIDE = { ai: 'ai', ei: 'ay', oi: 'oy', ui: 'uy', yi: 'ewy', 'äi': 'aey', 'öi': 'euy', au: 'ow', ou: 'oh', eu: 'ehw', iu: 'yoo', 'äy': 'aew', 'öy': 'euw', ey: 'ehw', iy: 'yew' };
  const OPEN = { ie: 'ye', uo: 'wo', 'yö': 'weu' }; // only in the first syllable of a word
  const SHORT = { a: 'ah', e: 'e', i: 'i', o: 'o', u: 'u', y: 'ew', 'ä': 'a', 'ö': 'eu', 'å': 'aw' };
  const CONS = { j: 'y', w: 'v', x: 'ks', q: 'k', c: 'k', z: 'ts', 'š': 'sh' };

  // A new syllable starts at every consonant that has a vowel after it, and between two vowels that
  // are neither one long vowel nor a glide.
  function split(w) {
    if (SPLIT[w]) return SPLIT[w].split('-');
    const out = []; let cur = '', nuc = false;
    for (let i = 0; i < w.length; i++) {
      if (!isV(w[i])) {
        if (nuc && isV(w[i + 1] || '')) { out.push(cur); cur = ''; nuc = false; }
        cur += w[i]; continue;
      }
      if (nuc) { out.push(cur); cur = ''; }
      const two = w.slice(i, i + 2);
      const pair = LONG[two] || (GLIDE[two] && (out.length === 0 || two[1] === 'i')) || (OPEN[two] && out.length === 0);
      cur += pair ? two : w[i]; if (pair) i++;
      nuc = true;
    }
    if (nuc || !out.length) out.push(cur); else out[out.length - 1] += cur;
    return out;
  }
  function spell(s, last) {
    const a = s.search(/[aeiouyäöå]/);
    if (a < 0) return s;
    let b = a; while (b < s.length && isV(s[b])) b++;
    const v = s.slice(a, b), c = x => [...x].map(k => CONS[k] || k).join('');
    const vow = LONG[v] || GLIDE[v] || OPEN[v] || SHORT[v] || v;
    return c(s.slice(0, a)) + (v === 'e' && b === s.length ? 'eh' : vow) + c(s.slice(b));
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      const s = split(w).map(spell);
      // ng is one sound, never n-g: HEL-sing-is-sa
      for (let i = 1; i < s.length; i++) if (s[i - 1].endsWith('n') && s[i][0] === 'g') { s[i - 1] += 'g'; s[i] = s[i].slice(1); }
      return s.map((x, i) => (s.length > 1 && i === 0 ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/fi.py reads this list too.
  const NAMES = ['mikko', 'aino', 'kim', 'suomi', 'suomeen', 'helsinki', 'helsinkiin', 'helsingissä', 'turku', 'turkuun', 'turussa', 'tampere', 'tampereella', 'tampereelta', 'rovaniemi', 'rovaniemellä', 'rovaniemelle', 'lappi', 'lapissa', 'amerikka', 'amerikasta', 'amerikassa', 'jumala', 'jumalaan', 'jumalan', 'jeesus', 'raamattu', 'raamattua', 'jaakko', 'nooa', 'herra', 'maamme'];
  const LET = 'A-Za-zÅÄÖÆØåäöæøéü';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'fi',
    bcp47: 'fi-FI',
    name: 'Finnish',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Harri and Noora, until native
    // recordings replace them).
    speakers: { male: 'Mikko', female: 'Aino' },
    testPhrase: 'Hei! Mitä kuuluu?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-finnish-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ng']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Finnish sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÅÄÖÆØ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÅÄÖÆØ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Finnish does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Mikko|Aino}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
