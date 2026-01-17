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
let balls = [];
let spawnInterval;
let animationFrame;
let isInvincible = false;

// Play button click event
playButton.addEventListener('click', function() {
    // Hide the start prompt
    startPrompt.style.display = 'none';
    
    // Show the game container
    gameContainer.classList.remove('hidden');
    
    // Initialize chicken position will be called below
});

// Chicken movement (WASD controls)
let chickenX, chickenY;
const moveSpeed = 5;
const chickenSize = 50;
const ballSize = 30;

// Ball spawning and physics
function spawnBall() {
    const containerWidth = gameContainer.clientWidth;
    const containerHeight = gameContainer.clientHeight;
    
    // Random position
    const x = Math.random() * (containerWidth - ballSize);
    const y = Math.random() * (containerHeight - ballSize);
    
    // Random velocity - base speed increases after 5 points
    const baseSpeed = score >= 5 ? 2 + (score - 5) * 0.3 : 2;
    const angle = Math.random() * Math.PI * 2;
    const vx = Math.cos(angle) * baseSpeed;
    const vy = Math.sin(angle) * baseSpeed;
    
    // Create ball element
    const ballElement = document.createElement('div');
    ballElement.className = 'ball';
    ballElement.style.left = x + 'px';
    ballElement.style.top = y + 'px';
    gameContainer.appendChild(ballElement);
    
    // Add to balls array
    balls.push({
        element: ballElement,
        x: x,
        y: y,
        vx: vx,
        vy: vy
    });
    
    // Increment score
    score++;
    scoreElement.textContent = score;
}

function updateBalls() {
    const containerWidth = gameContainer.clientWidth;
    const containerHeight = gameContainer.clientHeight;
    
    balls.forEach(ball => {
        // Update position
        ball.x += ball.vx;
        ball.y += ball.vy;
        
        // Bounce off walls
        if (ball.x <= 0 || ball.x >= containerWidth - ballSize) {
            ball.vx *= -1;
            ball.x = Math.max(0, Math.min(ball.x, containerWidth - ballSize));
        }
        if (ball.y <= 0 || ball.y >= containerHeight - ballSize) {
            ball.vy *= -1;
            ball.y = Math.max(0, Math.min(ball.y, containerHeight - ballSize));
        }
        
        // Update element position
        ball.element.style.left = ball.x + 'px';
        ball.element.style.top = ball.y + 'px';
        
        // Check collision with chicken
        if (!isInvincible && checkCollision(ball)) {
            loseLife();
        }
    });
}

function checkCollision(ball) {
    // Simple bounding box collision
    const chickenLeft = chickenX;
    const chickenRight = chickenX + chickenSize;
    const chickenTop = chickenY;
    const chickenBottom = chickenY + chickenSize;
    
    const ballLeft = ball.x;
    const ballRight = ball.x + ballSize;
    const ballTop = ball.y;
    const ballBottom = ball.y + ballSize;
    
    return !(chickenRight < ballLeft || 
             chickenLeft > ballRight || 
             chickenBottom < ballTop || 
             chickenTop > ballBottom);
}

function loseLife() {
    lives--;
    livesElement.textContent = lives;
    
    // Make chicken invincible briefly
    isInvincible = true;
    chicken.style.opacity = '0.5';
    
    setTimeout(() => {
        isInvincible = false;
        chicken.style.opacity = '1';
    }, 1000);
    
    // Check game over
    if (lives <= 0) {
        gameOver();
    }
}

function gameOver() {
    // Stop spawning balls
    clearInterval(spawnInterval);
    cancelAnimationFrame(animationFrame);
    
    // Show game over message
    alert(`Game Over! Final Score: ${score}`);
    
    // Reload page to restart
    location.reload();
}

function gameLoop() {
    updateBalls();
    animationFrame = requestAnimationFrame(gameLoop);
}

// Initialize chicken position in center
function initializeChickenPosition() {
    // Use clientWidth/clientHeight to get inner dimensions (excluding border)
    const containerWidth = gameContainer.clientWidth;
    const containerHeight = gameContainer.clientHeight;
    chickenX = (containerWidth - chickenSize) / 2;
    chickenY = (containerHeight - chickenSize) / 2;
    chicken.style.left = chickenX + 'px';
    chicken.style.top = chickenY + 'px';
}

// Call initialization when game starts
playButton.addEventListener('click', function() {
    initializeChickenPosition();
    
    // Start spawning balls every 3 seconds
    spawnInterval = setInterval(spawnBall, 3000);
    
    // Start game loop
    gameLoop();
});

document.addEventListener('keydown', function(event) {
    const key = event.key.toLowerCase();
    
    // Get current container boundaries (use clientWidth/clientHeight to exclude border)
    const maxX = gameContainer.clientWidth - chickenSize;
    const maxY = gameContainer.clientHeight - chickenSize;
    
    switch(key) {
        case 'w': // Move up
            chickenY = Math.max(0, chickenY - moveSpeed);
            break;
        case 's': // Move down
            chickenY = Math.min(maxY, chickenY + moveSpeed);
            break;
        case 'a': // Move left
            chickenX = Math.max(0, chickenX - moveSpeed);
            break;
        case 'd': // Move right
            chickenX = Math.min(maxX, chickenX + moveSpeed);
            break;
    }
    
    // Update chicken position
    chicken.style.left = chickenX + 'px';
    chicken.style.top = chickenY + 'px';
});

// Recalculate boundaries on window resize
window.addEventListener('resize', function() {
    if (!gameContainer.classList.contains('hidden')) {
        // Keep chicken within new boundaries (use clientWidth/clientHeight to exclude border)
        const maxX = gameContainer.clientWidth - chickenSize;
        const maxY = gameContainer.clientHeight - chickenSize;
        chickenX = Math.min(chickenX, maxX);
        chickenY = Math.min(chickenY, maxY);
        chicken.style.left = chickenX + 'px';
        chicken.style.top = chickenY + 'px';
    }
});
