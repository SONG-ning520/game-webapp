class UIManager {
    constructor(gameManager, audioManager) {
        this.gameManager = gameManager;
        this.audioManager = audioManager;
        this.setupEventListeners();
        this.updateBestScore();
    }

    setupEventListeners() {
        // 菜单按钮
        document.getElementById('start-btn').addEventListener('click', () => this.onStartGame());
        document.getElementById('settings-btn').addEventListener('click', () => this.showSettings());
        
        // 暂停按钮
        document.getElementById('pause-btn').addEventListener('click', () => this.onPauseClick());
        document.getElementById('resume-btn').addEventListener('click', () => this.onResume());
        
        // 菜单按钮
        document.getElementById('menu-btn').addEventListener('click', () => this.showMenu());
        document.getElementById('menu-btn-gameover').addEventListener('click', () => this.showMenu());
        
        // 重新开始
        document.getElementById('retry-btn').addEventListener('click', () => this.onRetry());
        document.getElementById('next-level-btn').addEventListener('click', () => this.onNextLevel());
        
        // 设置
        document.getElementById('back-settings-btn').addEventListener('click', () => this.showMenu());
        document.getElementById('sound-toggle').addEventListener('change', (e) => {
            this.audioManager.setSoundEnabled(e.target.checked);
        });
        document.getElementById('music-toggle').addEventListener('change', (e) => {
            this.audioManager.setMusicEnabled(e.target.checked);
        });
        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.gameManager.setDifficulty(e.target.value);
        });
    }

    onStartGame() {
        this.gameManager.startGame();
        this.hideScreen('menu-screen');
        this.showScreen('game-screen');
        window.dispatchEvent(new CustomEvent('gameStart'));
    }

    onPauseClick() {
        if (this.gameManager.gameState === 'playing') {
            this.gameManager.pause();
            this.showScreen('pause-screen');
        }
    }

    onResume() {
        this.gameManager.resume();
        this.hideScreen('pause-screen');
    }

    onRetry() {
        this.gameManager.reset();
        this.hideScreen('gameover-screen');
        this.showScreen('game-screen');
        window.dispatchEvent(new CustomEvent('levelStart'));
    }

    onNextLevel() {
        if (this.gameManager.nextLevel()) {
            this.hideScreen('levelclear-screen');
            this.showScreen('game-screen');
            window.dispatchEvent(new CustomEvent('levelStart'));
        } else {
            this.showGameWin();
        }
    }

    showMenu() {
        this.gameManager.gameState = 'menu';
        this.hideScreen('game-screen');
        this.hideScreen('pause-screen');
        this.hideScreen('gameover-screen');
        this.hideScreen('levelclear-screen');
        this.hideScreen('settings-screen');
        this.showScreen('menu-screen');
        this.audioManager.stopBackgroundMusic();
        window.dispatchEvent(new CustomEvent('menuShow'));
    }

    showSettings() {
        this.hideScreen('menu-screen');
        this.showScreen('settings-screen');
        // 更新设置显示
        document.getElementById('sound-toggle').checked = this.audioManager.soundEnabled;
        document.getElementById('music-toggle').checked = this.audioManager.musicEnabled;
        document.getElementById('difficulty-select').value = this.gameManager.difficulty;
    }

    showGameOver() {
        this.gameManager.gameState = 'gameover';
        document.getElementById('final-level').textContent = this.gameManager.currentLevel;
        document.getElementById('final-score').textContent = this.gameManager.score;
        this.hideScreen('game-screen');
        this.showScreen('gameover-screen');
    }

    showLevelClear() {
        this.gameManager.gameState = 'levelclear';
        document.getElementById('level-score').textContent = this.gameManager.levelScore;
        document.getElementById('total-score').textContent = this.gameManager.score;
        this.hideScreen('game-screen');
        this.showScreen('levelclear-screen');
        this.audioManager.playLevelUpSound();
    }

    showGameWin() {
        this.gameManager.gameState = 'gameover';
        document.getElementById('final-level').textContent = '全部完成';
        document.getElementById('final-score').textContent = this.gameManager.score;
        this.hideScreen('game-screen');
        this.showScreen('gameover-screen');
        document.querySelector('.gameover-content h2').textContent = '恭喜！全部完成！';
    }

    updateScore(score) {
        document.getElementById('score-display').textContent = score;
    }

    updateLevel(level) {
        document.getElementById('level-display').textContent = level;
    }

    updateHealth(health) {
        let hearts = '';
        for (let i = 0; i < health; i++) {
            hearts += '❤️';
        }
        document.getElementById('health-display').textContent = hearts || '💔';
    }

    updateBestScore() {
        document.getElementById('best-score-value').textContent = this.gameManager.bestScore;
    }

    showScreen(screenId) {
        document.getElementById(screenId).classList.add('active');
    }

    hideScreen(screenId) {
        document.getElementById(screenId).classList.remove('active');
    }
}