/**
 * CINEMATIC BIRTHDAY JOURNEY — CONFIGURATION
 */

const CONFIG = {
    personName: "Kothai Nachiyar",
    
    pageTitles: {
        page2: "My Cute Princess",
        page3Heading: "Hey My Darling"
    },
    
    messages: {
        introLine1: "Some people become memories.",
        introLine2: "You became a part of my story.",
        
        mainMessage: `There are some people who enter our lives and change everything.

You are one of those people.

From the moment we met, something felt different.

Every conversation, every moment, every memory with you has been special.

Today, as you celebrate another year, I want you to know how much you mean to me.

You bring light into my darkest days.

You make ordinary moments feel extraordinary.

And no matter where life takes us, you will always hold a special place in my heart.`,
        
        letterMessage: `Dear Kothai Nachiyar,

Happy Birthday to the most special person in my life.

Words cannot fully capture what you mean to me, but I hope this journey has shown you even a glimpse of it.

You deserve all the happiness, love, and beautiful moments that life can offer.

May this year bring you closer to all your dreams.

With all my love,
Always.`,
        
        finalMessage: `Every moment with you is a memory I treasure.

Every laugh, every conversation, every silence we've shared.

You've made my world brighter just by being in it.

And I hope that in some small way, I've done the same for you.`,
        
        thankYou: `This birthday may not be celebrated together today...

But I believe the birthdays ahead won't always be this way.

One day, we'll celebrate them together.

Until then, know that you are always in my thoughts.

Happy Birthday, Kothai Nachiyar. 🎂`
    },

    images: {
        firstMeet: "assets/images/first-meet.jpg",
        finalMemory: "assets/images/final-memory.jpg"
     },
    
    audio: {
        enabled: false,
        backgroundMusic: "",
        celebrationSound: ""
    },
    
    timing: {
        typingSpeed: 50,
        typingVariation: 30,
        countdownStart: 10,
        countdownInterval: 1000,
        transitionDuration: 1500
    },
    
    particles: {
        count: 30,
        speed: 20000,
        minSize: 8,
        maxSize: 14
    }
};

Object.freeze(CONFIG);