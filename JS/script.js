// ---------------------------------------------------------------
// Character creation (only when there is no saved character)
// ---------------------------------------------------------------
if (!localStorage.mainCharacterName) {
  const temp = randd(10);
  const isMale = randd(2) === 1;
  localStorage.locationOfPlayer = ukCities[temp];
  localStorage.mainCharacterName = pick(
    isMale ? britishMaleFirstNames : britishFemaleFirstNames
  );
  localStorage.mainCharacterGender = isMale ? "Male" : "Female";
  localStorage.picture =
    '<img src="../PICTURES/' +
    (isMale ? "m" : "f") +
    (1 + randd(3)) +
    '.png" alt="" class="card-img">';
  localStorage.mainCharacterText =
    localStorage.mainCharacterName +
    (isMale ? startMaleCharacterBackstories : startFemaleCharacterBackstories)[
      temp
    ] +
    " That was before the war at least.";
  localStorage.mainCharacterAfterWar =
    localStorage.mainCharacterName +
    (isMale
      ? postWarAloneMaleCharacterBackstories
      : postWarAloneFemaleCharacterBackstories)[temp];

  // more character information
  localStorage.mainCharacterLastName = pick(britishLastNames);
  localStorage.age = randd(20) + 18;
  localStorage.mood = possibleMoods[1 + randd(2)];
  localStorage.likedItem = pick(entertainmentItemsWithWeight)[0];
  localStorage.likes = "playing " + localStorage.likedItem;

  // character and shelter inventory
  for (let i = 0; i < BACKPACK_SIZE; i++) localStorage[slotKey("bs", i)] = empty;
  for (let i = 0; i < SHELTER_SIZE; i++) localStorage[slotKey("ss", i)] = empty;
  const edibleFoods = survivalFoodsWithEnergy.filter((f) => f[1] > 0);
  localStorage[slotKey("bs", 0)] = pick(cannedDrinks)[0];
  localStorage[slotKey("bs", 1)] = pick(edibleFoods)[0];
  localStorage[slotKey("bs", 2)] = bottles[0];

  // stats
  localStorage.health = 100;
  localStorage.hunger = 100;
  localStorage.thirst = 100;
  localStorage.condition = empty;
  localStorage.locationPoint = 1;
  localStorage.lastFunDay = -1;

  // story
  localStorage.fullStory = "";
  localStorage.lastStory = "";
  localStorage.removeItem("dead");

  // day
  localStorage.day = 0;
}
// saves made before these keys existed
if (!localStorage.likedItem && localStorage.likes) {
  localStorage.likedItem = localStorage.likes.replace("playing ", "");
}
if (!localStorage.condition) localStorage.condition = empty;
if (!localStorage.locationPoint) localStorage.locationPoint = 1;

let day = num("day");

// ---------------------------------------------------------------
// Display
// ---------------------------------------------------------------
$("#mainCharacterName").text(
  localStorage.mainCharacterName + " " + localStorage.mainCharacterLastName
);
$("#characterContent").text(localStorage.mainCharacterText);
$("#age").text("age: " + localStorage.age);
$("#gender").text("gender: " + localStorage.mainCharacterGender);
$("#mood").text("mood: " + localStorage.mood);
$("#likes").text("enjoys: " + localStorage.likes);
document.querySelector("#mainCharacterFace").innerHTML = localStorage.picture;

function renderStats() {
  for (const stat of ["health", "hunger", "thirst"]) {
    const v = num(stat);
    $("#" + stat).text(`${stat}: ${v}%`);
    $("#" + stat + "Bar")
      .css("width", v + "%")
      .toggleClass("low", v <= 25);
  }
}
function renderCondition() {
  $("#characterCondition").text(localStorage.condition);
}
const storyDisplay = (storyString) => {
  document.querySelector("#storyTeller").innerHTML = storyString;
};
const itemMessage = (text) => $("#itemMessage").text(text);

