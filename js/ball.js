class Ball {
    constructor(scene, config) {
        this.scene = scene;
        this.config = config;
        this.position = { x: 0, y: 0, z: 0 };
        this.velocity = { x: 0, y: 0, z: 0 };
        this.rotation = { x: 0, y: 0, z: 0 };
        this.angularVelocity = { x: 0, y: 0, z: 0 };
        this.isGrounded = false;
        this.health = config.game.initialHealth;
        
        this.createMesh();
    }

    createMesh() {
        const geometry = new THREE.IcosahedronGeometry(this.config.ball.radius, 4);
        
        // 创建科技风的球体材质
        const material = new THREE.MeshStandardMaterial({
            color: this.config.colors.primary,
            metalness: 0.7,
            roughness: 0.2,
            emissive: this.config.colors.accent,
            emissiveIntensity: 0.3
        });

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.set(0, 2, 0);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
        
        // 添加发光效果
        const glowGeometry = new THREE.IcosahedronGeometry(this.config.ball.radius * 1.1, 4);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: this.config.colors.primary,
            transparent: true,
            opacity: 0.2,
            wireframe: true
        });
        this.glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
        this.mesh.add(this.glowMesh);
        
        this.scene.add(this.mesh);
    }

    update(deltaTime, track, ballSpeed) {
        // 重力
        this.velocity.y -= 9.8 * deltaTime;

        // 应用速度
        this.position.z += ballSpeed * deltaTime * 100;
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;

        // 限制X轴位置（轨道宽度）
        const trackWidth = this.config.track.width / 2;
        if (Math.abs(this.position.x) > trackWidth) {
            this.position.x = Math.sign(this.position.x) * trackWidth * 0.9;
            this.velocity.x *= -0.5;
        }

        // 检查与轨道的碰撞
        const trackHeight = track.getHeightAt(this.position.z);
        if (this.position.y - this.config.ball.radius < trackHeight) {
            this.position.y = trackHeight + this.config.ball.radius;
            this.velocity.y *= -0.4;
            this.isGrounded = true;
        } else {
            this.isGrounded = false;
        }

        // 更新网格位置
        this.mesh.position.copy(this.position);
        this.mesh.rotation.x += this.position.z * 0.01;
        this.mesh.rotation.z += this.velocity.x * 0.02;
    }

    moveLeft(force = 0.15) {
        if (this.isGrounded) {
            this.velocity.x -= force;
        } else {
            this.velocity.x -= force * 0.7;
        }
    }

    moveRight(force = 0.15) {
        if (this.isGrounded) {
            this.velocity.x += force;
        } else {
            this.velocity.x += force * 0.7;
        }
    }

    setHealth(health) {
        this.health = Math.max(0, health);
    }

    takeDamage(amount = 1) {
        this.health -= amount;
        this.showDamageEffect();
    }

    showDamageEffect() {
        // 球体闪烁效果
        const originalColor = this.mesh.material.color.getHex();
        this.mesh.material.color.setHex(this.config.colors.secondary);
        setTimeout(() => {
            this.mesh.material.color.setHex(originalColor);
        }, 100);
    }

    reset() {
        this.position = { x: 0, y: 2, z: 0 };
        this.velocity = { x: 0, y: 0, z: 0 };
        this.rotation = { x: 0, y: 0, z: 0 };
        this.angularVelocity = { x: 0, y: 0, z: 0 };
        this.mesh.position.copy(this.position);
    }

    destroy() {
        this.scene.remove(this.mesh);
    }
}