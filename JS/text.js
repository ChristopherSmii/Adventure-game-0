const restTexts = [
  "You find a quiet spot and rest for the day.",
  "Resting in solitude, you reflect on the challenges ahead.",
];
const nothingFoundTexts = [
  "After a thorough search, you find nothing of interest.",
  "The area yields no valuable items upon close inspection.",
  "Despite your efforts, the search results in finding nothing useful.",
];
const somethingFoundTexts = [
  "Your persistence pays off as you discover a hidden cache of supplies.",
  "A stroke of luck! You stumble upon a forgotten stash of useful items.",
  "Amidst the debris, you find a few valuable items that will aid your journey.",
];
const notFeelingWellTexts = [
  "Dizziness sets in; you're not feeling well.",
  "Nausea lingers; your health seems compromised.",
  "Fatigue sets heavily; you're not at your best.",
];
const britishLastNames = [
  "Smith",
  "Jones",
  "Taylor",
  "Brown",
  "Williams",
  "Wilson",
  "Evans",
  "Johnson",
  "Roberts",
  "Walker",
];
const britishMaleFirstNames = [
  "James",
  "William",
  "John",
  "George",
  "Thomas",
  "Charles",
  "Robert",
  "Edward",
  "Henry",
  "Arthur",
];
const britishFemaleFirstNames = [
  "Emma",
  "Olivia",
  "Sophia",
  "Amelia",
  "Isabella",
  "Ava",
  "Mia",
  "Grace",
  "Ella",
  "Charlotte",
];
const startFemaleCharacterBackstories = [
  ", an aspiring artist, seeks inspiration in the hidden corners of the city.",
  ", a detective with a mysterious past, unravels dark secrets in her pursuit of justice.",
  ", an adventurous archaeologist, travels the globe in search of ancient artifacts.",
  ", a talented musician, strives to make her mark on the vibrant music scene.",
  ", a tech genius, battles corporate intrigue while revolutionizing the tech industry.",
  ", a passionate environmentalist, fights to protect wildlife and preserve nature.",
  ", a skilled pilot, races against time in high-stakes missions to save lives.",
  ", a charismatic journalist, digs into scandals and uncovers the truth behind the headlines.",
  ", a time-travel researcher, navigates through different eras to solve a family mystery.",
  ", a resilient survivor, rebuilds her life after overcoming a challenging past.",
];
const startMaleCharacterBackstories = [
  ", a former military operative haunted by his past, seeks redemption through acts of heroism.",
  ", a brilliant inventor, races against time to prevent his groundbreaking technology from falling into the wrong hands.",
  ", a detective with a keen mind, navigates the gritty streets of the city to solve complex cases and bring criminals to justice.",
  ", a seasoned explorer, embarks on a perilous journey to uncover ancient mysteries hidden in uncharted lands.",
  ", a skilled chef, dreams of opening his own restaurant and showcasing his unique fusion of flavors to the world.",
  ", a reclusive artist, finds solace in his creations but is compelled to share his masterpieces with the world despite his reservations.",
  ", a charismatic and ambitious politician, faces moral dilemmas as he strives to bring positive change to a corrupt system.",
  ", a haunted paranormal investigator, confronts supernatural forces while wrestling with his own inner demons.",
  ", a dedicated scientist, makes groundbreaking discoveries that have the potential to reshape the future of medicine.",
  ", a skilled swordsman, roams the land righting wrongs and protecting the innocent in a world filled with danger.",
];
const possibleMoods = ["Happy", "Normal", "Sad", "Depressed"];
const survivalItemsWithWeight = [
  ["First aid kit", 0.8],
  ["Map and compass", 0],
  ["hygiene items", 0.3],
  ["Medications", 0.2],
  ["Multi-vitamins", 0.1],
];
const craftingParts = [
  ["Scrap Metal", 0],
  ["Wooden Planks", 0],
  ["Multi-tool", 0],
  ["Nails", 0],
  ["Duct Tape", 0],
  ["Bolts", 0],
  ["Leather Strips", 0],
  ["Glass Shards", 0],
  ["Copper Wire", 0],
  ["Thread", 0],
  ["Rivets", 0],
];
const entertainmentItemsWithWeight = [
  ["Chess", "board game", 2],
  ["Acoustic guitar", "musical instrument", 5],
  ["Jenga", "board game", 0.8],
  ["Harmonica", "musical instrument", 0.5],
  ["Scrabble", "board game", 0.5],
  ["Ukulele", "musical instrument", 1],
  ["Catan", "board game", 0.5],
];
const survivalFoodsWithEnergy = [
  ["Canned Beans", 15, 10],
  ["Dried Fruit Mix", 12, -3],
  ["Energy Bars", 18, 0],
  ["Wild Berries", 9, 5],
  ["Dry Vegetables", 10, -3],
  ["Jerky (Beef)", 20, -5],
  ["Canned Soup", 16, 10],
  ["Nuts and Seeds", 13, 0],
  ["Pemmican", 22, -5],
  ["Granola with Honey", 19, -2],
  ["Trail Mix", 17, -2],
  ["MRE", 25, -5],
  ["Instant Oatmeal", 16, -2],
  ["Crackers", 11, -3],
  ["Powdered Milk", 12, -2],
  ["Canned Tuna", 17, 15],
  ["Chocolate Bars", 20, 0],
  ["Rice and Beans", 21, -5],
  ["Hardtack", 10, -10],
  ["Peanut Butter", 18, 0],
  ["Lentils", 14, 1],
  ["Quinoa", 20, 1],
  ["Canned Vegetables", 13, 10],
  ["Protein Powder", 25, -5],
  ["Instant Ramen", 19, -3],
  ["Honey", 16, 0],
  ["Canned Fruit", 14, 10],
  ["Rotten something?", -18, -20],
  ["Dried Fish", 22, -5],
  ["Wild Green", 30, 10],
  //29
];
const drinkingCannedTexts = [
  "Sipping on a canned drink, you feel a burst of refreshment.",
  "Enjoying a refreshing drink from a can, you feel revitalized.",
  "Quenching your thirst with a canned beverage, you feel refreshed.",
  "Taking a sip of a canned drink, you find comfort in its familiar taste.",
];
const bottles = ["Water bottle", "Empty bottle"];
const meleeWeaponsWithWeight = [
  ["Combat knife", 0.5],
  ["Baseball bat", 1.0],
  ["Machete", 1.2],
  ["Crowbar", 1.5],
  ["Brass knuckles", 0.3],
  ["Tactical tomahawk", 1.8],
];
const rangedWeaponsWithWeight = [
  ["Pistol", 1.2],
  ["Shotgun", 3.0],
  ["Assault rifle", 4.5],
  ["Crossbow", 2.5],
  ["Sniper rifle", 5.0],
  ["Submachine gun", 3.8],
];
const ammoForRangedWeaponsWithWeight = [
  ["9mm ammunition", 0.02],
  ["shotgun shells", 0.05],
  ["rifle cartridges", 0.03],
  ["crossbow Bolts", 0.02],
  ["Sniper bullets", 0.04],
  ["9mm HE ammo", 0.02],
];
const postWarAloneMaleCharacterBackstories = [
  ", once a military operative, roams the desolate landscapes alone, haunted by memories of the war, seeking solace in isolation.",
  ", the brilliant inventor, scavenges alone for resources, driven by a relentless determination to rebuild technology and find purpose in the solitude.",
  ", the detective, wanders the ruins alone, driven by a personal quest for answers, grappling with the loneliness that echoes through the empty streets.",
  ", the seasoned explorer, becomes a lone wanderer, navigating the remnants of lost territories, finding solitude in the vast, silent expanses.",
  ", the skilled chef, adapts his culinary talents to create solitary meals from scarce resources, finding comfort in the routine of survival.",
  ", the reclusive artist, creates art in isolation, turning remnants of the past into personal symbols of resilience, finding solace in his creations.",
  ", the ambitious politician, faces the challenges of rebuilding society alone, striving to create order in a world that seems eerily empty.",
  ", the haunted paranormal investigator, confronts supernatural threats alone, seeking to understand and contain them, isolated from the safety of others.",
  ", the dedicated scientist, works alone to harness his knowledge in medicine and technology, providing solitary aid to those affected by the war's aftermath... If there are any.",
  ", the skilled swordsman, becomes a lone guardian, defending against threats, finding purpose in the solitary battle for survival.",
];
const postWarAloneFemaleCharacterBackstories = [
  ", the aspiring artist, wanders the desolate landscapes alone, sketching the remnants of a world that once thrived.",
  ", the detective with a mysterious past, navigates the ruins alone, driven by an unrelenting pursuit of justice in the silent aftermath.",
  ", the adventurous archaeologist, explores the deserted landscapes alone, unearthing remnants of lost civilizations in solitude.",
  ", the talented musician, wanders the empty streets alone, finding solace in the echoes of her melodies in the quiet ruins.",
  ", the tech genius, adapts her skills to survive alone, hacking into remnants of technology to navigate the post-apocalyptic world.",
  ", the passionate environmentalist, roams the desolate landscapes alone, fighting to protect the remnants of nature from further decay.",
  ", the skilled pilot, flies the empty skies alone, seeking signs of life in the vast, silent expanses left by the war.",
  ", the charismatic journalist, documents the remnants of the world alone, recording the silent stories left behind by a vanished civilization.",
  ", the time-travel researcher, navigates through different eras alone, seeking answers in the remnants of the past and future.",
  ", the resilient survivor, rebuilds her life alone, finding strength in solitude after overcoming the challenges of a shattered world.",
];
const wildlifeEnemiesDetails = {
  "Mutated Wolve": { health: 80, strength: 60, speed: 40 },
  "Radioactive Snake": { health: 50, strength: 40, speed: 70 },
  "Giant Insect": { health: 60, strength: 50, speed: 60 },
  "Venomous Spider": { health: 40, strength: 30, speed: 80 },
  "Feral Boar": { health: 90, strength: 70, speed: 30 },
  "Marauding Coyote": { health: 70, strength: 60, speed: 50 },
  "Rabid Bird of Prey": { health: 55, strength: 45, speed: 65 },
  "Toxic Frog": { health: 30, strength: 20, speed: 90 },
};
const sicknessTraitsWithDanger = [
  { sickness: "Fever", danger: 3 },
  { sickness: "Food Poisoning", danger: 2 },
  { sickness: "Dehydration", danger: 4 },
  { sickness: "Respiratory Infection", danger: 5 },
  { sickness: "Exhaustion", danger: 2 },
  { sickness: "Gastroenteritis", danger: 3 },
  { sickness: "Radiation Sickness", danger: 6 },
  { sickness: "Heat Stroke", danger: 4 },
  { sickness: "Hypothermia", danger: 4 },
  { sickness: "Parasitic Infection", danger: 5 },
];
const drinkingTexts = [
  "You take a sip, refreshing your parched throat.",
  "Quenching your thirst, you empty your water bottle.",
];
const cannedDrinks = [
  ["Cola", 4, 30],
  ["Lemonade", 4, 30],
  ["Orange Soda", 2, 25],
  ["Root Beer", 1, 25],
];
const eatingTexts = [
  "Savoring a meal, you replenish your energy.",
  "With each bite, you feel a surge of vitality.",
];
const ukCities = [
  "London",
  "Manchester",
  "Birmingham",
  "Glasgow",
  "Liverpool",
  "Edinburgh",
  "Bristol",
  "Leeds",
  "Newcastle",
  "Cardiff",
];
//dreams
//
//
const goodNightEvents = [
  "The stars twinkle brightly overhead, casting a peaceful glow.",
  "A gentle breeze rustles through the trees, creating a soothing lullaby.",
  "The moonlight bathes the landscape in a serene, silver glow.",
  "You find a comfortable spot to rest, feeling safe and secure.",
  "The sound of crickets fills the air, lulling you into a peaceful slumber.",
  "You gaze up at the night sky, feeling a sense of wonder and tranquility.",
];
const nightEvents = [
  "A distant howl pierces the night, sending shivers down your spine.",
  "You hear mysterious whispers in the darkness, their origin unknown.",
  "The sound of footsteps echo ominously nearby, but you see no one.",
];
const nightmares = [
  "You find yourself lost in a maze of darkness, unable to escape.",
  "A shadowy figure chases you relentlessly through an endless void.",
  "You're trapped in a room filled with mirrors, each reflecting distorted images of yourself.",
  "You're falling endlessly into a bottomless abyss, consumed by a sense of dread.",
];
const happyDreams = [
  "You find yourself flying through the clouds, feeling exhilarated and free.",
  "You're surrounded by loved ones, sharing laughter and joy in a beautiful garden.",
  "You're on a grand adventure, exploring magical lands and discovering hidden treasures.",
  "You achieve your wildest dreams, feeling a sense of fulfillment and contentment.",
];
//water
const waterFoundTexts = [
  "You follow the sound of dripping water to a cracked pipe still running clean.",
  "A rain barrel behind a collapsed house is still half full.",
  "You find a small stream that looks clear enough to drink.",
];
const noWaterTexts = [
  "Every puddle you find is oily and foul. You return empty-handed.",
  "The river you remembered has dried to cracked mud.",
  "You search for hours but find no water you would dare to drink.",
];
const injuryTexts = [
  "You cut your hand on jagged metal while digging through debris.",
  "A rotten floorboard gives way and you twist your ankle.",
];
//survival item tooltips
const itemDescriptions = {
  "First aid kit": "First aid kit: +25 health, cures your condition",
  "Medications": "Medications: +5 health, cures your condition",
  "Multi-vitamins": "Multi-vitamins: +5 health, cures your condition",
  "hygiene items": "Hygiene items: lifts your mood",
  "Map and compass": "Map and compass: find out where you are (doubles your score)",
};
