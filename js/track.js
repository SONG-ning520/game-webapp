class Track {
    constructor(scene, config) {
        this.scene = scene;
        this.config = config;
        this.segments = [];
        this.maxZ = 0;
        
        this.createTrack();
    }

    createTrack() {
        const segmentLength = this.config.track.segmentLength;
        const totalSegments = this.config.track.totalSegments;
        const trackWidth = this.config.track.width;
        const trackHeight = this.config.track.height;

        for (let i = 0; i < totalSegments; i++) {
            const z = i * segmentLength;
            this.createSegment(z, trackWidth, trackHeight);
            this.maxZ = z;
        }
    }

    createSegment(z, width, height) {
        // 轨道几何体
        const geometry = new THREE.BoxGeometry(width, height, this.config.track.segmentLength);
        
        // 科技风材质
        const material = new THREE.MeshStandardMaterial({
            color: this.config.colors.grid,
            metalness: 0.5,
            roughness: 0.4,
            emissive: this.config.colors.grid,
            emissiveIntensity: 0.2
        });

        const segment = new THREE.Mesh(geometry, material);
        segment.position.set(0, 0, z + this.config.track.segmentLength / 2);
        segment.castShadow = true;
        segment.receiveShadow = true;
        
        // 添加网格线效果
        const gridGeometry = new THREE.BoxGeometry(width * 0.98, height * 0.98, this.config.track.segmentLength * 0.98);
        const gridMaterial = new THREE.MeshBasicMaterial({
            color: this.config.colors.primary,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
        segment.add(gridMesh);
        
        this.segments.push(segment);
        this.scene.add(segment);
    }

    getHeightAt(z) {
        return this.config.track.height / 2;
    }

    update(ballZ) {
        // 移除超出视野的轨道段
        this.segments = this.segments.filter(segment => {
            if (segment.position.z < ballZ - 50) {
                this.scene.remove(segment);
                return false;
            }
            return true;
        });

        // 添加新的轨道段
        const lastSegment = this.segments[this.segments.length - 1];
        if (lastSegment && lastSegment.position.z < ballZ + 100) {
            const newZ = this.maxZ + this.config.track.segmentLength;
            this.createSegment(newZ, this.config.track.width, this.config.track.height);
            this.maxZ = newZ;
        }
    }

    clear() {
        this.segments.forEach(segment => this.scene.remove(segment));
        this.segments = [];
        this.maxZ = 0;
    }
}