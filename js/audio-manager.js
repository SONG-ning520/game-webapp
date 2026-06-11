class AudioManager {
    constructor(config) {
        this.config = config;
        this.bgMusic = document.getElementById('bg-music');
        this.hitSound = document.getElementById('hit-sound');
        this.collectSound = document.getElementById('collect-sound');
        this.levelupSound = document.getElementById('levelup-sound');
        
        this.musicEnabled = true;
        this.soundEnabled = true;
        this.audioContext = null;
        
        this.initAudio();
    }

    initAudio() {
        // 初始化音频
        if (this.bgMusic) {
            this.bgMusic.volume = this.config.audio.musicVolume;
        }
    }

    playBackgroundMusic() {
        if (this.musicEnabled && this.bgMusic) {
            this.bgMusic.play().catch(e => console.log('Music play failed:', e));
        }
    }

    stopBackgroundMusic() {
        if (this.bgMusic) {
            this.bgMusic.pause();
            this.bgMusic.currentTime = 0;
        }
    }

    playHitSound() {
        if (this.soundEnabled) {
            this.playTone(200, 100); // 低频音效
        }
    }

    playCollectSound() {
        if (this.soundEnabled) {
            this.playTone(800, 150); // 高频音效
        }
    }

    playLevelUpSound() {
        if (this.soundEnabled) {
            this.playSequence([800, 1000, 1200], [100, 100, 150]);
        }
    }

    playTone(frequency, duration) {
        try {
            const audioContext = window.AudioContext || window.webkitAudioContext;
            if (!audioContext) return;
            
            const ctx = new audioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.value = frequency;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000);
            
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + duration / 1000);
        } catch (e) {
            console.log('Audio not available');
        }
    }

    playSequence(frequencies, durations) {
        let totalTime = 0;
        for (let i = 0; i < frequencies.length; i++) {
            setTimeout(() => {
                this.playTone(frequencies[i], durations[i]);
            }, totalTime);
            totalTime += durations[i];
        }
    }

    setMusicEnabled(enabled) {
        this.musicEnabled = enabled;
        if (!enabled) {
            this.stopBackgroundMusic();
        } else {
            this.playBackgroundMusic();
        }
    }

    setSoundEnabled(enabled) {
        this.soundEnabled = enabled;
    }
}