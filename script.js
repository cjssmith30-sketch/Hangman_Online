
const words = [
  "PYTHON", "NOTEBOOK", "HANGMAN", "PROGRAMMING",
  "CAT","DOG","FISH","TREE","BIRD","MOON","STAR","BOOK","SHIP","COW",
  "LION","FROG","BEAR","DUCK","GOAT","MILK","BREAD","WIND","FIRE","RAIN",
  "SNOW","SUN","BALL","GAME","TOY","MAP","KEY","HAT","BAG","EGG",
  "CAR","BUS","TRAIN","BIKE","NOTE","SOAP","SALT","SAND","WOOD","ROCK",
  "RUG","CUP","DESK","FAN","FLAG","BELL","JAR","RING","CAGE","COIN",
  "PLANET","GUITAR","MARKER","BRIDGE","TUNNEL","MARKET","SCHOOL","JUNGLE","FARMER","DINNER",
  "FOREST","GARDEN","VILLAGE","KITCHEN","LIBRARY","STATION","HOSPITAL","SUNSET","RAINBOW","THUNDER",
  "COMPUTER","PRINTER","NOTEPAD","BATTERY","BALLOON","BOTTLES","CAMERA","PRINCES","TOWERS","FURNACE",
  "TENNIS","SOCCER","HOCKEY","RABBIT","PENGUIN","ELEVEN","TWELVE","FRIDAY","MONDAY","TUESDAY",
  "ORANGE","BANANA","CHERRY","STRAW","PEANUT","BUTTER","COOKIE","TURTLE","SPIDER","SNAKES",
  "ELEPHANT","CROCODILE","ALLIGATOR","KANGAROO","HIPPOPOTAMUS","CHOCOLATES","VOLCANOES","MOUNTAINS",
  "CELEBRATION","EXPERIMENT","ADVENTURERS","PHOTOGRAPH","TELESCOPE","ASTRONAUT","MICROSCOPE","DISCOVERY",
  "CARNATIONS","DINOSAURUS","EXPRESSION","ADMISSION","DEVELOPER","PROGRAMMER","COMBINATION","ASSISTANTS",
  "FIREWORKS","MECHANICAL","HIGHLIGHTS","HONEYMOONS","GENERATORS","REVOLUTION","INVESTMENT","NEWSPAPERS",
  "UNDERSTAND","ENVIRONMENT","EDUCATIONAL","RESTAURANT","CELEBRITIES","COMMUNICATE","DICTIONARY",
  "APPLICATION","HEADQUARTERS","TRANSPORT","RELATIONSHIP","ANNOUNCEMENT","RESPONSIBLE","INFORMATION",
  "OPPORTUNITY","CONVERSATION","ARCHITECTURE","ENTERTAINMENT"
];

let word = words[Math.floor(Math.random() * words.length)];
let guessed = Array(word.length).fill("_");
let wrongGuesses = 0;

function setButtonsEnabled(enabled) {
  document.querySelectorAll("#letters button").forEach(b => (b.disabled = !enabled));
}

function render() {
  const wordEl = document.getElementById("word");
  wordEl.innerHTML = "";

  guessed.forEach((ch) => {
    const span = document.createElement("span");
    span.className = "letter-slot";
    span.textContent = ch;  // shows either "_" or the letter
    wordEl.appendChild(span);
  });

  document.getElementById("hangman-image").src = `images/hangman${wrongGuesses + 1}.png`;
}

function endGame(message) {
  document.getElementById("message").textContent = message;
  setButtonsEnabled(false);
  document.getElementById("end-buttons").style.display = "block";
}

function resetGame() {
  word = words[Math.floor(Math.random() * words.length)];
  guessed = Array(word.length).fill("_");
  wrongGuesses = 0;

  document.getElementById("message").textContent = "";
  document.getElementById("end-buttons").style.display = "none";
  document.querySelectorAll("#letters button").forEach(b => b.disabled = false);

  render();
}

function guessLetter(letter, btn) {
  btn.disabled = true;
  const upper = letter.toUpperCase();

  if (word.includes(upper)) {
    for (let i = 0; i < word.length; i++) {
      if (word[i] === upper) guessed[i] = upper;
    }
  } else {
    wrongGuesses++;
  }

  render();

  if (!guessed.includes("_")) {
    endGame("🎉 You Win!");
  } else if (wrongGuesses >= 6) {
    endGame(`💀 Game Over! Word was: ${word}`);
  }
}

// create letter buttons
const lettersDiv = document.getElementById("letters");
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(l => {
  const btn = document.createElement("button");
  btn.textContent = l;
  btn.onclick = () => guessLetter(l, btn);
  lettersDiv.appendChild(btn);
});

// connect end buttons
document.getElementById("playAgainBtn").onclick = resetGame;
document.getElementById("quitBtn").onclick = () => window.close();

// draw underscores on load
render();