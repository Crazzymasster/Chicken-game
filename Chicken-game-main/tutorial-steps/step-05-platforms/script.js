// Step 5: Add platforms with collision detection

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

// Platforms array - each has x, y position, width, and height
const platforms = [
    { x: 0, y: 500, width: 400, height: 20 },      // Starting ground
    { x: 500, y: 450, width: 200, height: 20 },    // Platform 1
    { x: 800, y: 380, width: 200, height: 20 },    // Platform 2
    { x: 1100, y: 450, width: 200, height: 20 }    // Platform 3
];

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});

function initializeGame() {
    playerX = 100;
    playerY = 400;  // Start on first platform
    playerVelocityY = 0;
    
    // Create platform elements
    platforms.forEach(platform => {
        const platformElement = document.createElement('div');
        platformElement.className = 'platform';
        platformElement.style.width = platform.width + 'px';
        platformElement.style.height = platform.height + 'px';
        platformElement.style.left = platform.x + 'px';
        platformElement.style.bottom = (600 - platform.y) + 'px';
        gameContainer.appendChild(platformElement);
        platform.element = platformElement;  // Save reference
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
    
    // Check platform collision
    const platformBelow = getPlatformBelow();
    if (platformBelow) {
        playerY = platformBelow.y - playerHeight;
        playerVelocityY = 0;  // Stop falling
    }
    
    // Update visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

// Helper function to check if player is on a platform
function getPlatformBelow() {
    for (let platform of platforms) {
        // Check if player is above platform and overlapping horizontally
        if (playerX + playerWidth > platform.x &&
            playerX < platform.x + platform.width &&
            playerY + playerHeight >= platform.y - 5 &&
            playerY + playerHeight <= platform.y + 10 &&
            playerVelocityY >= 0) {  // Only when falling
            return platform;
        }
    }
    return null;
}

function isOnGround() {
    return getPlatformBelow() !== null;
}
