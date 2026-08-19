/**
 * CINEMATIC BIRTHDAY JOURNEY — COUNTDOWN
 */

class Countdown {
    constructor(containerElement, numberElement) {
        this.container = containerElement;
        this.numberElement = numberElement;
        this.currentNumber = CONFIG.timing.countdownStart;
        this.isRunning = false;
        this.onComplete = null;
    }
    
    start(onComplete) {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.currentNumber = CONFIG.timing.countdownStart;
        this.onComplete = onComplete;
        this.container.style.display = 'flex';
        
        this.showNumber();
    }
    
    showNumber() {
        if (!this.isRunning || this.currentNumber < 0) {
            this.finish();
            return;
        }
        
        this.numberElement.textContent = this.currentNumber.toString().padStart(2, '0');
        
        this.numberElement.style.animation = 'none';
        setTimeout(() => {
            this.numberElement.style.animation = `countdownScale ${CONFIG.timing.countdownInterval}ms ease-out forwards`;
        }, 10);
        
        setTimeout(() => {
            this.currentNumber--;
            this.showNumber();
        }, CONFIG.timing.countdownInterval);
    }
    
    finish() {
        this.isRunning = false;
        
        setTimeout(() => {
            this.container.style.display = 'none';
            
            if (this.onComplete) {
                this.onComplete();
            }
        }, 500);
    }
    
    stop() {
        this.isRunning = false;
        this.container.style.display = 'none';
    }
}