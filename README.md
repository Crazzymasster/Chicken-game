# Platformer Game - Step-by-Step Tutorial

This guide will help you build a simple platformer game from scratch. Follow each step carefully and test your code as you go!

---

## 📋 Table of Contents
1. [Setup - Basic HTML Structure](#step-1-setup---basic-html-structure)
2. [Create the Game Container](#step-2-create-the-game-container)
3. [Add the Player Character](#step-3-add-the-player-character)
4. [Implement Gravity](#step-4-implement-gravity)
5. [Add Platforms](#step-5-add-platforms)
6. [Implement Jumping](#step-6-implement-jumping)
7. [Add Horizontal Movement](#step-7-add-horizontal-movement)
8. [Create a Scrolling Camera](#step-8-create-a-scrolling-camera)
9. [Add a Patrolling Enemy](#step-9-add-a-patrolling-enemy)
10. [Implement Collision Detection](#step-10-implement-collision-detection)
11. [Add Lives and Game Over](#step-11-add-lives-and-game-over)
12. [Polish and Final Touches](#step-12-polish-and-final-touches)

---

## Step 1: Setup - Basic HTML Structure

### What we're building:
Create the basic HTML page with a title and game container.

### Code to write in `index.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Platformer Game</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1 class="title">Platformer Game</h1>
    
    <div id="startPrompt" class="start-prompt">
        <div class="prompt-content">
            <h2>Ready to Play?</h2>
            <button id="playButton">PLAY</button>
        </div>
    </div>
    
    <div id="gameContainer" class="game-container hidden">
        <div class="game-hud">
            <div class="score">Score: <span id="score">0</span></div>
            <div class="lives">Lives: <span id="lives">3</span></div>
        </div>
        <div id="chicken" class="chicken"></div>
    </div>
    
    <script src="script.js"></script>
</body>
</html>
```

### Explanation:
- `startPrompt`: The screen shown before the game starts
- `gameContainer`: Where the game will take place
- `game-hud`: Shows score and lives
- `chicken`: Our player character

---

## Step 2: Create the Game Container

### What we're building:
Style the game container to look like a sky and ground.

### Code to write in `style.css`:
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: rgba(200, 200, 200, 0.3);
    overflow: hidden;
    height: 100vh;
}

.title {
    text-align: center;
    padding: 20px;
    color: #333;
    font-size: 48px;
}

.game-container {
    position: relative;
    width: 80vw;
    height: 600px;
    margin: 20px auto;
    border: 5px solid #333;
    background: linear-gradient(to bottom, #87CEEB 0%, #87CEEB 60%, #90EE90 60%, #90EE90 100%);
    overflow: hidden;
}

.game-container.hidden {
    display: none;
}

.start-prompt {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(200, 200, 200, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.prompt-content {
    background-color: white;
    padding: 40px 60px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

#playButton {
    padding: 15px 40px;
    font-size: 24px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}

.game-hud {
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    font-size: 24px;
    font-weight: bold;
    z-index: 100;
}

.score, .lives {
    background-color: rgba(255, 255, 255, 0.8);
    padding: 10px 20px;
    border-radius: 8px;
}
```

### Explanation:
- The gradient creates a sky (blue) and ground (green) effect
- The container has a fixed height of 600px for consistent physics

---

## Step 3: Add the Player Character

### What we're building:
Create variables for the player and display them on screen.

### Code to write in `script.js`:
```javascript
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

// Player variables
let playerX = 100;  // Horizontal position
let playerY = 0;    // Vertical position (0 = top of screen)
const playerWidth = 50;
const playerHeight = 50;

// Start button functionality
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
    // Game updates will go here
    animationFrame = requestAnimationFrame(gameLoop);
}
```

### Add to `style.css`:
```css
.chicken {
    position: absolute;
    width: 50px;
    height: 50px;
    background-color: #FFD700;
    border: 2px solid #FFA500;
    border-radius: 5px;
    z-index: 10;
}
```

### Test it:
Click the PLAY button. You should see a yellow square (your player) appear on screen!

---

## Step 4: Implement Gravity

### What we're building:
Make the player fall down due to gravity.

### Add these variables to `script.js` (after the player variables):
```javascript
// Player physics
let playerVelocityY = 0;  // Vertical speed
const gravity = 0.6;       // How fast gravity pulls
const maxFallSpeed = 15;   // Maximum falling speed
```

### Update the `gameLoop` function:
```javascript
function gameLoop() {
    updatePlayer();
    animationFrame = requestAnimationFrame(gameLoop);
}

// Add this new function
function updatePlayer() {
    // Apply gravity
    playerVelocityY += gravity;
    if (playerVelocityY > maxFallSpeed) {
        playerVelocityY = maxFallSpeed;
    }
    
    // Apply vertical movement
    playerY += playerVelocityY;
    
    // Update player visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Test it:
Click PLAY. Your player should fall down due to gravity!

---

## Step 5: Add Platforms

### What we're building:
Create platforms that the player can land on.

### Add to `script.js` (after player physics variables):
```javascript
// Platforms array - each platform has x, y, width, height
const platforms = [
    { x: 0, y: 500, width: 400, height: 20 },      // Starting ground
    { x: 500, y: 450, width: 200, height: 20 },    // Platform 1
    { x: 800, y: 380, width: 200, height: 20 },    // Platform 2
    { x: 1100, y: 450, width: 200, height: 20 }    // Platform 3
];
```

### Update `initializeGame` function to create platforms:
```javascript
function initializeGame() {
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
        platform.element = platformElement;  // Save reference
    });
    
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Add to `style.css`:
```css
.platform {
    position: absolute;
    background-color: #8B4513;
    border: 2px solid #654321;
    border-radius: 5px;
}
```

### Add platform collision to `updatePlayer`:
```javascript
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
        playerVelocityY = 0;
    }
    
    // Update player visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}

// Add these helper functions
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
```

### Test it:
The player should now land on the first brown platform!

---

## Step 6: Implement Jumping

### What we're building:
Allow the player to jump when pressing spacebar or W.

### Add to `script.js` (after player physics):
```javascript
const jumpPower = 15;
const keys = {};  // Track which keys are pressed
```

### Add keyboard input handlers:
```javascript
document.addEventListener('keydown', function(event) {
    keys[event.key.toLowerCase()] = true;
    
    // Jump with spacebar or W
    if ((event.key === ' ' || event.key.toLowerCase() === 'w') && isOnGround()) {
        playerVelocityY = -jumpPower;
    }
});

document.addEventListener('keyup', function(event) {
    keys[event.key.toLowerCase()] = false;
});
```

### Test it:
Press SPACEBAR or W to jump! You can only jump when on a platform.

---

## Step 7: Add Horizontal Movement

### What we're building:
Move left and right with A and D keys.

### Add to `script.js` (with other player physics):
```javascript
let playerVelocityX = 0;
const moveSpeed = 5;
```

### Update `updatePlayer` to handle horizontal movement:
```javascript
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
    
    // Check platform collision
    const platformBelow = getPlatformBelow();
    if (platformBelow) {
        playerY = platformBelow.y - playerHeight;
        playerVelocityY = 0;
    }
    
    // Update player visual position
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Test it:
Use A/D or arrow keys to move left and right!

---

## Step 8: Create a Scrolling Camera

### What we're building:
Make the camera follow the player so we can have a larger world.

### Add to `script.js` (with player variables):
```javascript
let cameraX = 0;
const WORLD_WIDTH = 3000;  // Total world size
```

### Add more platforms for a longer level:
```javascript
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
```

### Add camera update function:
```javascript
function updateCamera() {
    const containerWidth = gameContainer.clientWidth;
    
    // Keep player centered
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
}
```

### Update `updatePlayer` to include camera:
```javascript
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
    
    // Check platform collision
    const platformBelow = getPlatformBelow();
    if (platformBelow) {
        playerY = platformBelow.y - playerHeight;
        playerVelocityY = 0;
    }
    
    // Keep player in world bounds
    if (playerX < 0) playerX = 0;
    if (playerX > WORLD_WIDTH - playerWidth) playerX = WORLD_WIDTH - playerWidth;
    
    // Update camera
    updateCamera();
    
    // Update player visual position (relative to camera)
    chicken.style.left = (playerX - cameraX) + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Test it:
Move right with D - the camera should follow you!

---

## Step 9: Add a Patrolling Enemy

### What we're building:
Create an enemy that moves back and forth on a platform.

### Add to `script.js`:
```javascript
// Enemy
const enemy = {
    x: 800,              // Starting x position
    y: 330,              // Y position (above platform)
    width: 40,
    height: 40,
    speed: 2,            // Movement speed
    direction: 1,        // 1 = right, -1 = left
    patrolStart: 800,    // Left boundary
    patrolEnd: 1000,     // Right boundary
    element: null
};
```

### Add to `initializeGame`:
```javascript
function initializeGame() {
    playerX = 100;
    playerY = 400;
    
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
    
    // Create enemy
    const enemyElement = document.createElement('div');
    enemyElement.className = 'enemy';
    enemyElement.style.width = enemy.width + 'px';
    enemyElement.style.height = enemy.height + 'px';
    gameContainer.appendChild(enemyElement);
    enemy.element = enemyElement;
    
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Add enemy update function:
```javascript
function updateEnemy() {
    // Move enemy
    enemy.x += enemy.speed * enemy.direction;
    
    // Change direction at boundaries
    if (enemy.x >= enemy.patrolEnd) {
        enemy.direction = -1;
    } else if (enemy.x <= enemy.patrolStart) {
        enemy.direction = 1;
    }
    
    // Update position (relative to camera)
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    enemy.element.style.bottom = (600 - enemy.y - enemy.height) + 'px';
}
```

### Update `gameLoop`:
```javascript
function gameLoop() {
    updatePlayer();
    updateEnemy();
    animationFrame = requestAnimationFrame(gameLoop);
}
```

### Update `updateCamera` to move enemy with camera:
```javascript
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
    
    // Update enemy relative to camera
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
}
```

### Add to `style.css`:
```css
.enemy {
    position: absolute;
    background-color: #ff0000;
    border: 2px solid #cc0000;
    border-radius: 5px;
    z-index: 5;
}
```

### Test it:
You should see a red enemy moving back and forth on the third platform!

---

## Step 10: Implement Collision Detection

### What we're building:
Detect when the player hits the enemy.

### Add to `script.js`:
```javascript
let isInvincible = false;
```

### Add collision detection function:
```javascript
function checkEnemyCollision() {
    return playerX + playerWidth > enemy.x &&
           playerX < enemy.x + enemy.width &&
           playerY + playerHeight > enemy.y &&
           playerY < enemy.y + enemy.height;
}
```

### Update `updateEnemy`:
```javascript
function updateEnemy() {
    // Move enemy
    enemy.x += enemy.speed * enemy.direction;
    
    // Change direction at boundaries
    if (enemy.x >= enemy.patrolEnd) {
        enemy.direction = -1;
    } else if (enemy.x <= enemy.patrolStart) {
        enemy.direction = 1;
    }
    
    // Update position
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    enemy.element.style.bottom = (600 - enemy.y - enemy.height) + 'px';
    
    // Check collision with player
    if (!isInvincible && checkEnemyCollision()) {
        loseLife();
        resetPlayerPosition();
    }
}

function resetPlayerPosition() {
    playerX = 100;
    playerY = 400;
    playerVelocityY = 0;
    playerVelocityX = 0;
}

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

function gameOver() {
    cancelAnimationFrame(animationFrame);
    alert('Game Over! Final Score: ' + score);
    location.reload();
}
```

### Test it:
Touch the enemy - you should lose a life and respawn!

---

## Step 11: Add a Victory Flag

### What we're building:
Create a flag at the end of the level that triggers a victory screen when touched.

### Add to `script.js` (after enemy definition):
```javascript
// Flag at end of level
const flag = {
    x: 2850,
    y: 410,
    width: 30,
    height: 60,
    element: null
};
```

### Update `initializeGame` to create flag:
```javascript
function initializeGame() {
    playerX = 100;
    playerY = 400;
    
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
    
    // Create enemy
    const enemyElement = document.createElement('div');
    enemyElement.className = 'enemy';
    enemyElement.style.width = enemy.width + 'px';
    enemyElement.style.height = enemy.height + 'px';
    gameContainer.appendChild(enemyElement);
    enemy.element = enemyElement;
    
    // Create flag
    const flagElement = document.createElement('div');
    flagElement.className = 'flag';
    flagElement.style.width = flag.width + 'px';
    flagElement.style.height = flag.height + 'px';
    gameContainer.appendChild(flagElement);
    flag.element = flagElement;
    
    chicken.style.left = playerX + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Update `updateCamera` to move flag with camera:
```javascript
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
    
    enemy.element.style.left = (enemy.x - cameraX) + 'px';
    
    // Update flag relative to camera
    flag.element.style.left = (flag.x - cameraX) + 'px';
    flag.element.style.bottom = (600 - flag.y - flag.height) + 'px';
}
```

### Add flag collision and victory:
```javascript
function checkFlagCollision() {
    return playerX + playerWidth > flag.x &&
           playerX < flag.x + flag.width &&
           playerY + playerHeight > flag.y &&
           playerY < flag.y + flag.height;
}

function levelComplete() {
    cancelAnimationFrame(animationFrame);
    setTimeout(() => {
        alert('🎉 Level Complete! \\n\\nFinal Score: ' + score + '\\nLives Remaining: ' + lives);
        location.reload();
    }, 100);
}
```

### Update `gameLoop` to check for victory:
```javascript
function gameLoop() {
    updatePlayer();
    updateEnemy();
    
    // Check if player reached the flag
    if (checkFlagCollision()) {
        levelComplete();
        return;
    }
    
    // Increase score based on distance
    const newScore = Math.floor(playerX / 100);
    if (newScore > score) {
        score = newScore;
        scoreElement.textContent = score;
    }
    
    animationFrame = requestAnimationFrame(gameLoop);
}
```

### Add to `style.css`:
```css
.flag {
    position: absolute;
    background: linear-gradient(to bottom, #4CAF50 0%, #4CAF50 50%, white 50%, white 100%);
    border: 2px solid #333;
    border-radius: 3px;
    z-index: 5;
}

.flag::before {
    content: '🏁';
    position: absolute;
    font-size: 24px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
}
```

### Test it:
Reach the end of the level and touch the green and white flag - you should see a victory message!

---

## Step 12: Add Score System and Lives

### What we're building:
Track lives and score based on distance traveled.

This is already mostly implemented! Let's make sure the score system is working.

### The score system in `gameLoop` should look like:
```javascript
function gameLoop() {
    updatePlayer();
    updateEnemy();
    
    // Increase score based on distance
    const newScore = Math.floor(playerX / 100);
    if (newScore > score) {
        score = newScore;
        scoreElement.textContent = score;
    }
    
    animationFrame = requestAnimationFrame(gameLoop);
}
```

### Add fall death to `updatePlayer`:
```javascript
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
    
    // Check platform collision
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
    
    // Update camera
    updateCamera();
    
    // Update player visual position
    chicken.style.left = (playerX - cameraX) + 'px';
    chicken.style.bottom = (600 - playerY - playerHeight) + 'px';
}
```

### Test it:
Fall off a platform - you should lose a life!

---

## Step 13: Polish and Final Touches

### Optional enhancements you can try:

1. **Add more enemies:** Copy the enemy object and change patrol zones
2. **Add collectibles:** Create coins or items to collect
3. **Add sound effects:** Use the Web Audio API
4. **Better graphics:** Use images instead of colored rectangles
5. **Power-ups:** Double jump, speed boost, invincibility
6. **Multiple levels:** Create different platform layouts
7. **Mobile controls:** Add on-screen buttons for touch devices

---

## 🎮 Controls

- **A / Left Arrow**: Move left
- **D / Right Arrow**: Move right
- **W / Spacebar**: Jump
- **Goal**: Travel as far as possible without losing all lives!

---

## 🐛 Common Issues & Solutions

### Player falls through platforms
- Make sure the platform collision detection runs BEFORE updating position
- Check that platform Y coordinates match their visual position

### Camera doesn't follow player
- Ensure `updateCamera()` is called in `updatePlayer()`
- Check that you're updating positions relative to `cameraX`

### Enemy doesn't move
- Make sure `updateEnemy()` is called in `gameLoop()`
- Check that the enemy patrol boundaries are reasonable

### Can't jump
- Verify `isOnGround()` returns true when on a platform
- Make sure keyboard event listeners are added

---

## 🎯 Learning Concepts

This project teaches:
- **Game loops** with `requestAnimationFrame`
- **Physics simulation** (gravity, velocity)
- **Collision detection** (bounding box method)
- **Camera systems** (scrolling viewport)
- **State management** (player position, lives, score)
- **Event handling** (keyboard input)
- **DOM manipulation** (creating and positioning elements)

---

## 📚 Next Steps

Once you've completed the basic game, try these challenges:

1. **Easy**: Add more platforms and make the level longer
2. **Medium**: Create multiple enemies with different speeds
3. **Hard**: Implement double-jump mechanic
4. **Expert**: Create a level editor where you can place platforms

Happy coding! 🚀