function setupDayView() {
  if (day > 0) {
    $("#shelterInventory").show();
    $("#continue").hide();
    $("#dayActions").removeClass("d-none");
    $("#storyTitle").text("Day " + day);
  } else {
    $("#shelterInventory").hide();
    $("#continue").show();
    $("#dayActions").addClass("d-none");
  }
}

$("#upgradeButton").hide();
renderInventory();
renderStats();
renderCondition();
setupDayView();
storyDisplay(day > 0 ? localStorage.lastStory : localStorage.mainCharacterAfterWar);

// ---------------------------------------------------------------
// Restart
// ---------------------------------------------------------------
const restartt = () => {
  localStorage.removeItem("mainCharacterName");
  location.reload();
};
$("#killStorage").on("click", restartt);
$("#playAgain").on("click", restartt);

// ---------------------------------------------------------------
// Mood ("better" moves towards Happy, "worse" towards Depressed)
// ---------------------------------------------------------------
function moodChange(direction) {
  let i = possibleMoods.indexOf(localStorage.mood);
  if (i === -1) i = 1;
  i += direction === "better" ? -1 : 1;
  i = Math.max(0, Math.min(possibleMoods.length - 1, i));
  localStorage.mood = possibleMoods[i];
  $("#mood").text("mood: " + localStorage.mood);
}

// ---------------------------------------------------------------
// Looting
// ---------------------------------------------------------------
function randomItemGive() {
  const r = randd(100);
  if (r < 45) return pick(survivalFoodsWithEnergy)[0];
  if (r < 62) return pick(cannedDrinks)[0];
  if (r < 75) return pick(survivalItemsWithWeight)[0];
  if (r < 87) return pick(bottles);
  return pick(entertainmentItemsWithWeight)[0];
}

// adds items to the backpack and returns a sentence describing what happened
function looting(amount) {
  const found = [];
  const leftBehind = [];
  for (let i = 0; i < amount; i++) {
    const item = randomItemGive();
    const slot = findEmpty("bs");
    if (slot === -1) {
      leftBehind.push(item);
    } else {
      setSlot("bs", slot, item);
      found.push(item);
    }
  }
  let text = "";
  if (found.length) text += " You found: " + found.join(", ") + ".";
  if (leftBehind.length)
    text +=
      " Your backpack is full, so you had to leave behind: " +
      leftBehind.join(", ") +
      ".";
  return text;
}

// ---------------------------------------------------------------
// Day actions: each one changes stats and returns the story text
// ---------------------------------------------------------------
const dayActions = {
  scavenge() {
    changeStat("hunger", -6);
    changeStat("thirst", -7);
    let text = "In search of items.. ";
    if (randd(100) < 55) {
      text += pick(somethingFoundTexts) + looting(1 + randd(2));
    } else {
      text += pick(nothingFoundTexts);
      if (randd(100) < 5 && localStorage.condition === empty) {
        localStorage.condition = pick(sicknessTraitsWithDanger).sickness;
        text += " " + pick(notFeelingWellTexts);
      }
    }
    if (randd(100) < 10) {
      changeStat("health", -8);
      text += " " + pick(injuryTexts) + " (-8 health)";
    }
    return text;
  },
  water() {
    changeStat("hunger", -5);
    changeStat("thirst", -4);
    if (randd(100) >= 60) return pick(noWaterTexts);
    let text = pick(waterFoundTexts);
    let filled = 0;
    for (let i = 0; i < BACKPACK_SIZE; i++) {
      if (getSlot("bs", i) === "Empty bottle") {
        setSlot("bs", i, "Water bottle");
        filled++;
      }
    }
    changeStat("thirst", 25);
    text += " You drink your fill (+25 thirst)";
    text += filled
      ? ` and refill ${filled} bottle${filled > 1 ? "s" : ""}.`
      : ", but you have no empty bottles to carry any back.";
    return text;
  },
  rest() {
    changeStat("hunger", -4);
    changeStat("thirst", -5);
    let text = pick(restTexts);
    if (localStorage.condition === empty) {
      changeStat("health", 10);
      text += " (+10 health)";
    } else if (randd(100) < 35) {
      text += ` Your ${localStorage.condition.toLowerCase()} finally fades away.`;
      localStorage.condition = empty;
    } else {
      changeStat("health", 3);
      text += ` Your ${localStorage.condition.toLowerCase()} lingers, but the rest helps a little (+3 health).`;
    }
    return text;
  },
};

