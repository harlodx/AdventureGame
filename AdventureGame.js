/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/

const readline = require("readline-sync");

// Create variables for player stats
let playerName = "";
let playerHealth = 100;
let currentLocation = "village";
let currentGold = 100;
let gameRunning = true;
let inventory = [];

// Get player name using readline-sync


// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");

//Display welcome message and starting stats
console.log("What is your name, brave adventurer?");

playerName = readline.question();
console.log("Welcome " + playerName);
console.log("Your current gold amount is: " + currentGold);