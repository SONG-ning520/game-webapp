class Obstacle {
    constructor(scene, type, position, offset, config) {
        this.scene = scene;
        this.type = type;
        this.position = { x: offset * 0.8, y: 1, z: position };
        this.config = config;
        this.isDamaging = type !== 'coin';
        this.collected = false;
        
        this.createMesh();
    }

    createMesh() {
        let geometry, material;

        const baseColor = this.type === 'coin' ? 0xffd700 : this.config.colors.secondary;
        
        material = new THREE.MeshStandardMaterial({
            color: baseColor,
            metalness: 0.8,
            roughness: 0.2,
            emissive: this.type === 'coin' ? 0xffaa00 : this.config.colors.secondary,
            emissiveIntensity: 0.4
        });

        switch (this.type) {
            case 'box':
                geometry = new THREE.BoxGeometry(
                    this.config.obstacles.box.width,
                    this.config.obstacles.box.height,
                    this.config.obstacles.box.depth
                );
                break;
            case 'sphere':
                geometry = new THREE.SphereGeometry(this.config.obstacles.sphere.radius, 16, 16);
                break;
            case 'spike':
                geometry = new THREE.ConeGeometry(
                    this.config.obstacles.spike.width,
                    this.config.obstacles.spike.height,
                    8
                );
                break;
            case 'coin':
                geometry = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 32);
                break;
        }

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.set(this.position.x, this.position.y, this.position.z);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
        
        // 添加旋转
        this.rotationSpeed = Math.random() * 0.02 + 0.01;
        
        this.scene.add(this.mesh);
    }

    update(deltaTime) {
        // 旋转动画
        this.mesh.rotation.x += this.rotationSpeed;
        this.mesh.rotation.y += this.rotationSpeed * 0.5;

        // 浮动效果（对于硬币）
        if (this.type === 'coin') {
            this.mesh.position.y += Math.sin(Date.now() * 0.003) * 0.01;
        }
    }

    checkCollision(ball, config) {
        const dx = ball.position.x - this.position.x;
        const dy = ball.position.y - this.position.y;
        const dz = ball.position.z - this.position.z;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        const collisionDistance = config.ball.radius + 0.5;
        return distance < collisionDistance;
    }

    collect() {
        this.collected = true;
    }

    destroy() {
        this.scene.remove(this.mesh);
    }
}

class ObstacleManager {
    constructor(scene, config) {
        this.scene = scene;
        this.config = config;
        this.obstacles = [];
    }

    addObstacle(type, position, offset) {
        const obstacle = new Obstacle(this.scene, type, position, offset, this.config);
        this.obstacles.push(obstacle);
        return obstacle;
    }

    update(deltaTime, ballZ) {
        // 更新所有障碍物
        this.obstacles.forEach(obstacle => obstacle.update(deltaTime));

        // 移除超出视野的障碍物
        this.obstacles = this.obstacles.filter(obstacle => {
            if (obstacle.position.z < ballZ - 50) {
                obstacle.destroy();
                return false;
            }
            return true;
        });
    }

    checkCollisions(ball) {
        for (let obstacle of this.obstacles) {
            if (obstacle.checkCollision(ball, this.config)) {
                if (obstacle.type === 'coin' && !obstacle.collected) {
                    obstacle.collect();
                    this.obstacles = this.obstacles.filter(o => o !== obstacle);
                    obstacle.destroy();
                    return { type: 'coin', obstacle };
                } else if (obstacle.isDamaging && !obstacle.collected) {
                    return { type: 'damage', obstacle };
                }
            }
        }
        return null;
    }

    clear() {
        this.obstacles.forEach(obstacle => obstacle.destroy());
        this.obstacles = [];
    }
}