function nightEvent() {
  const r = randd(10);
  if (r < 4) {
    moodChange("worse");
    return "<br>Dream: " + pick(nightmares);
  } else if (r < 8) {
    moodChange("better");
    return "<br>Dream: " + pick(happyDreams);
  }
  return "<br>You woke up during the night. " + pick(nightEvents.concat(goodNightEvents));
}

function nextDay(action) {
  if (localStorage.dead) return;
  day++;
  let story = "Day " + day + ": " + dayActions[action]();
  if (randd(10) < 2) story += nightEvent();

  // sickness damage
  const sickness = sicknessTraitsWithDanger.find(
    (s) => s.sickness === localStorage.condition
  );
  if (sickness) {
    changeStat("health", -sickness.danger);
    story += `<br>Your ${sickness.sickness.toLowerCase()} costs you ${sickness.danger} health.`;
  }

  localStorage.day = day;
  localStorage.lastStory = story;
  localStorage.fullStory += story + "<br><br>";
  storyDisplay(story);
  itemMessage("");
  $("#storyTitle").text("Day " + day);
  renderStats();
  renderCondition();
  checkDeath();
}

// first click: find the shelter
$("#continue").on("click", function () {
  const text = day1Text + pick(restTexts);
  day = 1;
  localStorage.day = day;
  localStorage.lastStory = text;
  localStorage.fullStory = text + "<br><br>";
  storyDisplay(text);
  setupDayView();
});
$("#actScavenge").on("click", () => nextDay("scavenge"));
$("#actWater").on("click", () => nextDay("water"));
$("#actRest").on("click", () => nextDay("rest"));

// ---------------------------------------------------------------
// Selecting slots
// ---------------------------------------------------------------
function updateButtons() {
  const has = !!selected && !localStorage.dead;
  $("#useItem, #deleteItem, #moveItem").prop("disabled", !has);
  $("#moveItem").text(
    selected && selected.type === "ss" ? "move to backpack" : "move to shelter"
  );
}
function select(type, index) {
  selected = type ? { type, index } : null;
  renderInventory();
  updateButtons();
}
function slotFromElement(el) {
  const type = el.classList.contains("bs") ? "bs" : "ss";
  return { type, index: [...slotEls(type)].indexOf(el) };
}
$(".bs, .ss").on("click", function () {
  const { type, index } = slotFromElement(this);
  const same = selected && selected.type === type && selected.index === index;
  if (same || getSlot(type, index) === empty) select(null);
  else select(type, index);
});
// double click = use straight away
$(".bs, .ss").on("dblclick", function () {
  const { type, index } = slotFromElement(this);
  if (getSlot(type, index) === empty) return;
  select(type, index);
  useSelected();
});
updateButtons();

