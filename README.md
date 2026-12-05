# Role Playing Game

A beginner-friendly, text-based RPG in JavaScript. Visit the store, battle monsters in the cave, and defeat the dragon, while practicing DOM manipulation and game logic.

This is one of my beginner JavaScript projects, built as part of my journey toward becoming a full-stack web developer.

## Live Demo

<img src="screenshots/rpg-screenshot.png" alt="RPG screenshot">

Play the game here: [Role Playing Game](https://jesterreyperez.github.io/javascriptProject-role-playing-game/)

## What I Learned

This project helped me practice some fundamental JavaScript concepts:

- Using variables to track the player's stats (XP, health, and gold)
- Storing data in arrays and objects (weapons, monsters, and locations)
- Writing functions to update the game
- Using `if` / `else` statements to check what the player can do
- Using `Math.random()` and `Math.floor()` for random attacks and hits
- DOM manipulation: changing text on the page and updating what the buttons do

## Technologies

- HTML
- CSS
- JavaScript

## How It Works

The player starts in the town square with 100 health, 50 gold, and a stick as their only weapon. From there, they can use the buttons to:

- **Go to the store:** buy health or a better weapon using gold
- **Go to the cave:** fight monsters to earn gold and XP
- **Fight the dragon:** the final boss!

Each location is stored as an object, and one `update` function changes the text and buttons on the page whenever the player goes somewhere new. During a fight, the game uses random numbers to decide the damage and whether an attack hits or misses. If the player's health reaches 0, the game is over and they can restart.

## How to Play

1. Open `index.html` in your browser.
2. Click the buttons to move around and make choices.
3. Collect gold and XP, upgrade your weapon, and try to beat the dragon!

## Learning Status

This is a beginner project created while I am still learning JavaScript fundamentals at freeCodeCamp. I am keeping the project simple so I can focus on understanding the logic rather than adding too many features.

## Future Improvements

- [ ] Add more monsters and weapons
- [ ] Add sound effects
- [ ] Improve the visual design
- [ ] Make the game balance fairer

## About This Project

This project is part of my JavaScript learning journey at freeCodeCamp. My goal is to build projects as I learn new concepts and progress toward frontend and full-stack web development.
