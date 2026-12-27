// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Finnish, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["auki", null, "Open"],
    ["tänään kiinni", null, "Closed today"],
    ["uloskäynti", null, "Exit"],
    ["vessa", null, "Toilet"],
    ["apteekki", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Aino introduces herself", kind: "An introduction", lines: [
    ["hei! minun nimeni on Aino.", null, "Hello! My name is Aino."],
    ["asun Helsingissä.", null, "I live in Helsinki."],
    ["olen kolmekymmentä vuotta vanha, ja olen opettaja.", null, "I'm thirty, and I'm a teacher."],
    ["olen naimisissa, ja minulla on kaksi lasta.", null, "I'm married and I have two children."],
    ["pidän musiikista.", null, "I like music."],
  ], questions: [
    ["How old is Aino?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["moi! anteeksi, olen myöhässä.", null, "Hi! Sorry, I'm late."],
    ["sataa paljon.", null, "It's raining a lot."],
    ["olen bussissa.", null, "I'm on the bus."],
    ["tulen kahvilaan kymmenessä minuutissa.", null, "I'll be at the café in ten minutes."],
    ["minulla on kova nälkä! nähdään!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["mene torille, ole kiltti.", null, "Please go to the market."],
    ["tarvitsemme leipää, maitoa ja munia.", null, "We need bread, milk and eggs."],
    ["ja kilo tomaatteja.", null, "And a kilo of tomatoes."],
    ["älä osta kalaa: se on liian kallista.", null, "Don't buy fish: it's too expensive."],
    ["kiitos! nähdään illalla.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Turku", kind: "A message", lines: [
    ["moi! olen nyt Turussa.", null, "Hi! I'm in Turku now."],
    ["olen täällä ensimmäistä kertaa, ja täällä on kaunista.", null, "This is my first time here, and it's very beautiful."],
    ["eilen kävin museossa.", null, "Yesterday I went to the museum."],
    ["ruoka on hyvää, ja se on halpaa.", null, "The food is very good, and it's cheap."],
    ["huomenna sataa, joten olen hotellissa.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["minulla on ikävä sinua!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hei, kulta! mitä kuuluu tänään?", null, "Hello, my dear! How are you today?"],
    ["äitisi sanoo, että sinulla on kuumetta.", null, "Your mum says you have a fever."],
    ["juo teetä ja nuku paljon.", null, "Drink tea and sleep a lot."],
    ["älä mene huomenna töihin.", null, "Don't go to work tomorrow."],
    ["rukoilen puolestasi.", null, "I'm praying for you."],
    ["pikaista paranemista! Jumalan siunausta!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["yhtenä päivänä Anna meni torille.", null, "One day Anna went to the market."],
    ["yhtäkkiä hän sanoi: \"missä on lompakkoni?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["hän oli huolissaan.", null, "She was very worried."],
    ["yksi mies sanoi: \"onko tämä sinun lompakkosi?\"", null, "A man said: “Is this your wallet?”"],
    ["\"on! kiitos!\" sanoi Anna.", null, "“Yes! Thank you!” said Anna."],
    ["lopulta hän oli iloinen. \"Jumalan kiitos!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
