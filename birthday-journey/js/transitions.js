/**
 * CINEMATIC BIRTHDAY JOURNEY — PAGE TRANSITIONS
 */

class PageTransitions {
    constructor() {
        this.currentPage = 'page1';
        this.isTransitioning = false;
        this.pages = [
            'page1', 'page2', 'page3', 'page4', 
            'page5', 'page6', 'page7', 'page8'
        ];
    }
    
    goToPage(pageId, callback) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        const currentPageElement = document.getElementById(this.currentPage);
        const nextPageElement = document.getElementById(pageId);
        
        if (!currentPageElement || !nextPageElement) {
            console.error(`Page not found: ${pageId}`);
            this.isTransitioning = false;
            return;
        }
        
        this.exitPage(currentPageElement, () => {
            this.enterPage(nextPageElement, () => {
                this.currentPage = pageId;
                this.isTransitioning = false;
                
                if (callback) {
                    callback();
                }
            });
        });
    }
    
    exitPage(pageElement, onComplete) {
        pageElement.style.animation = `pageExit ${CONFIG.timing.transitionDuration}ms ease-out forwards`;
        
        setTimeout(() => {
            pageElement.classList.remove('active');
            pageElement.style.animation = '';
            
            if (onComplete) {
                onComplete();
            }
        }, CONFIG.timing.transitionDuration);
    }
    
    enterPage(pageElement, onComplete) {
        pageElement.classList.add('active');
        pageElement.style.animation = `pageEnter ${CONFIG.timing.transitionDuration}ms ease-out forwards`;
        
        setTimeout(() => {
            pageElement.style.animation = '';
            
            if (onComplete) {
                onComplete();
            }
        }, CONFIG.timing.transitionDuration);
    }
    
    getCurrentPage() {
        return this.currentPage;
    }
    
    isInTransition() {
        return this.isTransitioning;
    }
}

const pageTransitions = new PageTransitions();