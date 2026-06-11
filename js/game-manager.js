class GameManager {
    constructor(config) {
        this.config = config;
        this.currentLevel = 1;
        this.score = 0;
        this.bestScore = localStorage.getItem('bestScore') || 0;
        this.health = config.game.initialHealth;
        this.gameState = 'menu'; // menu, playing, paused, gameover, levelclear
        this.difficulty = 'normal';
        this.levelScore = 0;
        this.distanceTraveled = 0;
    }

    startGame() {
        this.currentLevel = 1;
        this.score = 0;
        this.health = this.config.game.initialHealth;
        this.gameState = 'playing';
        this.levelScore = 0;
        this.distanceTraveled = 0;
        this.difficulty = localStorage.getItem('difficulty') || 'normal';
    }

    addScore(points) {
        const multiplier = GAME_CONFIG.difficulty[this.difficulty].scoreMultiplier;
        const actualPoints = Math.floor(points * multiplier);
        this.score += actualPoints;
        this.levelScore += actualPoints;
    }

    setDifficulty(difficulty) {
        this.difficulty = difficulty;
        localStorage.setItem('difficulty', difficulty);
    }

    getCurrentDifficultyConfig() {
        return this.config.difficulty[this.difficulty];
    }

    getLevelData() {
        return getLevelData(this.currentLevel);
    }

    nextLevel() {
        this.currentLevel++;
        if (this.currentLevel > this.config.game.maxLevel) {
            this.gameState = 'win';
            return false;
        }
        this.levelScore = 0;
        this.distanceTraveled = 0;
        this.gameState = 'playing';
        return true;
    }

    takeDamage() {
        this.health--;
        if (this.health <= 0) {
            this.gameState = 'gameover';
            this.updateBestScore();
            return true; // 游戏结束
        }
        return false;
    }

    updateBestScore() {
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            localStorage.setItem('bestScore', this.bestScore);
        }
    }

    checkLevelComplete(distanceTraveled) {
        const levelData = this.getLevelData();
        this.distanceTraveled = distanceTraveled;
        return distanceTraveled >= levelData.targetDistance;
    }

    pause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            return true;
        }
        return false;
    }

    resume() {
        if (this.gameState === 'paused') {
            this.gameState = 'playing';
            return true;
        }
        return false;
    }

    reset() {
        this.startGame();
        this.levelScore = 0;
        this.distanceTraveled = 0;
    }
}