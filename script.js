// Values that change while playing
let xp = 0;
let health = 100;
let gold = 50;
let currentWeaponIndex = 0; // which weapon in the weapons array the player has
let fighting; // index of the monster being fought (0 slime, 1 beast, 2 dragon)
let monsterHealth;
let inventory = ["stick"]; // weapons the player own

// Page elements, querySelector("#id") finds the element with that id in the HTML
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

// Array of objects, each weapon has a name and a power
const weapons = [
  { name: "stick", power: 5 },
  { name: "dagger", power: 30 },
  { name: "claw hammer", power: 50 },
  { name: "sword", power: 100 },
];

// Array of objects, each monster has a name, level, and health
const monsters = [
  {
    name: "slime",
    level: 2,
    health: 15,
  },
  {
    name: "fanged beast",
    level: 8,
    health: 60,
  },
  {
    name: "dragon",
    level: 20,
    health: 300,
  },
];

// Each location object describes one screen of the game:
// its button labels, what each button does, and the message.
// Function names have NO () because I'm storing the function, not running it.
const locations = [
  {
    name: "town square", // locations[0]
    "button text": ["Go to store", "Go to cave", "Fight dragon"],
    "button functions": [goStore, goCave, fightDragon],
    text: 'You are in the town square. You see a sign that says "Store".',
  },
  {
    name: "store", // locations[1]
    "button text": [
      "Buy 10 health (10 gold)",
      "Buy weapon (30 gold)",
      "Go to town square",
    ],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: "You enter the store.",
  },
  {
    name: "cave", // locations[2]
    "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
    "button functions": [fightSlime, fightBeast, goTown],
    text: "You enter the cave. You see some monsters.",
  },
  {
    name: "fight", // locations[3]
    "button text": ["Attack", "Dodge", "Run"],
    "button functions": [attack, dodge, goTown],
    text: "You are fighting a monster.",
  },
  {
    name: "kill monster", // locations[4]
    "button text": [
      "Go to town square",
      "Go to town square",
      "Go to town square",
    ],
    "button functions": [goTown, goTown, goTown],
    text: 'The monster screams "Arg!" as it dies. You gain experience points and find gold.',
  },
  {
    name: "lose", // locations[5]
    "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
    "button functions": [restart, restart, restart],
    text: "You die. &#x2620;", // &#x2620; is an HTML code for a skull emoji
  },
  {
    name: "win", // locations[6]
    "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
    "button functions": [restart, restart, restart],
    text: "You defeat the dragon! YOU WIN THE GAME! &#x1F389;",
  },
];

// initialize buttons
// start of game
// Connect the starting buttons to functions (no () so they run on click, not now)
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

// switch the main screen
// Connect the starting buttons to functions (no () so they run on click, not now).
function update(location) {
  monsterStats.style.display = "none";
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];
  text.innerHTML = location.text;
}

// Navigation, shows a location
function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}

function goCave() {
  update(locations[2]);
}

// store
function buyHealth() {
  if (gold >= 10) {
    // if the player can afford it
    gold -= 10; // spend gold (-= compound assignment)
    health += 10; // gain health
    goldText.innerText = gold; // variables changed, so update the page too
    healthText.innerText = health;
  } else {
    text.innerText = "You do not have enough gold to buy health.";
    button2.innerText = "Sell weapon for 15 gold"; // offer another option
    button2.onclick = sellWeapon;
  }
}

function buyWeapon() {
  // outer check: is there still a better weapon to buy?
  if (currentWeaponIndex < weapons.length - 1) {
    // inner check: can the player afford it?
    if (gold >= 30) {
      gold -= 30;
      currentWeaponIndex++; // move to the next weapon
      goldText.innerText = gold;
      let newWeapon = weapons[currentWeaponIndex].name; //let the player know about the bought weapon.
      text.innerText = "You now have a " + newWeapon + ".";
      inventory.push(newWeapon); //push new weapon inside inventory
      text.innerText += " In your inventory you have: " + inventory; // += adds to existing text
    } else {
      text.innerText = "You do not have enough gold to buy a weapon.";
    }
  } else {
    text.innerText = "You already have the most powerful weapon!";
  }
}

function sellWeapon() {
  // this will stop selling your 1 and only weapon
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    let currentWeapon = inventory.shift(); //Take the first element inside the inventory and assign it as your weapon.
    text.innerText = "You sold a " + currentWeapon + ".";
    text.innerText += " In your inventory you have: " + inventory;
  } else {
    text.innerText = "Don't sell your only weapon!";
  }
}

// Starting a fight. Each one sets which monster (by index), then starts the fight
function fightSlime() {
  fighting = 0;
  goFight();
}

function fightBeast() {
  fighting = 1;
  goFight();
}

function fightDragon() {
  fighting = 2;
  goFight();
}

function goFight() {
  update(locations[3]); // switch to the fight screen
  monsterHealth = monsters[fighting].health; //Set monster's starting health
  //Display the monster's stats.
  monsterStats.style.display = "block"; // show the monster stats
  monsterHealthText.innerText = monsterHealth; // Update the text for the current monster's name and health.
}

// Fighting
function attack() {
  text.innerText = "The " + monsters[fighting].name + " attacks.";
  text.innerText +=
    " You attack it with your " + weapons[currentWeaponIndex].name + ".";
  health -= monsters[fighting].level; // monster hurts you (more at higher level)
  monsterHealth -=
    weapons[currentWeaponIndex].power + +Math.floor(Math.random() * xp) + 1; //Add a random number between 1 and the value of xp to monsterHealth
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;
  if (health <= 0) {
    lose(); // you died
    // monster died
  } else if (monsterHealth <= 0) {
    // strict equality: 2 is the dragon
    if (fighting === 2) {
      winGame(); // beat the dragon, game over, you win
    } else {
      defeatMonster(); // normal monster, get rewards
    }
  }
}

function dodge() {
  text.innerText = "You dodge the attack from the " + monsters[fighting].name;
}

// After the fight
function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7); // reward based on level, rounded down
  xp += monsters[fighting].level;
  goldText.innerText = gold; // update the page
  xpText.innerText = xp;
  update(locations[4]); // show the "kill monster" screen
}

function lose() {
  update(locations[5]);
}

function winGame() {
  update(locations[6]);
}

// Restart game. Put every game variable back to its starting value, update the page, go to town
function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeaponIndex = 0;
  inventory = ["stick"];
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  goTown();
}
