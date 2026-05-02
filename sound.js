const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const Sound = {
    playTone(freq, type, duration, vol = 0.1) {
        if (audioCtx.state === 'suspended') return;
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    },

    move() {
        this.playTone(300, 'sine', 0.05, 0.05);
    },
    rotate() {
        this.playTone(400, 'sine', 0.05, 0.05);
    },
    freeze() {
        this.playTone(150, 'square', 0.1, 0.05);
    },
    clear() {
        this.playTone(600, 'sine', 0.1, 0.1);
        setTimeout(() => this.playTone(800, 'sine', 0.1, 0.1), 100);
        setTimeout(() => this.playTone(1200, 'sine', 0.2, 0.1), 200);
    },
    gameover() {
        this.playTone(300, 'sawtooth', 0.3, 0.1);
        setTimeout(() => this.playTone(250, 'sawtooth', 0.3, 0.1), 300);
        setTimeout(() => this.playTone(200, 'sawtooth', 0.5, 0.1), 600);
    }
};
