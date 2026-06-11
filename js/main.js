// 主程序
class RollingSkySkyGame {
    constructor() {
        // 初始化配置
        this.config = GAME_CONFIG;
        
        // 创建Three.js场景
        this.setupScene();
        
        // 创建游戏管理器
        this.gameManager = new GameManager(this.config);
        
        // 创建音频管理器
        this.audioManager = new AudioManager(this.config);
        
        // 创建UI管理器
        this.uiManager = new UIManager(this.gameManager, this.audioManager);
        
        // 初始化游戏对象
        this.ball = null;
        this.track = null;
        this.obstacleManager = null;
        this.cameraController = null;
        
        // 游戏状态
        this.clock = new THREE.Clock();
        this.gameStarted = false;
        this.levelStarted = false;
        
        // 输入
        this.keys = {};
        this.setupInput();
        
        // 事件监听
        this.setupEventListeners();
        
        // 启动动画循环
        this.animate();
    }

    setupScene() {
        // 容器
        this.container = document.getElementById('game-container');
        const width = window.innerWidth;
        const height = window.innerHeight;

        // 创建场景
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(this.config.colors.dark);
        this.scene.fog = new THREE.Fog(this.config.colors.dark, 200, 500);

        // 创建相机
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 10000);
        this.camera.position.set(0, 5, -8);

        // 创建渲染器
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(width, height);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.container.appendChild(this.renderer.domElement);

        // 添加灯光
        this.setupLighting();

        // 响应式
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLighting() {
        // 环境光
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // 主光源
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.far = 500;
        directionalLight.shadow.camera.left = -50;
        directionalLight.shadow.camera.right = 50;
        directionalLight.shadow.camera.top = 50;
        directionalLight.shadow.camera.bottom = -50;
        this.scene.add(directionalLight);

        // 点光源（科技感）
        const pointLight1 = new THREE.PointLight(this.config.colors.primary, 0.5, 100);
        pointLight1.position.set(20, 20, 20);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(this.config.colors.secondary, 0.5, 100);
        pointLight2.position.set(-20, 20, 20);
        this.scene.add(pointLight2);
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            this.handleInput(e.key, true);
        });
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // 触摸输入
        document.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
        });
        document.addEventListener('touchmove', (e) => {
            if (this.gameManager.gameState === 'playing' && this.ball) {
                const touchX = e.touches[0].clientX;
                const diff = touchX - this.touchStartX;
                if (diff < -10) {
                    this.ball.moveLeft();
                } else if (diff > 10) {
                    this.ball.moveRight();
                }
            }
        });
    }

    handleInput(key, isPressed) {
        if (!this.gameManager || this.gameManager.gameState !== 'playing' || !this.ball) return;

        if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
            this.ball.moveLeft();
        } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
            this.ball.moveRight();
        }
    }

    setupEventListeners() {
        window.addEventListener('gameStart', () => this.startLevel());
        window.addEventListener('levelStart', () => this.startLevel());
        window.addEventListener('menuShow', () => this.cleanupLevel());
    }

    startLevel() {
        // 清理旧场景
        if (this.ball) this.ball.destroy();
        if (this.track) this.track.clear();
        if (this.obstacleManager) this.obstacleManager.clear();

        // 创建新的游戏对象
        this.ball = new Ball(this.scene, this.config);
        this.track = new Track(this.scene, this.config);
        this.obstacleManager = new ObstacleManager(this.scene, this.config);
        this.cameraController = new CameraController(this.camera, this.config);

        // 加载关卡数据
        const levelData = this.gameManager.getLevelData();
        for (let obs of levelData.obstacles) {
            this.obstacleManager.addObstacle(obs.type, obs.position, obs.offset);
        }

        // 播放背景音乐
        this.audioManager.playBackgroundMusic();

        this.levelStarted = true;
        this.gameStarted = true;
        this.lastSegment = 0;
        this.uiManager.updateLevel(this.gameManager.currentLevel);
        this.uiManager.updateHealth(this.gameManager.health);
        this.uiManager.updateScore(this.gameManager.score);
    }

    cleanupLevel() {
        if (this.ball) this.ball.destroy();
        if (this.track) this.track.clear();
        if (this.obstacleManager) this.obstacleManager.clear();
        this.audioManager.stopBackgroundMusic();
        this.levelStarted = false;
        this.gameStarted = false;
    }

    update() {
        const deltaTime = this.clock.getDelta();
        
        if (!this.gameStarted || this.gameManager.gameState !== 'playing') return;

        // 获取难度配置
        const diffConfig = this.gameManager.getCurrentDifficultyConfig();

        // 更新球体
        this.ball.update(deltaTime, this.track, diffConfig.ballSpeed);

        // 更新轨道
        this.track.update(this.ball.position.z);

        // 更新障碍物
        this.obstacleManager.update(deltaTime, this.ball.position.z);

        // 检查碰撞
        const collision = this.obstacleManager.checkCollisions(this.ball);
        if (collision) {
            if (collision.type === 'coin') {
                this.audioManager.playCollectSound();
                this.gameManager.addScore(this.config.game.scorePerCoin);
            } else if (collision.type === 'damage') {
                this.audioManager.playHitSound();
                this.ball.takeDamage();
                const gameOver = this.gameManager.takeDamage();
                this.uiManager.updateHealth(this.gameManager.health);
                
                if (gameOver) {
                    this.uiManager.showGameOver();
                }
            }
        }

        // 每通过一段轨道增加得分
        const segmentBonus = Math.floor(this.ball.position.z / this.config.track.segmentLength);
        if (this.lastSegment !== segmentBonus) {
            this.gameManager.addScore(this.config.game.scorePerSegment);
            this.lastSegment = segmentBonus;
        }
        this.uiManager.updateScore(this.gameManager.score);

        // 检查关卡完成
        if (this.gameManager.checkLevelComplete(this.ball.position.z)) {
            this.uiManager.showLevelClear();
        }

        // 更新摄像机
        this.cameraController.update(this.ball.position, this.ball.velocity);
    }

    animate = () => {
        requestAnimationFrame(this.animate);
        this.update();
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}

// 启动游戏
window.addEventListener('DOMContentLoaded', () => {
    window.game = new RollingSkySkyGame();
});