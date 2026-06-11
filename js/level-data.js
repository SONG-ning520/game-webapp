// 关卡数据定义
const LEVEL_DATA = [
    {
        level: 1,
        name: '初识天空',
        difficulty: 'easy',
        description: '欢迎来到滚动的天空！学习基本操作。',
        obstacles: [
            { type: 'box', position: 10, offset: 0 },
            { type: 'box', position: 20, offset: 0.5 },
            { type: 'box', position: 30, offset: -0.5 },
            { type: 'coin', position: 25, offset: 0 },
            { type: 'box', position: 40, offset: 0 },
            { type: 'box', position: 50, offset: 0.8 },
        ],
        targetDistance: 60
    },
    {
        level: 2,
        name: '加速天空',
        difficulty: 'easy',
        description: '难度逐渐增加，保持专注！',
        obstacles: [
            { type: 'box', position: 8, offset: 0 },
            { type: 'spike', position: 15, offset: 0 },
            { type: 'box', position: 22, offset: -0.8 },
            { type: 'coin', position: 18, offset: 0 },
            { type: 'box', position: 28, offset: 0.8 },
            { type: 'spike', position: 35, offset: 0.5 },
            { type: 'box', position: 42, offset: 0 },
            { type: 'coin', position: 38, offset: 0 },
            { type: 'sphere', position: 50, offset: 0 },
        ],
        targetDistance: 70
    },
    {
        level: 3,
        name: '旋转天空',
        difficulty: 'normal',
        description: '轨道变得更窄，反应要快！',
        obstacles: [
            { type: 'box', position: 5, offset: 0 },
            { type: 'box', position: 12, offset: -1 },
            { type: 'spike', position: 18, offset: 0 },
            { type: 'box', position: 25, offset: 1 },
            { type: 'coin', position: 20, offset: 0 },
            { type: 'sphere', position: 32, offset: 0.5 },
            { type: 'box', position: 38, offset: -1 },
            { type: 'spike', position: 45, offset: 0 },
            { type: 'coin', position: 40, offset: 0 },
            { type: 'box', position: 52, offset: 0.8 },
        ],
        targetDistance: 80
    },
    {
        level: 4,
        name: '极限天空',
        difficulty: 'normal',
        description: '挑战你的极限！',
        obstacles: [
            { type: 'box', position: 3, offset: -1 },
            { type: 'spike', position: 8, offset: 0 },
            { type: 'box', position: 14, offset: 1 },
            { type: 'sphere', position: 20, offset: 0 },
            { type: 'coin', position: 17, offset: 0 },
            { type: 'box', position: 26, offset: -0.8 },
            { type: 'spike', position: 32, offset: 0.5 },
            { type: 'box', position: 38, offset: 0.8 },
            { type: 'coin', position: 35, offset: 0 },
            { type: 'sphere', position: 44, offset: 0 },
            { type: 'box', position: 50, offset: -1 },
            { type: 'spike', position: 56, offset: 0 },
        ],
        targetDistance: 90
    },
    {
        level: 5,
        name: '最终天空',
        difficulty: 'hard',
        description: '最后的挑战！证明你是真正的主宰！',
        obstacles: [
            { type: 'box', position: 2, offset: 0 },
            { type: 'spike', position: 6, offset: -1 },
            { type: 'sphere', position: 11, offset: 0 },
            { type: 'box', position: 16, offset: 1 },
            { type: 'coin', position: 14, offset: 0 },
            { type: 'box', position: 21, offset: -1 },
            { type: 'spike', position: 26, offset: 0.5 },
            { type: 'sphere', position: 31, offset: 0 },
            { type: 'box', position: 36, offset: 1 },
            { type: 'coin', position: 33, offset: 0 },
            { type: 'spike', position: 41, offset: -0.8 },
            { type: 'box', position: 46, offset: 0 },
            { type: 'sphere', position: 51, offset: 0.5 },
            { type: 'coin', position: 48, offset: 0 },
            { type: 'box', position: 56, offset: -1 },
        ],
        targetDistance: 100
    }
];

function getLevelData(level) {
    const index = Math.min(level - 1, LEVEL_DATA.length - 1);
    return { ...LEVEL_DATA[index] };
}

function getLevelDifficulty(level) {
    const data = getLevelData(level);
    return data.difficulty || 'normal';
}