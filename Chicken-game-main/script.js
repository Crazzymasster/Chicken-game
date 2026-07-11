// Get elements
const startPrompt = document.getElementById('startPrompt');
const playButton = document.getElementById('playButton');
const gameContainer = document.getElementById('gameContainer');
const chicken = document.getElementById('chicken');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');

// Game state
let score = 0;
let lives = 3;
let animationFrame;
let isInvincible = false;

// Player physics
let playerX = 100;
let playerY = 0;
let playerVelocityX = 0;
let playerVelocityY = 0;
const playerWidth = 50;
const playerHeight = 50;
const moveSpeed = 5;
const jumpPower = 15;
const gravity = 0.6;
const maxFallSpeed = 15;

// Camera/scroll
let cameraX = 0;
const WORLD_WIDTH = 3000; // Total world size

// Platforms array
const platforms = [
    { x: 0, y: 500, width: 400, height: 20 },      // Ground platform
    { x: 500, y: 450, width: 200, height: 20 },    // Platform 1
    { x: 800, y: 380, width: 200, height: 20 },    // Platform 2
    { x: 1100, y: 450, width: 200, height: 20 },   // Platform 3
    { x: 1400, y: 350, width: 200, height: 20 },   // Platform 4
    { x: 1700, y: 420, width: 250, height: 20 },   // Platform 5
    { x: 2050, y: 350, width: 200, height: 20 },   // Platform 6
    { x: 2350, y: 450, width: 300, height: 20 },   // Platform 7
    { x: 2750, y: 500, width: 250, height: 20 }    // End platform
];

// Enemy
const enemy = {
    x: 800,
    y: 330,
    width: 40,
    height: 40,
    speed: 2,
    direction: 1,
    patrolStart: 800,
    patrolEnd: 1000,
    element: null
};

// Flag at end of level
const flag = {
    x: 2850,  // Near the end platform
    y: 410,
    width: 30,
    height: 60,
    element: null
};

// Keyboard state
const keys = {};

// Play button click event
playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    initializeGame();
    gameLoop();
});





// Initialize game
function initializeGame() {
    // Set player starting position
    playerX = 100;
    playerY = 400;
    
    // Create platform elements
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
    
    // Create enemy element
    const enemyElement = document.createElement('div');
    enemyElement.className = 'enemy';
    enemyElement.style.width = enemy.width + 'px';
    enemyElement.style.height = enemy.height + 'px';
    gameContainer.appendChild(enemyElement);
    enemy.element = enemyElement;
    
    // Create flag element
    const flagElement = document.createElement('div');
    flagElement.className = 'flag';
    flagElement.style.width = flag.width + 'px';
    flagElement.style.height = flag.height + 'px';
    gameContainer.appendChild(flagElement);
    flag.element = flagElement;
}

// Keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    keys[key] = true;
    
    // Jump with spacebar or W
    if ((event.key === ' ' || key === 'w') && isOnGround()) {
        playerVelocityY = -jumpPower;
    }
    
    // Save game with 'O'
    if (key === 'o') {
        saveGameQuick();
    }
    
    // Load game with 'P'
    if (key === 'p') {
        loadGameQuick();
    }
});

document.addEventListener('keyup', function(event) {
    keys[event.key.toLowerCase()] = false;
});

// Check if player is on ground/platform
function isOnGround() {
    // Check each platform
    for (let platform of platforms) {
        if (playerX + playerWidth > platform.x &&
            playerX < platform.x + platform.width &&
            playerY + playerHeight >= platform.y - 5 &&
            playerY + playerHeight <= platform.y + 5 &&
            playerVelocityY >= 0) {
            return true;
        }
    }
    return false;
}

// Get platform player is standing on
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

