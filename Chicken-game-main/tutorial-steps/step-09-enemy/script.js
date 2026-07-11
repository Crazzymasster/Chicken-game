// Step 9: Add a patrolling enemy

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

let playerVelocityX = 0;
let playerVelocityY = 0;
const moveSpeed = 5;
const gravity = 0.6;
const maxFallSpeed = 15;
const jumpPower = 15;

let cameraX = 0;
const WORLD_WIDTH = 3000;

const keys = {};

const platforms = [
    { x: 0, y: 500, width: 400, height: 20 },
    { x: 500, y: 450, width: 200, height: 20 },
    { x: 800, y: 380, width: 200, height: 20 },
    { x: 1100, y: 450, width: 200, height: 20 },
    { x: 1400, y: 350, width: 200, height: 20 },
    { x: 1700, y: 420, width: 250, height: 20 },
    { x: 2050, y: 350, width: 200, height: 20 },
    { x: 2350, y: 450, width: 300, height: 20 },
    { x: 2750, y: 500, width: 250, height: 20 }
];

// NEW: Enemy that patrols back and forth
const enemy = {
    x: 800,              // Starting position
    y: 330,              // Y position (above platform 2)
    width: 40,
    height: 40,
    speed: 2,            // Movement speed
    direction: 1,        // 1 = right, -1 = left
    patrolStart: 800,    // Left boundary
    patrolEnd: 1000,     // Right boundary
    element: null
};

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});

document.addEventListener('keydown', function(event) {
    keys[event.key.toLowerCase()] = true;
    
    if ((event.key === ' ' || event.key.toLowerCase() === 'w') && isOnGround()) {
        playerVelocityY = -jumpPower;
    }
});

document.addEventListener('keyup', function(event) {
    keys[event.key.toLowerCase()] = false;
});

function initializeGame() {
    playerX = 100;
    playerY = 400;
    playerVelocityY = 0;
    
    // Create platforms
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
    
    // NEW: Create enemy element
    const enemyElement = document.createElement('div');
    enemyElement.className = 'enemy';
    enemyElement.style.width = enemy.width + 'px';
    enemyElement.style.height = enemy.height + 'px';
    gameContainer.appendChild(enemyElement);
    enemy.element = enemyElement;
}

function gameLoop() {
    updatePlayer();
    updateEnemy();  // NEW: Update enemy each frame
    animationFrame = requestAnimationFrame(gameLoop);
}

function updatePlayer() {
    playerVelocityX = 0;
    if (keys['a'] || keys['arrowleft']) {
        playerVelocityX = -moveSpeed;
    }
    if (keys['d'] || keys['arrowright']) {
        playerVelocityX = moveSpeed;
    }
    
    playerX += playerVelocityX;
    
    playerVelocityY += gravity;
    if (playerVelocityY > maxFallSpeed) {
        playerVelocityY = maxFallSpeed;
    }
    
    playerY += playerVelocityY;
    
    const platformBelow = getPlatformBelow();
    if (platformBelow) {
        playerY = platformBelow.y - playerHeight;
        playerVelocityY = 0;
    }
    
    if (playerX < 0) playerX = 0;
    if (playerX > WORLD_WIDTH - playerWidth) playerX = WORLD_WIDTH - playerWidth;
    
    updateCamera();
    
    chicken.style.left = (playerX - cameraX) + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

// NEW: Update enemy position
function updateEnemy() {
    // Move enemy back and forth
    enemy.x += enemy.speed * enemy.direction;
    
    // Change direction at patrol boundaries
    if (enemy.x >= enemy.patrolEnd) {
        enemy.direction = -1;  // Turn left
    } else if (enemy.x <= enemy.patrolStart) {
        enemy.direction = 1;   // Turn right
    }
    
    // Update enemy position (relative to camera)
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    enemy.element.style.bottom = (600 - enemy.y - enemy.height) + 'px';
}

function updateCamera() {
    const containerWidth = gameContainer.clientWidth;
    
    cameraX = playerX - containerWidth / 2 + playerWidth / 2;
    
    if (cameraX < 0) cameraX = 0;
    if (cameraX > WORLD_WIDTH - containerWidth) {
        cameraX = WORLD_WIDTH - containerWidth;
    }
    
    platforms.forEach(platform => {
        platform.element.style.left = (platform.x - cameraX) + 'px';
    });
    
    // NEW: Update enemy relative to camera
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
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
