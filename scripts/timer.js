class Timer {
    constructor() {
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.isPaused = false;
        this.status = 'idle';
        
        // DOM Elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.timerStatusElement = document.getElementById('timerStatus');
        this.progressFill = document.querySelector('.progress-fill');
        
        // Progress ring
        this.circumference = 879.2;
        this.progressFill.style.strokeDasharray = this.circumference;
        this.progressFill.style.strokeDashoffset = this.circumference;
        
        this.init();
    }
    
    init() {
        this.updateDisplay();
        this.updateProgress();
        this.updateStatus();
    }
    
    setTime(hours, minutes, seconds) {
        if (this.isRunning) return;
        
        this.totalSeconds = hours * 3600 + minutes * 60 + seconds;
        this.remainingSeconds = this.totalSeconds;
        this.status = 'ready';
        
        this.updateDisplay();
        this.updateProgress();
        this.updateStatus();
    }
    
    start() {
        if (this.isRunning) return;
        
        if (this.totalSeconds <= 0) {
            this.showNotification('Please set timer duration', 'info');
            return;
        }
        
        this.isRunning = true;
        this.isPaused = false;
        this.status = 'running';
        
        this.updateStatus();
        
        this.timerInterval = setInterval(() => {
            this.remainingSeconds--;
            this.updateDisplay();
            this.updateProgress();
            
            // Update status based on remaining time
            if (this.remainingSeconds <= 10 && this.remainingSeconds > 0) {
                this.status = 'danger';
            } else if (this.remainingSeconds <= 60 && this.remainingSeconds > 10) {
                this.status = 'warning';
            }
            
            this.updateStatus();
            
            if (this.remainingSeconds <= 0) {
                this.complete();
            }
        }, 1000);
    }
    
    pause() {
        if (!this.isRunning) return;
        
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.isPaused = true;
        this.status = 'paused';
        
        this.updateStatus();
    }
    
    reset() {
        this.stop();
        this.totalSeconds = 0;
        this.remainingSeconds = 0;
        this.status = 'idle';
        
        this.updateDisplay();
        this.updateProgress();
        this.updateStatus();
        
        // Clear inputs
        document.getElementById('hoursInput').value = '';
        document.getElementById('minutesInput').value = '';
        document.getElementById('secondsInput').value = '';
    }
    
    stop() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.isPaused = false;
        this.status = 'idle';
        
        this.updateStatus();
    }
    
    complete() {
        clearInterval(this.timerInterval);
        this.isRunning = false;
        this.isPaused = false;
        this.status = 'completed';
        
        this.updateStatus();
        this.showNotification('Timer completed!', 'success');
        this.playSound();
    }
    
    updateDisplay() {
        const hours = Math.floor(this.remainingSeconds / 3600);
        const minutes = Math.floor((this.remainingSeconds % 3600) / 60);
        const seconds = this.remainingSeconds % 60;
        
        this.hoursElement.textContent = hours.toString().padStart(2, '0');
        this.minutesElement.textContent = minutes.toString().padStart(2, '0');
        this.secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    
    updateProgress() {
        if (this.totalSeconds === 0) {
            this.progressFill.style.strokeDashoffset = this.circumference;
            return;
        }
        
        const progress = ((this.totalSeconds - this.remainingSeconds) / this.totalSeconds) * this.circumference;
        const offset = this.circumference - progress;
        
        this.progressFill.style.strokeDashoffset = offset;
    }
    
    updateStatus() {
        // Remove all status classes
        document.body.classList.remove('timer-running', 'timer-warning', 'timer-danger', 'timer-completed', 'timer-paused');
        
        switch(this.status) {
            case 'running':
                document.body.classList.add('timer-running');
                this.timerStatusElement.textContent = 'Running';
                break;
            case 'paused':
                document.body.classList.add('timer-paused');
                this.timerStatusElement.textContent = 'Paused';
                break;
            case 'warning':
                document.body.classList.add('timer-warning');
                this.timerStatusElement.textContent = 'Time Running Out';
                break;
            case 'danger':
                document.body.classList.add('timer-danger');
                this.timerStatusElement.textContent = 'Almost Done';
                break;
            case 'completed':
                document.body.classList.add('timer-completed');
                this.timerStatusElement.textContent = 'Completed!';
                break;
            case 'ready':
                this.timerStatusElement.textContent = 'Ready to Start';
                break;
            default:
                this.timerStatusElement.textContent = 'Set Timer';
        }
    }
    
    showNotification(message, type = 'info') {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    playSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Simple completion sound
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 1);
        } catch (error) {
            console.log('Sound not available');
        }
    }
    
    getIsRunning() { return this.isRunning; }
    getIsPaused() { return this.isPaused; }
    getStatus() { return this.status; }
    getRemainingSeconds() { return this.remainingSeconds; }
    getTotalSeconds() { return this.totalSeconds; }
}

window.Timer = Timer;