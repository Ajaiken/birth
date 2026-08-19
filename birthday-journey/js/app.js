/**
 * CINEMATIC BIRTHDAY JOURNEY — MAIN APPLICATION
 */

class BirthdayJourney {
    constructor() {
        this.isInitialized = false;
    }
    
    init() {
        if (this.isInitialized) return;
        
        console.log('🎂 Initializing Cinematic Birthday Journey...');
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        this.injectContent();
        visualEffects.start();
        
        if (CONFIG.audio.enabled) {
            this.setupAudio();
        }
        
        this.isInitialized = true;
        
        console.log('✨ Birthday Journey ready!');
        
        this.completeLoading();
    }
    
    injectContent() {
        const nameElement = document.getElementById('heroName');
        if (nameElement) {
            nameElement.textContent = CONFIG.personName;
        }
        
        const introLine1 = document.getElementById('introLine1');
        if (introLine1) {
            introLine1.textContent = CONFIG.messages.introLine1;
        }
        
        const introLine2 = document.getElementById('introLine2');
        if (introLine2) {
            introLine2.textContent = CONFIG.messages.introLine2;
        }
        
        const page2Title = document.getElementById('page2Title');
        if (page2Title && CONFIG.pageTitles && CONFIG.pageTitles.page2) {
            page2Title.textContent = CONFIG.pageTitles.page2;
        }
        
        const page3Heading = document.getElementById('messageHeading');
        if (page3Heading && CONFIG.pageTitles && CONFIG.pageTitles.page3Heading) {
            page3Heading.textContent = CONFIG.pageTitles.page3Heading;
        }
        
        document.title = `Happy Birthday — ${CONFIG.personName}`;
    }
    
    setupAudio() {
        console.log('🎵 Audio system ready (currently disabled)');
    }
    
    completeLoading() {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
        
        const firstPage = document.getElementById('page1');
        if (firstPage) {
            firstPage.classList.add('active');
        }
    }
    
    handleVisibilityChange() {
        if (document.hidden) {
            visualEffects.stop();
        } else {
            visualEffects.start();
        }
    }
}

const app = new BirthdayJourney();
app.init();

document.addEventListener('visibilitychange', () => {
    app.handleVisibilityChange();
});