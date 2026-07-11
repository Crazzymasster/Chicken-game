// Step 3: Add player character and position it

const playButton = document.getElementById('playButton');
const startPrompt = document.getElementById('startPrompt');
const gameContainer = document.getElementById('gameContainer');
const chicken = document.getElementById('chicken');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');

// Game state
let score = 0;
let lives = 3;
let animationFrame;

// Player variables
let playerX = 100;      // Horizontal position
let playerY = 400;      // Vertical position (from top)
const playerWidth = 50;
const playerHeight = 50;

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});

// Initialize game
function initializeGame() {
    playerX = 100;
    playerY = 400;
    
    // Set player position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

// Game loop - runs every frame
function gameLoop() {
    // Game updates will go here in next steps
    animationFrame = requestAnimationFrame(gameLoop);
}