// ---------------------------------------------------------------
// Use / delete / move
// ---------------------------------------------------------------
function useSelected() {
  if (!selected || localStorage.dead) return;
  const { type, index } = selected;
  const name = getSlot(type, index);
  const info = itemInfo(name);
  let msg = "You can't find a use for that right now.";
  let consume = false;

  switch (info.kind) {
    case "food":
    case "drink":
      changeStat("hunger", info.hunger);
      changeStat("thirst", info.thirst);
      msg = pick(info.kind === "food" ? eatingTexts : drinkingCannedTexts);
      if (name === "Rotten something?") {
        msg = "That tasted awful... your stomach turns.";
        if (randd(2) === 0 && localStorage.condition === empty) {
          localStorage.condition = "Food Poisoning";
          msg += " You've got food poisoning.";
        }
      }
      consume = true;
      break;
    case "water":
      localStorage.thirst = 100;
      msg = pick(drinkingTexts);
      setSlot(type, index, "Empty bottle");
      break;
    case "emptyBottle":
      msg = "The bottle is empty. Look for water to refill it.";
      break;
    case "fun":
      if (num("lastFunDay") === day) {
        msg = "You've already had some fun today. Maybe tomorrow.";
        break;
      }
      localStorage.lastFunDay = day;
      if (name === localStorage.likedItem) {
        moodChange("better");
        msg = `Playing ${name} brings back good memories. You feel better.`;
      } else if (randd(10) < 3) {
        moodChange("better");
        msg = "You enjoyed yourself.";
      } else {
        msg = "It passed the time, but didn't lift your spirits much.";
      }
      break;
    case "survival":
      if (name === "First aid kit") {
        changeStat("health", 25);
        localStorage.condition = empty;
        msg = "You patch yourself up with the first aid kit (+25 health).";
        consume = true;
      } else if (name === "Medications" || name === "Multi-vitamins") {
        changeStat("health", 5);
        localStorage.condition = empty;
        msg = `You take the ${name.toLowerCase()} and start to feel better (+5 health).`;
        consume = true;
      } else if (name === "hygiene items") {
        moodChange("better");
        msg = "You got a reminder of the times before the war.";
        consume = true;
      } else if (name === "Map and compass") {
        localStorage.locationPoint = 2;
        msg = "You found out your location: " + localStorage.locationOfPlayer + ".";
      }
      break;
  }

  if (consume) setSlot(type, index, empty);
  if (getSlot(type, index) === empty) select(null);
  itemMessage(msg);
  renderStats();
  renderCondition();
}

$("#useItem").on("click", useSelected);

$("#deleteItem").on("click", function () {
  if (!selected) return;
  const { type, index } = selected;
  itemMessage("You threw away the " + getSlot(type, index) + ".");
  setSlot(type, index, empty);
  select(null);
});

$("#moveItem").on("click", function () {
  if (!selected) return;
  if (day === 0) {
    itemMessage("You haven't found a shelter yet.");
    return;
  }
  const { type, index } = selected;
  const target = type === "bs" ? "ss" : "bs";
  const slot = findEmpty(target);
  if (slot === -1) {
    itemMessage(`Your ${target === "bs" ? "backpack" : "shelter"} is full.`);
    return;
  }
  setSlot(target, slot, getSlot(type, index));
  setSlot(type, index, empty);
  select(null);
});

// ---------------------------------------------------------------
// Death
// ---------------------------------------------------------------
const scoreOfRun = () => {
  const moodValues = { Happy: 14, Normal: 10, Sad: 8, Depressed: 4 };
  return 10 * day * (moodValues[localStorage.mood] || 10) * num("locationPoint");
};

function checkDeath() {
  let reason;
  if (num("health") <= 0) {
    reason = "The character didn't mind losing a little too much blood.";
  } else if (num("thirst") <= 0) {
    reason = "The character forgot to consider drinking water in order to survive.";
  } else if (num("hunger") <= 0) {
    reason = "The character's stomach and back came into contact.";
  }
  if (!reason) return;
  localStorage.dead = reason;
  localStorage.fullStory +=
    "<br>" +
    localStorage.mainCharacterName +
    " died. " +
    reason +
    "<br><br>score: " +
    scoreOfRun();
  showDeathScreen();
}

function showDeathScreen() {
  $("#mainGameDisplay").hide();
  $("#playAgain").show();
  $("#fullStoryDisplay").show().html(localStorage.fullStory);
  select(null);
}
if (localStorage.dead) showDeathScreen();
