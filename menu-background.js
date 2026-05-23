// ========== MENU BACKGROUND DYNAMIC GENERATION ==========

let menuBackgroundAnimationFrame;
let backgroundChicken = {
    x: 50,
    y: 300,
    velocityX: 0,
    velocityY: 0,
    width: 40,
    height: 40,
    gravity: 0.5,
    jumpPower: 12,
    isJumping: false,
    direction: 1,
    moveSpeed: 2.5
};

let menuBackgroundPlatforms = [];
let menuBackgroundEnemies = [];
let menuCanvasWidth = 0;

function generateMenuBackground(canvasWidth) {
    let validLevelGenerated = false;
    let attempts = 0;
    const maxAttempts = 10;
    
    while (!validLevelGenerated && attempts < maxAttempts) {
        menuBackgroundPlatforms = [];
        menuBackgroundEnemies = [];
        menuCanvasWidth = canvasWidth;
        
        // Physics-based jump calculation
        const jumpPower = backgroundChicken.jumpPower;
        const gravity = backgroundChicken.gravity;
        const moveSpeed = backgroundChicken.moveSpeed;
        
        // Time in air for full jump: 2*v/g
        const jumpDuration = (2 * jumpPower) / gravity;
        
        // Horizontal distance during jump
        const maxJumpDistance = moveSpeed * jumpDuration;
        
        let currentX = 0;
        let currentY = 380; // Starting height
        const platformCount = 12 + Math.floor(Math.random() * 4); // 12-15 platforms
        
        // Calculate spacing to fit platforms across screen
        const availableWidth = canvasWidth - 150; // Leave buffer at end
        const spacingBetweenPlatforms = availableWidth / platformCount;
        
        // Constants for realistic platform placement
        const minPlatformWidth = 100;
        const maxPlatformWidth = 150;
        const minHorizontalGap = Math.max(100, spacingBetweenPlatforms - 80);
        const maxHorizontalGap = spacingBetweenPlatforms + 40;
        const maxVerticalChange = 70;
        const minYPosition = 200;
        const maxYPosition = 420;
        
        // Generate fixed number of platforms
        for (let i = 0; i < platformCount; i++) {
            const horizontalGap = minHorizontalGap + Math.random() * (maxHorizontalGap - minHorizontalGap);
            const platformWidth = minPlatformWidth + Math.random() * (maxPlatformWidth - minPlatformWidth);
            
            currentX += horizontalGap;
            
            // First platform must catch the starting chicken (y: 300 + height: 40 = 340)
            if (i === 0) {
                currentX = 20; // Position first platform under starting position
                currentY = 340; // Ensure chicken lands on it
            } else {
                // Height change - random but reachable
                let heightChange = (Math.random() - 0.5) * maxVerticalChange;
                if (Math.random() < 0.3) {
                    heightChange = (Math.random() - 0.5) * (maxVerticalChange * 1.5);
                }
                
                currentY = Math.max(minYPosition, Math.min(maxYPosition, currentY + heightChange));
            }
            
            const platform = {
                x: currentX,
                y: currentY,
                width: platformWidth,
                height: 20
            };
            
            menuBackgroundPlatforms.push(platform);
            
            // Randomly spawn enemy (15% chance, avoid first 3 and last 2)
            if (i > 2 && i < platformCount - 2 && Math.random() < 0.15) {
                const enemy = {
                    x: platform.x + platform.width / 2 - 17.5,
                    y: platform.y - 50,
                    width: 35,
                    height: 35,
                    speed: 1.5 + Math.random() * 0.5,
                    direction: Math.random() < 0.5 ? 1 : -1,
                    patrolStart: Math.max(0, platform.x - 60),
                    patrolEnd: platform.x + platform.width + 60
                };
                menuBackgroundEnemies.push(enemy);
            }
        }
        
        // Validate that chicken can reach the end
        if (canChickenReachEnd(canvasWidth)) {
            validLevelGenerated = true;
        }
        
        attempts++;
    }
    
    // If max attempts reached, use last generation anyway
    console.log(`Level generated after ${attempts} attempt(s)`);
}

