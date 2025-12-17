class TimerUI {
    constructor(timer) {
        this.timer = timer;
        
        // DOM Elements
        this.hoursInput = document.getElementById('hoursInput');
        this.minutesInput = document.getElementById('minutesInput');
        this.secondsInput = document.getElementById('secondsInput');
        
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.fullscreenBtn = document.getElementById('fullscreenBtn');
        
        this.presetButtons = document.querySelectorAll('.preset-btn');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupFullscreen();
        this.updateButtonStates();
    }
    
    setupEventListeners() {
        // Time input listeners
        [this.hoursInput, this.minutesInput, this.secondsInput].forEach(input => {
            input.addEventListener('input', (e) => {
                this.validateInput(e.target);
                this.updateTimerFromInputs();
            });
            
            input.addEventListener('change', () => {
                this.updateTimerFromInputs();
            });
        });
        
        // Control button listeners
        this.startBtn.addEventListener('click', () => {
            if (this.timer.getIsPaused()) {
                this.timer.start();
            } else {
                this.updateTimerFromInputs();
                this.timer.start();
            }
            this.updateButtonStates();
        });
        
        this.pauseBtn.addEventListener('click', () => {
            this.timer.pause();
            this.updateButtonStates();
        });
        
        this.resetBtn.addEventListener('click', () => {
            this.timer.reset();
            this.enableInputs();
            this.updateButtonStates();
            this.clearPresetSelection();
        });
        
        // Preset button listeners
        this.presetButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const hours = parseInt(e.target.dataset.hours) || 0;
                const minutes = parseInt(e.target.dataset.minutes) || 0;
                const seconds = parseInt(e.target.dataset.seconds) || 0;
                
                this.setPresetTime(hours, minutes, seconds);
                
                // Update active state
                this.presetButtons.forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ignore if typing in inputs
            if (e.target.tagName === 'INPUT') return;
            
            switch(e.key) {
                case ' ':
                    e.preventDefault();
                    if (this.timer.getIsRunning()) {
                        this.timer.pause();
                    } else {
                        if (this.timer.getIsPaused()) {
                            this.timer.start();
                        } else {
                            this.updateTimerFromInputs();
                            this.timer.start();
                        }
                    }
                    this.updateButtonStates();
                    break;
                    
                case 'Escape':
                    if (this.timer.getIsRunning()) {
                        this.timer.pause();
                        this.updateButtonStates();
                    }
                    break;
                    
                case 'r':
                case 'R':
                    this.timer.reset();
                    this.enableInputs();
                    this.updateButtonStates();
                    this.clearPresetSelection();
                    break;
            }
        });
    }
    
    setupFullscreen() {
        this.fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => {
                    console.log(`Error attempting to enable fullscreen: ${err.message}`);
                });
                this.fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                    this.fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
                }
            }
        });
        
        // Update icon when exiting fullscreen
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                this.fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
            }
        });
    }
    
    updateTimerFromInputs() {
        const hours = parseInt(this.hoursInput.value) || 0;
        const minutes = parseInt(this.minutesInput.value) || 0;
        const seconds = parseInt(this.secondsInput.value) || 0;
        
        // Validate and update inputs
        this.hoursInput.value = hours < 100 ? hours : 99;
        this.minutesInput.value = minutes < 60 ? minutes : 59;
        this.secondsInput.value = seconds < 60 ? seconds : 59;
        
        this.timer.setTime(hours, minutes, seconds);
        this.clearPresetSelection();
    }
    
    setPresetTime(hours, minutes, seconds) {
        this.hoursInput.value = hours;
        this.minutesInput.value = minutes;
        this.secondsInput.value = seconds;
        
        this.timer.setTime(hours, minutes, seconds);
        this.updateButtonStates();
    }
    
    validateInput(input) {
        let value = parseInt(input.value) || 0;
        
        if (input.id === 'hoursInput') {
            if (value < 0) value = 0;
            if (value > 99) value = 99;
        } else if (input.id === 'minutesInput') {
            if (value < 0) value = 0;
            if (value > 59) value = 59;
        } else if (input.id === 'secondsInput') {
            if (value < 0) value = 0;
            if (value > 59) value = 59;
        }
        
        input.value = value;
    }
    
    updateButtonStates() {
        const isRunning = this.timer.getIsRunning();
        const isPaused = this.timer.getIsPaused();
        
        // Start button
        if (isRunning) {
            this.startBtn.disabled = true;
            this.startBtn.innerHTML = '<i class="fas fa-play"></i><span>Running</span>';
        } else if (isPaused) {
            this.startBtn.disabled = false;
            this.startBtn.innerHTML = '<i class="fas fa-play"></i><span>Resume</span>';
        } else {
            this.startBtn.disabled = false;
            this.startBtn.innerHTML = '<i class="fas fa-play"></i><span>Start</span>';
        }
        
        // Pause button
        this.pauseBtn.disabled = !isRunning;
        
        // Inputs
        if (isRunning || isPaused) {
            this.disableInputs();
        } else {
            this.enableInputs();
        }
    }
    
    disableInputs() {
        this.hoursInput.disabled = true;
        this.minutesInput.disabled = true;
        this.secondsInput.disabled = true;
    }
    
    enableInputs() {
        this.hoursInput.disabled = false;
        this.minutesInput.disabled = false;
        this.secondsInput.disabled = false;
    }
    
    clearPresetSelection() {
        this.presetButtons.forEach(btn => btn.classList.remove('active'));
    }
}

window.TimerUI = TimerUI;