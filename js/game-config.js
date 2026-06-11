// 游戏配置
const GAME_CONFIG = {
    // 难度设置
    difficulty: {
        easy: {
            ballSpeed: 0.15,
            obstacleFrequency: 0.08,
            scoreMultiplier: 0.8
        },
        normal: {
            ballSpeed: 0.2,
            obstacleFrequency: 0.12,
            scoreMultiplier: 1
        },
        hard: {
            ballSpeed: 0.25,
            obstacleFrequency: 0.15,
            scoreMultiplier: 1.5
        }
    },

    // 球体配置
    ball: {
        radius: 0.5,
        mass: 1,
        maxSpeed: 0.5
    },

    // 轨道配置
    track: {
        width: 4,
        height: 0.3,
        segmentLength: 5,
        totalSegments: 100
    },

    // 游戏参数
    game: {
        initialHealth: 3,
        maxLevel: 5,
        scorePerSegment: 10,
        scorePerCoin: 50,
        cameraDistance: 8,
        cameraHeight: 3
    },

    // 障碍物配置
    obstacles: {
        box: {
            width: 0.8,
            height: 0.3,
            depth: 1.5
        },
        sphere: {
            radius: 0.6
        },
        spike: {
            width: 0.5,
            height: 1,
            depth: 0.5
        }
    },

    // 颜色配置
    colors: {
        primary: 0x00d4ff,
        secondary: 0xff006e,
        accent: 0x00f7ff,
        dark: 0x0a0e27,
        grid: 0x1a1f3a
    },

    // 音效配置
    audio: {
        enabled: true,
        musicVolume: 0.5,
        effectsVolume: 0.7
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GAME_CONFIG;
}