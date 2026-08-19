/**
 * CINEMATIC BIRTHDAY JOURNEY — CAKE INTERACTION
 */

class CakeInteraction {
    constructor(cakeElement, containerElement, letterContainer) {
        this.cake = cakeElement;
        this.container = containerElement;
        this.letterContainer = letterContainer;
        this.hasWished = false;
        this.onWishMade = null;
        
        this.setupInteraction();
    }
    
    setupInteraction() {
        this.cake.addEventListener('click', () => this.makeWish());
        this.cake.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.makeWish();
            }
        });
    }
    
    show() {
        this.container.classList.remove('hidden');
        void this.container.offsetWidth;
        setTimeout(() => {
            this.container.classList.add('active');
        }, 10);
        this.hasWished = false;
    }
    
    makeWish() {
        if (this.hasWished) return;
        this.hasWished = true;
        
        this.cake.style.animation = 'cakeShake 0.5s ease-in-out';
        
        const flames = this.cake.querySelectorAll('.flame');
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.style.animation = 'flameBlow 0.5s ease-out forwards';
            }, index * 100);
        });
        
        const rect = this.cake.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 4;
        
        setTimeout(() => {
            visualEffects.createCelebrationBurst(centerX, centerY);
        }, 600);
        
        setTimeout(() => {
            this.transformToLetter();
        }, 1500);
    }
    
    transformToLetter() {
        this.container.style.animation = 'fadeOut 1s ease-out forwards';
        
        setTimeout(() => {
            this.container.classList.add('hidden');
            this.container.classList.remove('active');
            
            this.showLetter();
            
            if (this.onWishMade) {
                this.onWishMade();
            }
        }, 1000);
    }
    
    showLetter() {
        this.letterContainer.classList.remove('hidden');
        void this.letterContainer.offsetWidth;
        setTimeout(() => {
            this.letterContainer.classList.add('active');
        }, 10);
        
        const letterText = document.getElementById('letterMessage');
        const typing = new TypingEffect(letterText, null);
        
        setTimeout(() => {
            typing.type(CONFIG.messages.letterMessage, () => {
                const btn = document.getElementById('btn-letter');
                if (btn) {
                    btn.classList.remove('hidden');
                    btn.style.animation = 'fadeInUp 1s ease-out forwards';
                }
            });
        }, 1000);
    }
}