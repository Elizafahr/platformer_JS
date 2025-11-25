
class PlatformerGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.livesElement = document.getElementById('lives');
        this.levelElement = document.getElementById('level');
        this.startScreen = document.getElementById('startScreen');
        this.gameOverScreen = document.getElementById('gameOverScreen');
        this.levelCompleteScreen = document.getElementById('levelCompleteScreen');
        this.finalScoreElement = document.querySelector('#finalScore');
        this.levelScoreElement = document.querySelector('#levelScore');

        this.setupGame();
        this.setupControls();
        this.generateLevel(1);
    }

    setupGame() {
        this.score = 0;
        this.lives = 5; // Увеличил количество жизней
        this.level = 1;
        this.maxLevel = 5; // Добавил 5 уровней
        this.gameRunning = false;

        this.player = {
            x: 50,
            y: 300,
            width: 30,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            speed: 5,
            jumpPower: 12,
            isJumping: false,
            color: '#FF69B4'
        };

        this.platforms = [];
        this.coins = [];
        this.enemies = [];
        this.flag = null;

        this.gravity = 0.5;
        this.friction = 0.8;
    }

    generateLevel(level) {
        this.platforms = [];
        this.coins = [];
        this.enemies = [];

        // Базовые платформы для всех уровней
        this.platforms.push({ x: 0, y: 450, width: 200, height: 20, color: '#8B4513' });

        // Генерация уровня в зависимости от номера
        switch (level) {
            case 1:
                // Уровень 1 - простой
                this.platforms.push(
                    { x: 250, y: 400, width: 150, height: 20, color: '#8B4513' },
                    { x: 450, y: 350, width: 150, height: 20, color: '#8B4513' },
                    { x: 650, y: 300, width: 150, height: 20, color: '#8B4513' },
                    { x: 500, y: 250, width: 100, height: 20, color: '#8B4513' },
                    { x: 300, y: 200, width: 100, height: 20, color: '#8B4513' },
                    { x: 100, y: 150, width: 150, height: 20, color: '#8B4513' }
                );

                this.coins = [
                    { x: 100, y: 120, width: 15, height: 15, collected: false },
                    { x: 350, y: 370, width: 15, height: 15, collected: false },
                    { x: 550, y: 320, width: 15, height: 15, collected: false },
                    { x: 700, y: 270, width: 15, height: 15, collected: false },
                    { x: 350, y: 170, width: 15, height: 15, collected: false }
                ];

                this.enemies = [
                    { x: 300, y: 380, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' },
                    { x: 600, y: 200, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' }
                ];

                this.flag = { x: 150, y: 120, width: 20, height: 40, color: '#32CD32' };
                break;

            case 2:
                // Уровень 2 - больше врагов и сложнее платформы
                this.platforms.push(
                    { x: 200, y: 400, width: 100, height: 20, color: '#8B4513' },
                    { x: 350, y: 380, width: 100, height: 20, color: '#8B4513' },
                    { x: 500, y: 350, width: 100, height: 20, color: '#8B4513' },
                    { x: 650, y: 320, width: 100, height: 20, color: '#8B4513' },
                    { x: 550, y: 280, width: 100, height: 20, color: '#8B4513' },
                    { x: 400, y: 250, width: 100, height: 20, color: '#8B4513' },
                    { x: 250, y: 220, width: 100, height: 20, color: '#8B4513' },
                    { x: 100, y: 190, width: 100, height: 20, color: '#8B4513' },
                    { x: 300, y: 150, width: 200, height: 20, color: '#8B4513' }
                );

                this.coins = [
                    { x: 250, y: 170, width: 15, height: 15, collected: false },
                    { x: 350, y: 170, width: 15, height: 15, collected: false },
                    { x: 450, y: 170, width: 15, height: 15, collected: false },
                    { x: 550, y: 170, width: 15, height: 15, collected: false },
                    { x: 650, y: 170, width: 15, height: 15, collected: false }
                ];

                this.enemies = [
                    { x: 250, y: 380, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' },
                    { x: 400, y: 350, width: 25, height: 25, speed: 2, direction: -1, color: '#FF0000' },
                    { x: 550, y: 320, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 300, y: 130, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' }
                ];

                this.flag = { x: 400, y: 120, width: 20, height: 40, color: '#32CD32' };
                break;

            case 3:
                // Уровень 3 - движущиеся платформы
                this.platforms.push(
                    { x: 200, y: 400, width: 100, height: 20, color: '#8B4513', moving: true, moveRange: 100, moveSpeed: 1, direction: 1 },
                    { x: 400, y: 350, width: 100, height: 20, color: '#8B4513', moving: true, moveRange: 150, moveSpeed: 1.5, direction: -1 },
                    { x: 600, y: 300, width: 100, height: 20, color: '#8B4513' },
                    { x: 450, y: 250, width: 100, height: 20, color: '#8B4513', moving: true, moveRange: 100, moveSpeed: 1, direction: 1 },
                    { x: 250, y: 200, width: 100, height: 20, color: '#8B4513' },
                    { x: 100, y: 150, width: 150, height: 20, color: '#8B4513' }
                );

                this.coins = [
                    { x: 250, y: 370, width: 15, height: 15, collected: false },
                    { x: 450, y: 320, width: 15, height: 15, collected: false },
                    { x: 650, y: 270, width: 15, height: 15, collected: false },
                    { x: 500, y: 220, width: 15, height: 15, collected: false },
                    { x: 300, y: 170, width: 15, height: 15, collected: false }
                ];

                this.enemies = [
                    { x: 350, y: 330, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' },
                    { x: 550, y: 230, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' },
                    { x: 150, y: 130, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' }
                ];

                this.flag = { x: 150, y: 120, width: 20, height: 40, color: '#32CD32' };
                break;

            case 4:
                // Уровень 4 - узкие платформы и больше врагов
                this.platforms.push(
                    { x: 150, y: 400, width: 80, height: 20, color: '#8B4513' },
                    { x: 300, y: 380, width: 80, height: 20, color: '#8B4513' },
                    { x: 450, y: 360, width: 80, height: 20, color: '#8B4513' },
                    { x: 600, y: 340, width: 80, height: 20, color: '#8B4513' },
                    { x: 500, y: 300, width: 80, height: 20, color: '#8B4513' },
                    { x: 350, y: 280, width: 80, height: 20, color: '#8B4513' },
                    { x: 200, y: 260, width: 80, height: 20, color: '#8B4513' },
                    { x: 100, y: 220, width: 80, height: 20, color: '#8B4513' },
                    { x: 250, y: 180, width: 80, height: 20, color: '#8B4513' },
                    { x: 400, y: 160, width: 80, height: 20, color: '#8B4513' },
                    { x: 550, y: 140, width: 80, height: 20, color: '#8B4513' }
                );

                this.coins = [
                    { x: 190, y: 370, width: 15, height: 15, collected: false },
                    { x: 340, y: 350, width: 15, height: 15, collected: false },
                    { x: 490, y: 330, width: 15, height: 15, collected: false },
                    { x: 640, y: 310, width: 15, height: 15, collected: false },
                    { x: 540, y: 270, width: 15, height: 15, collected: false },
                    { x: 390, y: 250, width: 15, height: 15, collected: false },
                    { x: 240, y: 230, width: 15, height: 15, collected: false },
                    { x: 140, y: 190, width: 15, height: 15, collected: false },
                    { x: 290, y: 150, width: 15, height: 15, collected: false },
                    { x: 440, y: 130, width: 15, height: 15, collected: false }
                ];

                this.enemies = [
                    { x: 200, y: 380, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' },
                    { x: 350, y: 360, width: 25, height: 25, speed: 2, direction: -1, color: '#FF0000' },
                    { x: 500, y: 340, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 400, y: 280, width: 25, height: 25, speed: 2, direction: -1, color: '#FF0000' },
                    { x: 250, y: 260, width: 25, height: 25, speed: 2, direction: 1, color: '#FF0000' },
                    { x: 150, y: 220, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' }
                ];

                this.flag = { x: 590, y: 110, width: 20, height: 40, color: '#32CD32' };
                break;

            case 5:
                // Уровень 5 - финальный, очень сложный
                this.platforms.push(
                    { x: 100, y: 400, width: 70, height: 20, color: '#8B4513' },
                    { x: 250, y: 380, width: 70, height: 20, color: '#8B4513' },
                    { x: 400, y: 360, width: 70, height: 20, color: '#8B4513' },
                    { x: 550, y: 340, width: 70, height: 20, color: '#8B4513' },
                    { x: 700, y: 320, width: 70, height: 20, color: '#8B4513' },
                    { x: 600, y: 280, width: 70, height: 20, color: '#8B4513' },
                    { x: 450, y: 260, width: 70, height: 20, color: '#8B4513' },
                    { x: 300, y: 240, width: 70, height: 20, color: '#8B4513' },
                    { x: 150, y: 220, width: 70, height: 20, color: '#8B4513' },
                    { x: 100, y: 180, width: 70, height: 20, color: '#8B4513' },
                    { x: 250, y: 160, width: 70, height: 20, color: '#8B4513' },
                    { x: 400, y: 140, width: 70, height: 20, color: '#8B4513' },
                    { x: 550, y: 120, width: 70, height: 20, color: '#8B4513' },
                    { x: 700, y: 100, width: 70, height: 20, color: '#8B4513' }
                );

                this.coins = [
                    { x: 135, y: 370, width: 15, height: 15, collected: false },
                    { x: 285, y: 350, width: 15, height: 15, collected: false },
                    { x: 435, y: 330, width: 15, height: 15, collected: false },
                    { x: 585, y: 310, width: 15, height: 15, collected: false },
                    { x: 735, y: 290, width: 15, height: 15, collected: false },
                    { x: 635, y: 250, width: 15, height: 15, collected: false },
                    { x: 485, y: 230, width: 15, height: 15, collected: false },
                    { x: 335, y: 210, width: 15, height: 15, collected: false },
                    { x: 185, y: 190, width: 15, height: 15, collected: false },
                    { x: 135, y: 150, width: 15, height: 15, collected: false },
                    { x: 285, y: 130, width: 15, height: 15, collected: false },
                    { x: 435, y: 110, width: 15, height: 15, collected: false },
                    { x: 585, y: 90, width: 15, height: 15, collected: false }
                ];

                this.enemies = [
                    { x: 150, y: 380, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 300, y: 360, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' },
                    { x: 450, y: 340, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 600, y: 320, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' },
                    { x: 500, y: 280, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 350, y: 260, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' },
                    { x: 200, y: 240, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 150, y: 180, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' },
                    { x: 300, y: 160, width: 25, height: 25, speed: 3, direction: 1, color: '#FF0000' },
                    { x: 450, y: 140, width: 25, height: 25, speed: 3, direction: -1, color: '#FF0000' }
                ];

                this.flag = { x: 735, y: 70, width: 20, height: 40, color: '#32CD32' };
                break;
        }
    }

    setupControls() {
        this.keys = {};

        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;

            if (e.code === 'KeyR') {
                this.restartGame();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Мобильные контролы
        document.getElementById('leftBtn').addEventListener('touchstart', () => {
            this.keys['ArrowLeft'] = true;
        });
        document.getElementById('leftBtn').addEventListener('touchend', () => {
            this.keys['ArrowLeft'] = false;
        });

        document.getElementById('rightBtn').addEventListener('touchstart', () => {
            this.keys['ArrowRight'] = true;
        });
        document.getElementById('rightBtn').addEventListener('touchend', () => {
            this.keys['ArrowRight'] = false;
        });

        document.getElementById('jumpBtn').addEventListener('touchstart', () => {
            this.keys['Space'] = true;
            setTimeout(() => this.keys['Space'] = false, 200);
        });
    }

    updatePlayer() {
        // Движение
        if (this.keys['ArrowLeft']) {
            this.player.velocityX = -this.player.speed;
        } else if (this.keys['ArrowRight']) {
            this.player.velocityX = this.player.speed;
        } else {
            this.player.velocityX *= this.friction;
        }

        // Прыжок
        if (this.keys['Space'] && !this.player.isJumping) {
            this.player.velocityY = -this.player.jumpPower;
            this.player.isJumping = true;
        }

        // Гравитация
        this.player.velocityY += this.gravity;

        // Новая позиция
        this.player.x += this.player.velocityX;
        this.player.y += this.player.velocityY;

        // Границы экрана
        this.player.x = Math.max(0, Math.min(this.canvas.width - this.player.width, this.player.x));

        if (this.player.y > this.canvas.height) {
            this.loseLife();
        }

        // Коллизия с платформами
        this.player.isJumping = true;
        for (let platform of this.platforms) {
            if (this.isColliding(this.player, platform) && this.player.velocityY > 0) {
                this.player.y = platform.y - this.player.height;
                this.player.velocityY = 0;
                this.player.isJumping = false;
            }
        }
    }

    updatePlatforms() {
        // Обновление движущихся платформ
        for (let platform of this.platforms) {
            if (platform.moving) {
                platform.x += platform.moveSpeed * platform.direction;

                if (platform.x <= platform.originalX || platform.x >= platform.originalX + platform.moveRange) {
                    platform.direction *= -1;
                }

                // Если игрок стоит на движущейся платформе, двигаем его вместе с ней
                if (this.isColliding(this.player, platform) && this.player.velocityY > 0) {
                    this.player.x += platform.moveSpeed * platform.direction;
                }
            }
        }
    }

    updateEnemies() {
        for (let enemy of this.enemies) {
            enemy.x += enemy.speed * enemy.direction;

            // Проверка границ платформы
            let onPlatform = false;
            for (let platform of this.platforms) {
                if (enemy.x >= platform.x && enemy.x + enemy.width <= platform.x + platform.width &&
                    enemy.y + enemy.height >= platform.y && enemy.y + enemy.height <= platform.y + 10) {
                    onPlatform = true;
                    break;
                }
            }

            if (!onPlatform || enemy.x <= 0 || enemy.x + enemy.width >= this.canvas.width) {
                enemy.direction *= -1;
            }

            // Коллизия с игроком
            if (this.isColliding(this.player, enemy)) {
                this.loseLife();
            }
        }
    }

    checkCollectibles() {
        // Монеты
        for (let coin of this.coins) {
            if (!coin.collected && this.isColliding(this.player, coin)) {
                coin.collected = true;
                this.score += 100;
                this.scoreElement.textContent = this.score;
            }
        }

        // Флаг завершения уровня
        if (this.flag && this.isColliding(this.player, this.flag)) {
            if (this.level < this.maxLevel) {
                this.levelComplete();
            } else {
                this.gameComplete();
            }
        }
    }

    isColliding(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y;
    }

    loseLife() {
        this.lives--;
        this.livesElement.textContent = this.lives;

        if (this.lives <= 0) {
            this.gameOver();
        } else {
            this.player.x = 50;
            this.player.y = 300;
            this.player.velocityX = 0;
            this.player.velocityY = 0;
        }
    }

    draw() {
        // Очистка canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Фон
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Облака
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.arc(100, 80, 30, 0, Math.PI * 2);
        this.ctx.arc(130, 70, 25, 0, Math.PI * 2);
        this.ctx.arc(160, 80, 30, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.arc(600, 120, 35, 0, Math.PI * 2);
        this.ctx.arc(630, 110, 30, 0, Math.PI * 2);
        this.ctx.arc(660, 120, 35, 0, Math.PI * 2);
        this.ctx.fill();

        // Платформы
        for (let platform of this.platforms) {
            this.ctx.fillStyle = platform.color;
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);

            // Трава на платформах
            this.ctx.fillStyle = '#32CD32';
            this.ctx.fillRect(platform.x, platform.y, platform.width, 5);
        }

        // Монеты
        for (let coin of this.coins) {
            if (!coin.collected) {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.beginPath();
                this.ctx.arc(coin.x + coin.width / 2, coin.y + coin.height / 2, coin.width / 2, 0, Math.PI * 2);
                this.ctx.fill();

                this.ctx.fillStyle = '#FFA500';
                this.ctx.beginPath();
                this.ctx.arc(coin.x + coin.width / 2, coin.y + coin.height / 2, coin.width / 4, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        // Враги
        for (let enemy of this.enemies) {
            this.ctx.fillStyle = enemy.color;
            this.ctx.beginPath();
            this.ctx.arc(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, enemy.width / 2, 0, Math.PI * 2);
            this.ctx.fill();

            // Глаза
            this.ctx.fillStyle = 'white';
            this.ctx.beginPath();
            this.ctx.arc(enemy.x + enemy.width / 3, enemy.y + enemy.height / 3, 4, 0, Math.PI * 2);
            this.ctx.arc(enemy.x + 2 * enemy.width / 3, enemy.y + enemy.height / 3, 4, 0, Math.PI * 2);
            this.ctx.fill();
        }

        // Флаг
        if (this.flag) {
            this.ctx.fillStyle = this.flag.color;
            this.ctx.fillRect(this.flag.x, this.flag.y, 5, this.flag.height);
            this.ctx.beginPath();
            this.ctx.moveTo(this.flag.x + 5, this.flag.y);
            this.ctx.lineTo(this.flag.x + 5, this.flag.y + 15);
            this.ctx.lineTo(this.flag.x + 20, this.flag.y + 7);
            this.ctx.closePath();
            this.ctx.fill();
        }

        // Игрок
        this.ctx.fillStyle = this.player.color;
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);

        // Глаза игрока
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(this.player.x + 8, this.player.y + 10, 5, 5);
        this.ctx.fillRect(this.player.x + 18, this.player.y + 10, 5, 5);
    }

    gameLoop() {
        if (!this.gameRunning) return;

        this.updatePlayer();
        this.updatePlatforms();
        this.updateEnemies();
        this.checkCollectibles();
        this.draw();

        requestAnimationFrame(() => this.gameLoop());
    }

    startGame() {
        this.setupGame();
        this.generateLevel(this.level);
        this.startScreen.style.display = 'none';
        this.gameOverScreen.style.display = 'none';
        this.levelCompleteScreen.style.display = 'none';
        this.gameRunning = true;
        this.gameLoop();
    }

    levelComplete() {
        this.gameRunning = false;
        this.levelScoreElement.textContent = `Очки за уровень: ${this.score}`;
        this.levelCompleteScreen.style.display = 'flex';
    }

    nextLevel() {
        this.level++;
        this.levelElement.textContent = this.level;
        this.generateLevel(this.level);
        this.player.x = 50;
        this.player.y = 300;
        this.player.velocityX = 0;
        this.player.velocityY = 0;
        this.levelCompleteScreen.style.display = 'none';
        this.gameRunning = true;
        this.gameLoop();
    }

    gameComplete() {
        this.score += 1000; // Бонус за прохождение игры
        this.scoreElement.textContent = this.score;
        this.gameOverScreen.querySelector('h2').textContent = 'ПОБЕДА!';
        this.gameOver();
    }

    gameOver() {
        this.gameRunning = false;
        this.finalScoreElement.textContent = `Очки: ${this.score}`;
        this.gameOverScreen.style.display = 'flex';
    }

    restartGame() {
        this.startGame();
    }
}

// Создание и запуск игры
const game = new PlatformerGame();

function startGame() {
    game.startGame();
}

function restartGame() {
    game.restartGame();
}

function nextLevel() {
    game.nextLevel();
}

// Автоматический запуск на мобильных устройствах
if ('ontouchstart' in window) {
    document.getElementById('startScreen').style.display = 'flex';
}
