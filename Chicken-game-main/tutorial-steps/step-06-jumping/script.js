// Step 6: Add jumping with keyboard input

const playButton = document.getElementById('playButton');
const startPrompt = document.getElementById('startPrompt');
const gameContainer = document.getElementById('gameContainer');
const chicken = document.getElementById('chicken');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');

let score = 0;
let lives = 3;
let animationFrame;

let playerX = 100;
let playerY = 0;
const playerWidth = 50;
const playerHeight = 50;

let playerVelocityY = 0;
const gravity = 0.6;
const maxFallSpeed = 15;
const jumpPower = 15;

// Track which keys are pressed
const keys = {};

const platforms = [
    { x: 0, y: 500, width: 400, height: 20 },
    { x: 500, y: 450, width: 200, height: 20 },
    { x: 800, y: 380, width: 200, height: 20 },
    { x: 1100, y: 450, width: 200, height: 20 }
];

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});

// Keyboard input handlers
document.addEventListener('keydown', function(event) {
    keys[event.key.toLowerCase()] = true;
    
    // Jump with spacebar or W - only when on ground
    if ((event.key === ' ' || event.key.toLowerCase() === 'w') && isOnGround()) {
        playerVelocityY = -jumpPower;  // Negative = upward
    }
});

document.addEventListener('keyup', function(event) {
    keys[event.key.toLowerCase()] = false;
});

function initializeGame() {
    playerX = 100;
    playerY = 400;
    playerVelocityY = 0;
    
    platforms.forEach(platform => {
        const platformElement = document.createElement('div');
        platformElement.className = 'platform';
        platformElement.style.width = platform.width + 'px';
        platformElement.style.height = platform.height + 'px';
        platformElement.style.left = platform.x + 'px';
        platformElement.style.bottom = (600 - platform.y) + 'px';
        gameContainer.appendChild(platformElement);
        platform.element = platformElement;
    });
}

function gameLoop() {
    updatePlayer();
    animationFrame = requestAnimationFrame(gameLoop);
}

function updatePlayer() {
    // Apply gravity
    playerVelocityY += gravity;
    if (playerVelocityY > maxFallSpeed) {
        playerVelocityY = maxFallSpeed;
    }
    
    // Apply vertical movement
    playerY += playerVelocityY;
    
    // Platform collision
    const platformBelow = getPlatformBelow();
    if (platformBelow) {
        playerY = platformBelow.y - playerHeight;
        playerVelocityY = 0;
    }
    
    // Update visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

function getPlatformBelow() {
    for (let platform of platforms) {
        if (playerX + playerWidth > platform.x &&
            playerX < platform.x + platform.width &&
            playerY + playerHeight >= platform.y - 5 &&
            playerY + playerHeight <= platform.y + 10 &&
            playerVelocityY >= 0) {
            return platform;
        }
    }
    return null;
}

function isOnGround() {
    return getPlatformBelow() !== null;
}
