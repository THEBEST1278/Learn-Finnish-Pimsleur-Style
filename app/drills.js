// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Finnish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Hyvää huomenta! Mikä sinun nimesi on?", "Good morning! What's your name?"], ["Hyvää iltaa! Mitä kuuluu?", "Good evening! How are you?"], ["Paljon kiitoksia! Nähdään!", "Thank you very much! See you later!"], ["Hyvää yötä, moikka!", "Good night, bye!"]),
  S("getting-by", ["Ymmärrätkö?", "Do you understand?"], ["Anteeksi, en tiedä.", "Sorry, I don't know."], ["Puhun vähän englantia.", "I speak a little English."], ["Miten se sanotaan englanniksi?", "How do you say that in English?"]),
  S("numbers", ["Kaksi ja kolme.", "Two and three."], ["Kymmenen, yksitoista, kaksitoista.", "Ten, eleven, twelve."], ["Kaksikymmentä ja kolmekymmentä.", "Twenty and thirty."], ["Seitsemän, kahdeksan, yhdeksän.", "Seven, eight, nine."]),
  S("money", ["Se maksaa viisi euroa.", "It costs five euros."], ["Se ei ole kallis.", "It isn't expensive."], ["Saisinko kuitin?", "Could I have the receipt?"], ["Voinko maksaa täällä?", "Can I pay here?"]),
  S("want-have-can", ["Haluaisin teen.", "I'd like a tea."], ["Onko sinulla kysymys?", "Do you have a question?"], ["En tarvitse apua.", "I don't need help."], ["Voitko tulla tänne?", "Can you come here?"]),
  S("question-words", ["Missä vesi on?", "Where is the water?"], ["Miksi ei?", "Why not?"], ["Kuka Kim on?", "Who is Kim?"], ["Kuinka paljon se on?", "How much is it?"]),
  S("cafe", ["Kaksi kahvia, kiitos.", "Two coffees, please."], ["Tee ilman maitoa, kiitos.", "Tea without milk, please."], ["Lasi maitoa.", "A glass of milk."], ["Onko tämä pöytä vapaa?", "Is this table free?"]),
  S("food", ["Onko sinulla jano?", "Are you thirsty?"], ["Leipä maistuu hyvältä.", "The bread tastes good."], ["En syö lihaa.", "I don't eat meat."], ["Kalaa ja perunoita, kiitos.", "Fish and potatoes, please."]),
  S("shopping", ["Takki on liian pieni.", "The jacket is too small."], ["Kauppa on kiinni.", "The shop is closed."], ["Etsin kauppaa.", "I'm looking for a shop."], ["Onko kauppa auki?", "Is the shop open?"]),
  S("directions", ["Vessa on vasemmalla.", "The toilet is on the left."], ["Asema ei ole kaukana.", "The station isn't far away."], ["Missä tämä katu on?", "Where is this street?"], ["Suoraan eteenpäin ja sitten oikealla.", "Straight ahead and then on the right."]),
  S("transport", ["Bussi on myöhässä.", "The bus is late."], ["Milloin lautta lähtee?", "When does the ferry leave?"], ["Menen junalla.", "I'm going by train."], ["Missä on seuraava pysäkki?", "Where is the next stop?"]),
  S("airport", ["Passini puuttuu.", "My passport is missing."], ["Missä matkalaukkuni on?", "Where is my suitcase?"], ["Oletko täällä töissä?", "Are you here for work?"], ["Olen täällä viikon.", "I'm here for a week."]),
  S("hotel", ["Avain ei toimi.", "The key doesn't work."], ["Huone on kylmä.", "The room is cold."], ["Onko sinulla varaus?", "Do you have a reservation?"], ["Aamiainen alkaa kello kahdeksan.", "Breakfast starts at eight."]),
  S("about-you", ["Oletko amerikkalainen?", "Are you American?"], ["Asun Turussa.", "I live in Turku."], ["Oletko opiskelija?", "Are you a student?"], ["Opiskelet englantia.", "You're learning English."]),
  S("family", ["Veljelläni on kaksi lasta.", "My brother has two children."], ["Siskoni on naimisissa.", "My sister is married."], ["Äitini on opettaja.", "My mother is a teacher."], ["Kuka ystäväsi on?", "Who is your friend?"]),
  S("free-time", ["Pidätkö musiikista?", "Do you like music?"], ["En tykkää kokata.", "I don't like to cook."], ["Viikonloppuna luen.", "At the weekend I read."], ["Mennäänkö elokuviin?", "Shall we go to the cinema?"]),
  S("days", ["Tänään on perjantai.", "Today is Friday."], ["Eilen oli torstai.", "Yesterday was Thursday."], ["Sunnuntaina minulla on aikaa.", "On Sunday I have time."], ["Huomenna on lauantai.", "Tomorrow is Saturday."]),
  S("telling-time", ["Kello on kahdeksan.", "It's eight o'clock."], ["Puoli yhdeksän.", "Half past eight."], ["Illalla kello seitsemän.", "In the evening at seven o'clock."], ["Olet myöhässä.", "You're late."]),
  S("weather", ["Tänään on kylmä.", "Today it's cold."], ["Talvella sataa lunta.", "In winter it snows."], ["Kesällä ei ole pimeää.", "In summer it isn't dark."], ["Aurinko ei paista.", "The sun isn't shining."]),
  S("sauna", ["Sauna on kylmä.", "The sauna is cold."], ["Mennäänkö uimaan?", "Shall we go swimming?"], ["Missä pyyhkeeni on?", "Where is my towel?"], ["Olemme mökillä.", "We're at the cottage."]),
  S("feelings", ["Oletko väsynyt?", "Are you tired?"], ["En ole surullinen.", "I'm not sad."], ["Minua jännittää vähän.", "I'm a little nervous."], ["Onko kaikki hyvin?", "Is everything fine?"]),
  S("health", ["Oletko sairas?", "Are you sick?"], ["Tarvitsen sairaalan.", "I need a hospital."], ["Pojallani on kuumetta.", "My son has a fever."], ["Mihin sattuu?", "Where does it hurt?"]),
  S("phone", ["Soitan takaisin huomenna.", "I'll call back tomorrow."], ["Lähetä minulle numerosi.", "Send me your number."], ["Kim ei ole täällä.", "Kim isn't here."], ["Kuuletko minua?", "Can you hear me?"]),
  S("holidays", ["Hyvää joulua ja hyvää uutta vuotta!", "Merry Christmas and happy New Year!"], ["Lahja äidilleni.", "A present for my mother."], ["Milloin juhlat ovat?", "When is the party?"], ["Onnea, ja pidä hauskaa!", "Congratulations, and have fun!"]),
  S("faith", ["Sunnuntaina olen kirkossa.", "On Sunday I'm in church."], ["Jumala rakastaa sinua.", "God loves you."], ["Luen Raamattua.", "I read the Bible."], ["Uskotko Jumalaan?", "Do you believe in God?"]),
  S("reactions", ["Joo, juuri niin!", "Yes, exactly!"], ["Ehkä huomenna.", "Maybe tomorrow."], ["Oikeasti? Harmi!", "Really? What a pity!"], ["En usko.", "I don't think so."]),
  S("places", ["Museo on keskustassa.", "The museum is in the centre."], ["Menen kirjastoon.", "I'm going to the library."], ["Koulu on lähellä.", "The school is nearby."], ["En ole kotona.", "I'm not at home."]),
  S("problems", ["Puhelin on rikki.", "The phone is broken."], ["Myöhästyin bussista.", "I missed the bus."], ["Olen hukannut avaimeni.", "I've lost my key."], ["Se ei ole ongelma.", "It's not a problem."]),
  S("opinions", ["Pidätkö siitä?", "Do you like it?"], ["Minusta se on kallis.", "I think it's expensive."], ["Kotisi on kaunis.", "Your home is beautiful."], ["Tämä ei ole kiinnostavaa.", "This isn't interesting."]),
  S("past-1", ["Join teetä.", "I drank tea."], ["Ostin takin.", "I bought a jacket."], ["Nukuitko hyvin?", "Did you sleep well?"], ["Se oli tylsää.", "It was boring."]),
  S("past-2", ["Olin eilen kotona.", "I was at home yesterday."], ["Viime vuonna kävin Helsingissä.", "Last year I went to Helsinki."], ["Missä Kim oli?", "Where was Kim?"], ["Minulla ei ollut rahaa.", "I didn't have money."]),
  S("future", ["Tulen huomenna.", "I'll come tomorrow."], ["Ensi vuonna aion opiskella suomea.", "Next year I'm going to learn Finnish."], ["Soitamme sinulle pian.", "We'll call you soon."], ["Huomenna sataa lunta.", "It's going to snow tomorrow."]),
  S("infinitives", ["Minun täytyy nukkua.", "I have to sleep."], ["Osaatko puhua suomea?", "Can you speak Finnish?"], ["Haluan syödä nyt.", "I want to eat now."], ["Sinun pitäisi tulla mukaan.", "You should come along."]),
  S("connectors", ["Kahvia ja teetä.", "Coffee and tea."], ["Olen väsynyt mutta iloinen.", "I'm tired but happy."], ["Olen kotona, koska sataa.", "I'm at home because it's raining."], ["Jos sataa lunta, hiihdän.", "If it snows, I ski."]),
  S("story", ["Ensin join kahvia.", "First I drank coffee."], ["Yhtäkkiä oli pimeää.", "Suddenly it was dark."], ["Lopulta tulin kotiin.", "In the end I came home."], ["Olipa kerran karhu.", "Once upon a time there was a bear."]),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