// Simulate chicken's path to check if it can reach the end
function canChickenReachEnd(canvasWidth) {
    // Make sure we have platforms
    if (menuBackgroundPlatforms.length === 0) {
        return false;
    }
    
    const testChicken = {
        x: 50,
        y: 300,
        velocityY: 0,
        width: 40,
        height: 40,
        gravity: backgroundChicken.gravity,
        jumpPower: backgroundChicken.jumpPower,
        moveSpeed: backgroundChicken.moveSpeed,
        direction: 1
    };
    
    // Simulate for a reasonable amount of time
    const maxSimulationSteps = 3000;
    let lastSignificantProgress = 0;
    
    for (let step = 0; step < maxSimulationSteps; step++) {
        // Update position
        testChicken.x += testChicken.direction * testChicken.moveSpeed;
        testChicken.velocityY += testChicken.gravity;
        testChicken.y += testChicken.velocityY;
        
        // Check if reached end
        if (testChicken.x > canvasWidth - 100) {
            return true;
        }
        
        // Track progress - if chicken hasn't moved right in 500+ steps, level is stuck
        if (testChicken.x > lastSignificantProgress) {
            lastSignificantProgress = testChicken.x;
        } else if (step - Math.floor(lastSignificantProgress / testChicken.moveSpeed) > 500) {
            return false; // Stuck in one area
        }
        
        // Platform collision and jumping
        let onPlatform = false;
        for (let platform of menuBackgroundPlatforms) {
            if (testChicken.x + testChicken.width > platform.x &&
                testChicken.x < platform.x + platform.width &&
                testChicken.y + testChicken.height >= platform.y &&
                testChicken.y + testChicken.height <= platform.y + 15 &&
                testChicken.velocityY >= 0) {
                
                testChicken.y = platform.y - testChicken.height;
                testChicken.velocityY = 0;
                onPlatform = true;
                
                // Find next platform
                let nextPlatform = null;
                for (let p of menuBackgroundPlatforms) {
                    const platformDistance = p.x - (testChicken.x + testChicken.width);
                    const platformHeightDiff = Math.abs(p.y - platform.y);
                    
                    if (p.x > platform.x && 
                        platformDistance > 0 && 
                        platformDistance < 220 && 
                        platformHeightDiff < 140) {
                        
                        if (nextPlatform === null) {
                            nextPlatform = p;
                        } else if (p.x < nextPlatform.x) {
                            nextPlatform = p;
                        }
                    }
                }
                
                // Jump decision
                if (nextPlatform !== null && testChicken.x + testChicken.width > platform.x + platform.width - 60) {
                    testChicken.velocityY = -testChicken.jumpPower;
                } else if (nextPlatform === null && testChicken.x + testChicken.width > platform.x + platform.width - 30) {
                    // No platform ahead but near edge - try jumping anyway
                    testChicken.velocityY = -testChicken.jumpPower;
                }
                
                break;
            }
        }
        
        // Fall off bottom - reset position
        if (testChicken.y > 600) {
            testChicken.y = 300;
            testChicken.velocityY = 0;
            testChicken.x = 50;
        }
    }
    
    return false; // Couldn't reach end in time
}

function initMenuBackground() {
    const canvas = document.getElementById('menuBackground');
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Generate platforms for the current canvas width
    generateMenuBackground(canvas.width);
    
    // Reset chicken position
    backgroundChicken.x = 50;
    backgroundChicken.y = 300;
    backgroundChicken.velocityX = 0;
    backgroundChicken.velocityY = 0;
    backgroundChicken.direction = 1;
    
    animateMenuBackground();
}

