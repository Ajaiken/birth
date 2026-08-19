/**
 * CINEMATIC BIRTHDAY JOURNEY — VISUAL EFFECTS
 */

class VisualEffects {
    constructor() {
        this.particlesContainer = document.getElementById('particles-container');
        this.particlePool = [];
        this.activeParticles = 0;
        this.maxParticles = CONFIG.particles.count;
        this.isRunning = false;
    }
    
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.createParticles();
        this.scheduleNextParticle();
    }
    
    stop() {
        this.isRunning = false;
    }
    
    createParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            this.particlePool.push(particle);
        }
    }
    
    animateParticle() {
        if (!this.isRunning || this.activeParticles >= this.maxParticles) return;
        
        const particle = this.particlePool[this.activeParticles];
        if (!particle) return;
        
        const startX = Math.random() * window.innerWidth;
        const drift = (Math.random() - 0.5) * 200;
        const rotation = Math.random() * 360;
        const size = CONFIG.particles.minSize + Math.random() * (CONFIG.particles.maxSize - CONFIG.particles.minSize);
        const duration = CONFIG.particles.speed + (Math.random() - 0.5) * 5000;
        const delay = Math.random() * 2000;
        
        particle.style.setProperty('--drift', `${drift}px`);
        particle.style.setProperty('--rotation', `${rotation}deg`);
        particle.style.left = `${startX}px`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animation = `particleFall ${duration}ms linear ${delay}ms forwards`;
        
        this.particlesContainer.appendChild(particle);
        this.activeParticles++;
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            this.activeParticles--;
            
            if (this.isRunning) {
                setTimeout(() => this.animateParticle(), Math.random() * 3000);
            }
        }, duration + delay);
    }
    
    scheduleNextParticle() {
        if (!this.isRunning) return;
        
        this.animateParticle();
        
        const nextDelay = 500 + Math.random() * 1500;
        setTimeout(() => this.scheduleNextParticle(), nextDelay);
    }
    
    createCelebrationBurst(x, y) {
        const burstCount = 20;
        
        for (let i = 0; i < burstCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const angle = (Math.PI * 2 * i) / burstCount;
            const distance = 100 + Math.random() * 100;
            const endX = x + Math.cos(angle) * distance;
            const endY = y + Math.sin(angle) * distance;
            
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.opacity = '1';
            
            this.particlesContainer.appendChild(particle);
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - x}px, ${endY - y}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            }).onfinish = () => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            };
        }
    }
    
    slowDown() {
        const particles = this.particlesContainer.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.animationDuration = `${CONFIG.particles.speed * 1.5}ms`;
        });
    }
    
    speedUp() {
        const particles = this.particlesContainer.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.animationDuration = `${CONFIG.particles.speed * 0.7}ms`;
        });
    }
}

const visualEffects = new VisualEffects();