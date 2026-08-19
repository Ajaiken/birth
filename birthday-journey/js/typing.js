/**
 * CINEMATIC BIRTHDAY JOURNEY — TYPING EFFECT
 */

class TypingEffect {
    constructor(element, cursorElement) {
        this.element = element;
        this.cursor = cursorElement;
        this.text = '';
        this.currentIndex = 0;
        this.isTyping = false;
        this.onComplete = null;
    }
    
    type(text, onComplete) {
        if (this.isTyping) return;
        
        this.text = text;
        this.currentIndex = 0;
        this.isTyping = true;
        this.onComplete = onComplete;
        this.element.textContent = '';
        
        if (this.cursor) {
            this.cursor.style.display = 'inline-block';
        }
        
        this.typeNextCharacter();
    }
    
    typeNextCharacter() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text[this.currentIndex];
            this.currentIndex++;
            
            const baseSpeed = CONFIG.timing.typingSpeed;
            const variation = CONFIG.timing.typingVariation;
            const delay = baseSpeed + (Math.random() - 0.5) * variation;
            
            setTimeout(() => this.typeNextCharacter(), delay);
        } else {
            this.finish();
        }
    }
    
    finish() {
        this.isTyping = false;
        
        if (this.cursor) {
            setTimeout(() => {
                this.cursor.style.display = 'none';
            }, 1000);
        }
        
        if (this.onComplete) {
            this.onComplete();
        }
    }
    
    stop() {
        this.isTyping = false;
        if (this.cursor) {
            this.cursor.style.display = 'none';
        }
    }
}