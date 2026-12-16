// --- Game State & DOM References ---
const colors = [
    'red', 'blue', 'green', 'purple', 'orange', 'pink',
    'red', 'blue', 'green', 'purple', 'orange', 'pink'
];

// Build the initial shuffled deck
let cards = shuffle(colors.concat(colors));
let selectedCards = [];
let score = 0;
let timeLeft = 30;
let gameInterval;

// Cache DOM elements used during gameplay
const startbtn = document.getElementById('startbtn');
const gameContainer = document.getElementById('game-container');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');

// --- Entry Point ---
// Start a new round when the start button is clicked
startbtn.addEventListener('click', startGame);

// --- Game Lifecycle ---
function startGame() {
    // Reset timer, button state, score, selection, and board for a new game
    let timeLeft = 30;
    startbtn.disabled = true;
    score = 0; // Reset score to zero
    scoreElement.textContent = `Score: ${score}`;
    startGameTimer(timeLeft);
    cards = shuffle(colors.concat(colors));
    selectedCards = [];
    gameContainer.innerHTML = '';

    // Render cards and listen for clicks inside the board
    generateCards();
    gameContainer.addEventListener('click', handleCardClick);
}

function startGameTimer(timeLeft) {
    // Display initial time and count down every second
    timerElement.textContent = `Time Left: ${timeLeft}`;
    gameInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time Left: ${timeLeft}`;

        // Stop the timer and end the round when time runs out
        if (timeLeft === 0) {
            clearInterval(gameInterval);
            let timeLeft = 30;
            alert('Game Over!');
            startbtn.disabled = false;
        }
    }, 1000);
}

// --- Board Setup & Utilities ---
function generateCards() {
    // Create a hidden card element for each color in the shuffled deck
    for (const color of cards) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.color = color;
        card.textContent = '?';
        gameContainer.appendChild(card);
    }
}

function shuffle(array) {
    // Fisher-Yates shuffle to randomize card positions in place
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- Gameplay & Matching ---
function handleCardClick(event) {
    const card = event.target;

    // Ignore clicks outside cards or on already matched cards
    if (!card.classList.contains('card') || card.classList.contains('matched')) {
        return;
    }

    // Reveal the clicked card and track it in selectedCards
    card.textContent = card.dataset.color;
    card.style.backgroundColor = card.dataset.color;
    selectedCards.push(card);

    // Once two cards are flipped, check if they match after a short delay
    if (selectedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [card1, card2] = selectedCards;

    if (card1.dataset.color === card2.dataset.color) {
        // Keep matching cards revealed, mark them matched, and update the score
        card1.classList.add('matched');
        card2.classList.add('matched');
        score += 2;
        scoreElement.textContent = `Score: ${score}`;
    } else {
        // Flip non-matching cards back face-down
        card1.textContent = '?';
        card2.textContent = '?';
        card1.style.backgroundColor = '#ddd';
        card2.style.backgroundColor = '#ddd';
    }

    // Clear selected cards for the next pair
    selectedCards = [];
}