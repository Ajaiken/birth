/**
 * CINEMATIC BIRTHDAY JOURNEY — USER INTERACTIONS
 */

class UserInteractions {
    constructor() {
        this.setupEventListeners();
        this.setupKeyboardNavigation();
        this.countdown = null;
        this.cakeInteraction = null;
    }
    
    setupEventListeners() {
        const btnPage1 = document.getElementById('btn-page1');
        if (btnPage1) {
            btnPage1.addEventListener('click', () => this.handlePage1Click());
        }
        
        const btnPage2 = document.getElementById('btn-page2');
        if (btnPage2) {
            btnPage2.addEventListener('click', () => this.handlePage2Click());
        }
        
        const btnPage3 = document.getElementById('btn-page3');
        if (btnPage3) {
            btnPage3.addEventListener('click', () => this.handlePage3Click());
        }
        
        const btnCelebrate = document.getElementById('btn-celebrate');
        if (btnCelebrate) {
            btnCelebrate.addEventListener('click', () => this.handleCelebrateClick());
        }
        
        const btnLetter = document.getElementById('btn-letter');
        if (btnLetter) {
            btnLetter.addEventListener('click', () => this.handleLetterClick());
        }
        
        const btnPage6 = document.getElementById('btn-page6');
        if (btnPage6) {
            btnPage6.addEventListener('click', () => this.handlePage6Click());
        }
        
        const btnPage7 = document.getElementById('btn-page7');
        if (btnPage7) {
            btnPage7.addEventListener('click', () => this.handlePage7Click());
        }
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter') return;
            
            const activeElement = document.activeElement;
            
            if (activeElement && activeElement.classList.contains('cta-button')) {
                e.preventDefault();
                activeElement.click();
                return;
            }
            
            const currentPage = pageTransitions.getCurrentPage();
            const currentPageElement = document.getElementById(currentPage);
            
            if (currentPageElement) {
                const visibleButton = currentPageElement.querySelector('.cta-button:not(.hidden)');
                if (visibleButton) {
                    e.preventDefault();
                    visibleButton.click();
                }
            }
        });
    }
    
    handlePage1Click() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page2', () => {
            const page2Title = document.getElementById('page2Title');
            if (page2Title && CONFIG.pageTitles && CONFIG.pageTitles.page2) {
                page2Title.textContent = CONFIG.pageTitles.page2;
            }
            
            const img = document.getElementById('firstMeetImage');
            if (img && CONFIG.images.firstMeet && CONFIG.images.firstMeet.trim() !== '') {
                img.src = CONFIG.images.firstMeet;
                img.alt = CONFIG.pageTitles.page2 || 'My Cute Princess';
            }
        });
    }
    
    handlePage2Click() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page3', () => {
            this.startTypingMessage();
        });
    }
    
    startTypingMessage() {
        const messageElement = document.getElementById('typingMessage');
        const cursorElement = document.getElementById('typingCursor');
        const btnPage3 = document.getElementById('btn-page3');
        
        const typing = new TypingEffect(messageElement, cursorElement);
        
        setTimeout(() => {
            typing.type(CONFIG.messages.mainMessage, () => {
                if (btnPage3) {
                    btnPage3.classList.remove('hidden');
                    btnPage3.style.animation = 'fadeInUp 1s ease-out forwards';
                }
            });
        }, 500);
    }
    
    handlePage3Click() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page4');
    }
    
    handleCelebrateClick() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page5', () => {
            this.startCountdown();
        });
    }
    
    startCountdown() {
        const countdownContainer = document.getElementById('countdownContainer');
        const countdownNumber = document.getElementById('countdownNumber');
        
        this.countdown = new Countdown(countdownContainer, countdownNumber);
        
        setTimeout(() => {
            this.countdown.start(() => {
                this.showCake();
            });
        }, 500);
    }
    
    showCake() {
        const cakeElement = document.getElementById('birthdayCake');
        const cakeContainer = document.getElementById('cakeContainer');
        const letterContainer = document.getElementById('letterContainer');
        
        if (!cakeElement || !cakeContainer || !letterContainer) {
            console.error('Cake elements not found!');
            return;
        }
        
        this.cakeInteraction = new CakeInteraction(cakeElement, cakeContainer, letterContainer);
        
        setTimeout(() => {
            this.cakeInteraction.show();
        }, 500);
    }
    
    handleLetterClick() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page6', () => {
            const img = document.getElementById('memoryImage');
            if (img && CONFIG.images.finalMemory && CONFIG.images.finalMemory.trim() !== '') {
                img.src = CONFIG.images.finalMemory;
            }
        });
    }
    
    handlePage6Click() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page7', () => {
            this.showFinalMessage();
        });
    }
    
    showFinalMessage() {
        const messageContainer = document.getElementById('finalMessageContent');
        
        if (messageContainer) {
            const paragraphs = CONFIG.messages.finalMessage.split('\n\n');
            
            messageContainer.innerHTML = '';
            
            paragraphs.forEach((para, index) => {
                const p = document.createElement('p');
                p.textContent = para;
                p.style.opacity = '0';
                p.style.animation = `fadeInUp 1s ease-out ${0.5 + index * 0.3}s forwards`;
                messageContainer.appendChild(p);
            });
        }
    }
    
    handlePage7Click() {
        if (pageTransitions.isInTransition()) return;
        
        pageTransitions.goToPage('page8', () => {
            this.showThankYou();
            visualEffects.slowDown();
        });
    }
    
    showThankYou() {
        const messageElement = document.getElementById('thankYouMessage');
        
        if (messageElement) {
            messageElement.textContent = CONFIG.messages.thankYou;
        }
    }
}

const userInteractions = new UserInteractions();