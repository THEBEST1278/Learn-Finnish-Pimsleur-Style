// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Finnish, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "lentokenttä": { en: "an airport", parts: [["lento", null, "flight"], ["kenttä", null, "a field"]], note: "A flying field." },
  "matkalaukkuni": { en: "my suitcase", parts: [["matka", null, "a trip"], ["laukku", null, "a bag"], ["ni", null, "my"]] },
  "matkatavarani": { en: "my luggage", parts: [["matka", null, "a trip"], ["tavarat", null, "things"], ["ni", null, "my"]] },
  "jalkapalloa": { en: "football", parts: [["jalka", null, "a foot"], ["pallo", null, "a ball"]] },
  "ruokalistan": { en: "a menu", parts: [["ruoka", null, "food"], ["lista", null, "a list"]] },
  "salasana": { en: "a password", parts: [["sala", null, "secret"], ["sana", null, "a word"]] },
  "elokuvan": { en: "a film", parts: [["elo", null, "life"], ["kuva", null, "a picture"]], note: "A living picture." },
  "keskiviikko": { en: "Wednesday", parts: [["keski", null, "middle"], ["viikko", null, "a week"]], note: "The middle of the week, as in German Mittwoch." },
  "viikonloppuna": { en: "at the weekend", parts: [["viikon", null, "of the week"], ["loppu", null, "the end"], ["na", null, "on"]] },
  "rautatieasema": { en: "a train station", parts: [["rauta", null, "iron"], ["tie", null, "a road"], ["asema", null, "a station"]], note: "An iron road station." },
  "revontulet": { en: "the northern lights", parts: [["revon", null, "of the fox"], ["tulet", null, "fires"]], note: "The fox runs over the snow, and its tail sends sparks into the sky." },
  "korvapuusti": { en: "a cinnamon bun", parts: [["korva", null, "an ear"], ["puusti", null, "a slap"]], note: "It looks a little like an ear, or like what an ear gets." },
  "kasvissyöjä": { en: "a vegetarian", parts: [["kasvis", null, "a vegetable"], ["syöjä", null, "an eater"]] },
  "syntymäpäivää": { en: "birthday", parts: [["syntymä", null, "birth"], ["päivää", null, "day"]] },
  "jumalanpalvelus": { en: "a church service", parts: [["jumalan", null, "God’s"], ["palvelus", null, "a service"]] },
  "kirjasto": { en: "a library", parts: [["kirja", null, "a book"], ["sto", null, "a collection"]], note: "Sto makes a collection: laiva, a ship; laivasto, a fleet." },
  "ravintola": { en: "a restaurant", parts: [["ravinto", null, "nourishment"], ["la", null, "a place"]], note: "La makes a place: kahvi, coffee; kahvila, a café; sairas, sick; sairaala, a hospital." },
  "kahvila": { en: "a café", parts: [["kahvi", null, "coffee"], ["la", null, "a place"]] },
  "sairaala": { en: "a hospital", parts: [["sairas", null, "sick"], ["la", null, "a place"]] },
  "opiskelija": { en: "a student", parts: [["opiskella", null, "to study"], ["ja", null, "a person who does it"]], note: "Ja or jä makes the person: opettaa, to teach; opettaja, a teacher." },
  "opettaja": { en: "a teacher", parts: [["opettaa", null, "to teach"], ["ja", null, "a person who does it"]] },
  "puhelin": { en: "a phone", parts: [["puhella", null, "to chat"], ["in", null, "a tool"]], note: "In makes a tool: avata, to open; avain, a key." },
  "avain": { en: "a key", parts: [["avata", null, "to open"], ["in", null, "a tool"]] },
  "pakkasta": { en: "of frost", parts: [["pakkanen", null, "weather below zero"]], note: "Finnish has one word for it, and many for snow: lumi, snow; räntä, wet snow; hanki, snow on the ground." },
  "sauna": { en: "a sauna", parts: [["sauna", null, "a sauna"]], note: "The one Finnish word that every language has borrowed." },
  "kiitos": { en: "thank you; please", parts: [["kiitos", null, "thanks"]] },
  "maanantai": { en: "Monday", parts: [["maanan", null, "moon"], ["tai", null, "day"]], note: "Old Germanic: the moon’s day, just as in English." },
  "menopaluu": { en: "a return ticket", parts: [["meno", null, "going"], ["paluu", null, "coming back"]] },
  "ruisleipä": { en: "rye bread", parts: [["ruis", null, "rye"], ["leipä", null, "bread"]], note: "Leipä and English loaf are old relatives." },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: "puhu-", en: "speaking", words: [["puhua", null, "to speak"], ["puhelin", null, "a phone"], ["puhelu", null, "a phone call"], ["puhe", null, "a speech"]] },
  { root: "kirja", en: "a book", words: [["kirja", null, "a book"], ["kirjasto", null, "a library"], ["kirjoittaa", null, "to write"], ["kirje", null, "a letter"], ["kirjain", null, "a letter of the alphabet"], ["kirjakauppa", null, "a bookshop"]] },
  { root: "-la, -lä", en: "a place", words: [["kahvila", null, "a café"], ["ravintola", null, "a restaurant"], ["sairaala", null, "a hospital"], ["kylpylä", null, "a spa"], ["mummola", null, "grandma’s place"]] },
  { root: "-ja, -jä", en: "a person who does it", words: [["opettaja", null, "a teacher"], ["opiskelija", null, "a student"], ["laulaja", null, "a singer"], ["myyjä", null, "a seller"], ["työntekijä", null, "a worker"]] },
  { root: "kieli", en: "a language, a tongue", words: [["kieli", null, "a language; a tongue"], ["suomen kieli", null, "the Finnish language"], ["äidinkieli", null, "a mother tongue"], ["sanakirja", null, "a dictionary: a word book"]] },
  { root: "lento", en: "flight", words: [["lentää", null, "to fly"], ["lento", null, "a flight"], ["lentokone", null, "a plane: a flying machine"], ["lentokenttä", null, "an airport"]] },
  { root: "kone", en: "a machine", words: [["tietokone", null, "a computer: a knowledge machine"], ["pesukone", null, "a washing machine"], ["lentokone", null, "a plane"], ["kahvinkeitin", null, "a coffee maker"]] },
  { root: "päivä", en: "a day", words: [["päivä", null, "a day"], ["tänä päivänä", null, "on this day"], ["syntymäpäivä", null, "a birthday"], ["iltapäivä", null, "an afternoon"], ["päivällinen", null, "dinner"]] },
  { root: "koti", en: "a home", words: [["koti", null, "a home"], ["kotona", null, "at home"], ["kotiin", null, "to home"], ["kotimaa", null, "a homeland"], ["kotitehtävä", null, "homework"]] },
  { root: "sairas", en: "sick", words: [["sairas", null, "sick"], ["sairaala", null, "a hospital"], ["sairaus", null, "an illness"], ["sairaanhoitaja", null, "a nurse"]] },
  { root: "-ton, -tön", en: "without", words: [["alkoholiton", null, "without alcohol"], ["sokeriton", null, "without sugar"], ["maidoton", null, "without milk"], ["lapseton", null, "without children"]] },
  { root: "lumi", en: "snow", words: [["lumi", null, "snow"], ["lumiukko", null, "a snowman"], ["lumipallo", null, "a snowball"], ["sataa lunta", null, "it is snowing"]] },
  { root: "missä, mistä, mihin", en: "where, in three ways", words: [["kotona", null, "at home"], ["kotoa", null, "from home"], ["kotiin", null, "to home"], ["täällä", null, "here"], ["täältä", null, "from here"], ["tänne", null, "to here"]] },
  { root: "loans", en: "from the neighbours", words: [["katu", null, "a street (Swedish gata)"], ["tuoli", null, "a chair (Swedish stol)"], ["ranta", null, "a shore (Swedish strand)"], ["kuningas", null, "a king (old Germanic, kept almost unchanged)"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
