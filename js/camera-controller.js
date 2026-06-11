class CameraController {
    constructor(camera, config) {
        this.camera = camera;
        this.config = config;
        this.targetPosition = new THREE.Vector3();
        this.currentPosition = new THREE.Vector3();
        this.smoothFactor = 0.1;
    }

    update(ballPosition, ballVelocity) {
        // 计算摄像机目标位置
        const cameraDistance = this.config.game.cameraDistance;
        const cameraHeight = this.config.game.cameraHeight;
        
        this.targetPosition.x = ballPosition.x * 0.3;
        this.targetPosition.y = ballPosition.y + cameraHeight;
        this.targetPosition.z = ballPosition.z - cameraDistance;

        // 平滑移动摄像机
        this.currentPosition.lerp(this.targetPosition, this.smoothFactor);
        this.camera.position.copy(this.currentPosition);

        // 摄像机看向球体
        const lookAtTarget = new THREE.Vector3(
            ballPosition.x,
            ballPosition.y + 1,
            ballPosition.z + 5
        );
        this.camera.lookAt(lookAtTarget);
    }
}