// Shared state and inventory helpers
const empty = "Empty";
const BACKPACK_SIZE = 12;
const SHELTER_SIZE = 24;
const day1Text = "After a long time around the streets you found a shelter. ";

// the currently selected slot: { type: "bs" | "ss", index } or null
let selected = null;

const randd = (hNumb) => Math.floor(Math.random() * hNumb);
const pick = (arr) => arr[randd(arr.length)];
const clamp = (v) => Math.max(0, Math.min(100, v));
const num = (key) => Number(localStorage[key]) || 0;
const signed = (n) => (n >= 0 ? "+" : "") + n;

// localStorage keys stay the same as before (character00, shelter00...) so old saves still load
const slotKey = (type, i) =>
  (type === "bs" ? "character" : "shelter") + String(i).padStart(2, "0");
const slotEls = (type) => document.querySelectorAll("." + type);
const getSlot = (type, i) => localStorage[slotKey(type, i)] || empty;
const setSlot = (type, i, item) => {
  localStorage[slotKey(type, i)] = item;
  renderSlot(type, i);
};
const findEmpty = (type) => {
  const size = type === "bs" ? BACKPACK_SIZE : SHELTER_SIZE;
  for (let i = 0; i < size; i++) {
    if (getSlot(type, i) === empty) return i;
  }
  return -1;
};
const changeStat = (stat, delta) => {
  localStorage[stat] = clamp(num(stat) + delta);
};

// what kind of item is this?
const findItem = (list, name) => list.find((entry) => entry[0] === name);
function itemInfo(name) {
  let e;
  if ((e = findItem(survivalFoodsWithEnergy, name)))
    return { kind: "food", hunger: e[1], thirst: e[2] };
  if ((e = findItem(cannedDrinks, name)))
    return { kind: "drink", hunger: e[1], thirst: e[2] };
  if (name === "Water bottle") return { kind: "water" };
  if (name === "Empty bottle") return { kind: "emptyBottle" };
  if (findItem(entertainmentItemsWithWeight, name)) return { kind: "fun" };
  if (findItem(survivalItemsWithWeight, name)) return { kind: "survival" };
  return { kind: "unknown" };
}

// tooltip text shown when hovering an item
function describeItem(name) {
  const info = itemInfo(name);
  switch (info.kind) {
    case "food":
    case "drink":
      return `${name}: ${signed(info.hunger)} hunger, ${signed(info.thirst)} thirst`;
    case "water":
      return "Water bottle: fully restores thirst";
    case "emptyBottle":
      return "Empty bottle: refill it by looking for water";
    case "fun":
      return `${name}: may lift your mood (once a day)`;
    case "survival":
      return itemDescriptions[name] || name;
    default:
      return "";
  }
}

function renderSlot(type, i) {
  const el = slotEls(type)[i];
  const item = getSlot(type, i);
  el.textContent = item;
  el.title = describeItem(item);
  el.classList.toggle("empty-slot", item === empty);
  el.classList.toggle(
    "selected",
    !!selected && selected.type === type && selected.index === i
  );
}

function renderInventory() {
  for (let i = 0; i < BACKPACK_SIZE; i++) renderSlot("bs", i);
  for (let i = 0; i < SHELTER_SIZE; i++) renderSlot("ss", i);
}

$("#playAgain").hide();
$("#fullStoryDisplay").hide();
