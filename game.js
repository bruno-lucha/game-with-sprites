// Game Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size to window size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Player/Sprite Class
class Sprite {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocityX = 0;
        this.velocityY = 0;
        this.speed = 5;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update() {
        // Update position based on velocity
        this.x += this.velocityX;
        this.y += this.velocityY;

        // Boundary checking
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > canvas.width) this.x = canvas.width - this.width;
        if (this.y < 0) this.y = 0;
        if (this.y + this.height > canvas.height) this.y = canvas.height - this.height;
    }

    moveLeft() {
        this.velocityX = -this.speed;
    }

    moveRight() {
        this.velocityX = this.speed;
    }

    moveUp() {
        this.velocityY = -this.speed;
    }

    moveDown() {
        this.velocityY = this.speed;
    }

    stop() {
        this.velocityX = 0;
        this.velocityY = 0;
    }
}

// Create player sprite
const player = new Sprite(canvas.width / 2, canvas.height / 2, 40, 40, '#00FF00');

// Create enemy sprites
const enemies = [];
for (let i = 0; i < 3; i++) {
    const enemy = new Sprite(
        Math.random() * (canvas.width - 30),
        Math.random() * (canvas.height - 30),
        30,
        30,
        '#FF0000'
    );
    enemies.push(enemy);
}

// Keyboard input handling
const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Input processing
function handleInput() {
    player.stop();
    
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.moveLeft();
    }
    if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.moveRight();
    }
    if (keys['ArrowUp'] || keys['w'] || keys['W']) {
        player.moveUp();
    }
    if (keys['ArrowDown'] || keys['s'] || keys['S']) {
        player.moveDown();
    }
}

// Enemy AI movement
function updateEnemies() {
    enemies.forEach(enemy => {
        // Simple random movement
        if (Math.random() > 0.95) {
            const directions = [
                { x: -2, y: 0 },   // left
                { x: 2, y: 0 },    // right
                { x: 0, y: -2 },   // up
                { x: 0, y: 2 },    // down
                { x: 0, y: 0 }     // stop
            ];
            const dir = directions[Math.floor(Math.random() * directions.length)];
            enemy.velocityX = dir.x;
            enemy.velocityY = dir.y;
        }
        enemy.update();
    });
}

// Collision detection
function checkCollisions() {
    enemies.forEach((enemy, index) => {
        if (player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y) {
            // Collision detected - remove enemy
            enemies.splice(index, 1);
            // Add new enemy
            const newEnemy = new Sprite(
                Math.random() * (canvas.width - 30),
                Math.random() * (canvas.height - 30),
                30,
                30,
                '#FF0000'
            );
            enemies.push(newEnemy);
        }
    });
}

// Draw background
function drawBackground() {
    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }
}

// Draw HUD
function drawHUD() {
    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 20px Arial';
    ctx.fillText('Enemies caught: ' + (3 - enemies.length), 10, 30);
    ctx.fillText('Controls: Arrow Keys or WASD', 10, 60);
}

// Main game loop
function gameLoop() {
    handleInput();
    player.update();
    updateEnemies();
    checkCollisions();
    
    drawBackground();
    player.draw();
    enemies.forEach(enemy => enemy.draw());
    drawHUD();
    
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();