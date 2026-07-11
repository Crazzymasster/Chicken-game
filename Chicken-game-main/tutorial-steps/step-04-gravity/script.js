// Step 4: Add gravity physics

const playButton = document.getElementById('playButton');
const startPrompt = document.getElementById('startPrompt');
const gameContainer = document.getElementById('gameContainer');
const chicken = document.getElementById('chicken');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');

let score = 0;
let lives = 3;
let animationFrame;

// Player variables
let playerX = 100;
let playerY = 0;  // Start at the top
const playerWidth = 50;
const playerHeight = 50;

// Player physics
let playerVelocityY = 0;    // Vertical speed
const gravity = 0.6;         // How fast gravity pulls
const maxFallSpeed = 15;     // Maximum falling speed

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});

function initializeGame() {
    playerX = 100;
    playerY = 0;  // Start at top so we can see gravity work
    playerVelocityY = 0;
}

function gameLoop() {
    updatePlayer();
    animationFrame = requestAnimationFrame(gameLoop);
}

function updatePlayer() {
    // Apply gravity - increases velocity downward
    playerVelocityY += gravity;
    
    // Limit maximum fall speed
    if (playerVelocityY > maxFallSpeed) {
        playerVelocityY = maxFallSpeed;
    }
    
    // Apply vertical movement
    playerY += playerVelocityY;
    
    // Update player visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