function animateMenuBackground() {
    const canvas = document.getElementById('menuBackground');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const chicken = backgroundChicken;
    const jumpPower = backgroundChicken.jumpPower;
    const gravity = backgroundChicken.gravity;
    
    // Clear canvas with light blue tint
    ctx.fillStyle = 'rgba(200, 230, 255, 0.3)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update chicken horizontal movement
    chicken.x += chicken.direction * chicken.moveSpeed;
    
    // Apply gravity
    chicken.velocityY += chicken.gravity;
    chicken.y += chicken.velocityY;
    
    // Platform collision and jump logic
    let onPlatform = false;
    for (let platform of menuBackgroundPlatforms) {
        if (chicken.x + chicken.width > platform.x &&
            chicken.x < platform.x + platform.width &&
            chicken.y + chicken.height >= platform.y &&
            chicken.y + chicken.height <= platform.y + 15 &&
            chicken.velocityY >= 0) {
            
            chicken.y = platform.y - chicken.height;
            chicken.velocityY = 0;
            onPlatform = true;
            
            // Smart jump logic - look for next platform considering enemies
            let nextPlatform = null;
            let pathBlocked = false;
            
            // Find the closest reachable platform ahead
            for (let p of menuBackgroundPlatforms) {
                // Platform must be ahead and within jump reach
                const platformDistance = p.x - (chicken.x + chicken.width);
                const platformHeightDiff = Math.abs(p.y - platform.y);
                
                // Check if platform is reachable:
                // - Distance should be within reasonable jump range (80-200 pixels)
                // - Height difference should be achievable
                if (p.x > platform.x && 
                    platformDistance > 0 && 
                    platformDistance < 220 && 
                    platformHeightDiff < 140) {
                    
                    // Check if any enemy is blocking this platform
                    let enemyBlocking = false;
                    for (let enemy of menuBackgroundEnemies) {
                        if (enemy.x < p.x + p.width && 
                            enemy.x + enemy.width > p.x &&
                            enemy.y < p.y &&
                            enemy.y + enemy.height > p.y - 60) {
                            enemyBlocking = true;
                            break;
                        }
                    }
                    
                    // Prefer unblocked platforms, but use blocked ones if necessary
                    if (nextPlatform === null) {
                        nextPlatform = { platform: p, blocked: enemyBlocking };
                    } else if (!enemyBlocking && nextPlatform.blocked) {
                        nextPlatform = { platform: p, blocked: false };
                    } else if (!enemyBlocking && !nextPlatform.blocked && p.x < nextPlatform.platform.x) {
                        nextPlatform = { platform: p, blocked: false };
                    }
                }
            }
            
            // Jump logic
            if (nextPlatform !== null) {
                const nextPlat = nextPlatform.platform;
                // Jump when approaching the edge
                if (chicken.x + chicken.width > platform.x + platform.width - 60) {
                    // If path is blocked by enemy, wait a moment before jumping
                    if (!nextPlatform.blocked || Math.random() < 0.05) {
                        chicken.velocityY = -jumpPower;
                    }
                }
            } else if (chicken.x > platform.x + 30 && chicken.x < platform.x + platform.width - 30) {
                // Occasional jump in middle of platform as backup
                if (Math.random() < 0.01) {
                    chicken.velocityY = -jumpPower;
                }
            }
            break;
        }
    }
    
    // Wrap around screen - when reaching the end, go back to start
    if (chicken.x > canvas.width) {
        chicken.x = -chicken.width;
        chicken.direction = 1;
        chicken.velocityY = 0;
    } else if (chicken.x < -chicken.width) {
        chicken.x = canvas.width;
        chicken.direction = -1;
        chicken.velocityY = 0;
    }
    
    // Update enemies
    for (let enemy of menuBackgroundEnemies) {
        enemy.x += enemy.speed * enemy.direction;
        
        if (enemy.x >= enemy.patrolEnd) {
            enemy.direction = -1;
        } else if (enemy.x <= enemy.patrolStart) {
            enemy.direction = 1;
        }
        
        // Enemy collision - reset chicken
        if (chicken.x + chicken.width > enemy.x &&
            chicken.x < enemy.x + enemy.width &&
            chicken.y + chicken.height > enemy.y &&
            chicken.y < enemy.y + enemy.height) {
            // Reset to start
            chicken.x = 50;
            chicken.y = 300;
            chicken.velocityY = 0;
            chicken.direction = 1;
        }
    }
    
    // Draw platforms
    ctx.fillStyle = '#8B4513';
    ctx.strokeStyle = '#654321';
    ctx.lineWidth = 2;
    for (let platform of menuBackgroundPlatforms) {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
    }
    
    // Draw enemies
    ctx.fillStyle = '#333';
    ctx.strokeStyle = '#000';
    for (let enemy of menuBackgroundEnemies) {
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);
        
        // Enemy eyes
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(enemy.x + 8, enemy.y + 8, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(enemy.x + enemy.width - 8, enemy.y + 8, 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#333';
    }
    
    // Draw chicken
    ctx.fillStyle = '#FFD700';
    ctx.strokeStyle = '#FF9800';
    ctx.lineWidth = 2;
    ctx.fillRect(chicken.x, chicken.y, chicken.width, chicken.height);
    ctx.strokeRect(chicken.x, chicken.y, chicken.width, chicken.height);
    
    // Chicken eye
    ctx.fillStyle = '#000';
    const eyeX = chicken.direction > 0 ? chicken.x + chicken.width - 8 : chicken.x + 8;
    ctx.beginPath();
    ctx.arc(eyeX, chicken.y + 10, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Chicken comb/wattle
    ctx.fillStyle = '#FF4444';
    ctx.beginPath();
    ctx.moveTo(chicken.x + chicken.width / 2, chicken.y);
    ctx.lineTo(chicken.x + chicken.width / 2 + 5, chicken.y - 8);
    ctx.lineTo(chicken.x + chicken.width / 2 - 5, chicken.y);
    ctx.fill();
    
    menuBackgroundAnimationFrame = requestAnimationFrame(animateMenuBackground);
}

function stopMenuBackground() {
    if (menuBackgroundAnimationFrame) {
        cancelAnimationFrame(menuBackgroundAnimationFrame);
    }
}
