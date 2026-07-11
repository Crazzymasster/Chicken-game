// ============================================
// SIMPLIFIED SAVE/LOAD SYSTEM FOR CHICKEN GAME
// ============================================
// 
// KEYBOARD CONTROLS:
// Press 'O' to SAVE your game
// Press 'P' to LOAD your saved game
//
// ADD THIS CODE TO YOUR script.js FILE
//

// ============================================
// SECTION 1: REPLACE YOUR KEYBOARD EVENT LISTENERS
// Location: Around line 113-127 (where you have keydown/keyup events)
// Replace from: "document.addEventListener('keydown', function(event) {"
//           to: the closing "});" of the keyup listener
// ============================================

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


// ============================================
// SECTION 2: ADD THESE TWO FUNCTIONS AT THE END OF YOUR script.js FILE
// Location: After the "gameLoop()" function, at the very end of the file
// ============================================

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