// Update player physics
function updatePlayer() {
    // Horizontal movement
    playerVelocityX = 0;
    if (keys['a'] || keys['arrowleft']) {
        playerVelocityX = -moveSpeed;
    }
    if (keys['d'] || keys['arrowright']) {
        playerVelocityX = moveSpeed;
    }
    
    // Apply horizontal movement
    playerX += playerVelocityX;
    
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
    
    // Keep player in world bounds
    if (playerX < 0) playerX = 0;
    if (playerX > WORLD_WIDTH - playerWidth) playerX = WORLD_WIDTH - playerWidth;
    
    // Fall death
    if (playerY > 600) {
        loseLife();
        resetPlayerPosition();
    }
    
    // Update camera to follow player
    updateCamera();
    
    // Update player element position
    chicken.style.left = (playerX - cameraX) + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

// Update camera to follow player
function updateCamera() {
    const containerWidth = gameContainer.clientWidth;
    
    // Keep player centered when possible
    cameraX = playerX - containerWidth / 2 + playerWidth / 2;
    
    // Clamp camera to world bounds
    if (cameraX < 0) cameraX = 0;
    if (cameraX > WORLD_WIDTH - containerWidth) {
        cameraX = WORLD_WIDTH - containerWidth;
    }
    
    // Update all platforms relative to camera
    platforms.forEach(platform => {
        platform.element.style.left = (platform.x - cameraX) + 'px';
    });
    
    // Update enemy relative to camera
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    
    // Update flag relative to camera
    flag.element.style.left = (flag.x - cameraX) + 'px';
    flag.element.style.bottom = (600 - flag.y - flag.height) + 'px';
}

// Update enemy
function updateEnemy() {
    // Move enemy back and forth
    enemy.x += enemy.speed * enemy.direction;
    
    // Change direction at patrol boundaries
    if (enemy.x >= enemy.patrolEnd) {
        enemy.direction = -1;
    } else if (enemy.x <= enemy.patrolStart) {
        enemy.direction = 1;
    }
    
    // Update enemy position
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    enemy.element.style.bottom = (600 - enemy.y - enemy.height) + 'px';
    
    // Check collision with player
    if (!isInvincible && checkEnemyCollision()) {
        loseLife();
        resetPlayerPosition();
    }
}

// Check collision with enemy
function checkEnemyCollision() {
    return playerX + playerWidth > enemy.x &&
           playerX < enemy.x + enemy.width &&
           playerY + playerHeight > enemy.y &&
           playerY < enemy.y + enemy.height;
}

// Reset player position
function resetPlayerPosition() {
    playerX = 100;
    playerY = 400;
    playerVelocityY = 0;
    playerVelocityX = 0;
}

// Lose life
function loseLife() {
    lives--;
    livesElement.textContent = lives;
    
    // Make player invincible briefly
    isInvincible = true;
    chicken.style.opacity = '0.5';
    
    setTimeout(() => {
        isInvincible = false;
        chicken.style.opacity = '1';
    }, 2000);
    
    // Check game over
    if (lives <= 0) {
        gameOver();
    }
}

// Game over
function gameOver() {
    cancelAnimationFrame(animationFrame);
    alert(`Game Over! Final Score: ${score}`);
    location.reload();
}

// Check flag collision
function checkFlagCollision() {
    return playerX + playerWidth > flag.x &&
           playerX < flag.x + flag.width &&
           playerY + playerHeight > flag.y &&
           playerY < flag.y + flag.height;
}

// Level complete
function levelComplete() {
    cancelAnimationFrame(animationFrame);
    setTimeout(() => {
        alert(`🎉 Level Complete! \n\nFinal Score: ${score}\nLives Remaining: ${lives}`);
        location.reload();
    }, 100);
}

// Game loop
function gameLoop() {
    updatePlayer();
    updateEnemy();
    
    // Check if player reached the flag
    if (checkFlagCollision()) {
        levelComplete();
        return;
    }
    
    // Increase score based on distance traveled
    const newScore = Math.floor(playerX / 100);
    if (newScore > score) {
        score = newScore;
        scoreElement.textContent = score;
    }
    
    animationFrame = requestAnimationFrame(gameLoop);
}

// Quick save - press 'O' to save
function saveGameQuick() {
    const gameState = {
        playerX: playerX,
        playerY: playerY,
        playerVelocityX: playerVelocityX,
        playerVelocityY: playerVelocityY,
        score: score,
        lives: lives,
        cameraX: cameraX
    };
    
    localStorage.setItem('chickenGameQuickSave', JSON.stringify(gameState));
    console.log('Game saved! Press P to load.');
}

// Quick load - press 'P' to load
function loadGameQuick() {
    const savedData = localStorage.getItem('chickenGameQuickSave');
    
    if (!savedData) {
        console.log('No saved game found!');
        return false;
    }
    
    const gameState = JSON.parse(savedData);
    
    // Restore game state
    playerX = gameState.playerX;
    playerY = gameState.playerY;
    playerVelocityX = gameState.playerVelocityX;
    playerVelocityY = gameState.playerVelocityY;
    score = gameState.score;
    lives = gameState.lives;
    cameraX = gameState.cameraX;
    
    // Update UI
    scoreElement.textContent = score;
    livesElement.textContent = lives;
    
    console.log('Game loaded!');
    return true;
}
