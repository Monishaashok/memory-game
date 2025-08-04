const emojis = ['😺','🐶','🐵','🦄','🐸','🐷','🐼','🐰'];
let cards = [];
let firstCard = null;
let secondCard = null;
let lock = false;
let flips = 0;
let timer;
let timeLeft = 60;

const gameGrid = document.getElementById("game");
const flipsDisplay = document.getElementById("flips");
const timerDisplay = document.getElementById("timer");

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createCards() {
  const doubled = [...emojis, ...emojis];
  const shuffled = shuffle(doubled);
  gameGrid.innerHTML = "";
  cards = [];

  shuffled.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.dataset.index = index;
    card.addEventListener("click", () => flipCard(card));
    cards.push(card);
    gameGrid.appendChild(card);
  });
}

function flipCard(card) {
  if (lock || card.classList.contains("revealed")) return;

  card.textContent = card.dataset.emoji;
  card.classList.add("revealed");

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    lock = true;
    flips++;
    flipsDisplay.textContent = flips;

    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
      resetFlips();
      checkWin();
    } else {
      setTimeout(() => {
        firstCard.textContent = "";
        secondCard.textContent = "";
        firstCard.classList.remove("revealed");
        secondCard.classList.remove("revealed");
        resetFlips();
      }, 700);
    }
  }
}

function resetFlips() {
  firstCard = null;
  secondCard = null;
  lock = false;
}

function checkWin() {
  const allRevealed = cards.every(card => card.classList.contains("revealed"));
  if (allRevealed) {
    clearInterval(timer);
    alert(`🎉 You Win! Total Flips: ${flips}`);
  }
}

function startGame() {
  flips = 0;
  timeLeft = 60;
  flipsDisplay.textContent = flips;
  timerDisplay.textContent = timeLeft;
  createCards();

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("⏰ Time's up! Try again.");
    }
  }, 1000);
}

// Auto-start on load
window.onload = startGame;
