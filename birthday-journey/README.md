# 🎂 Cinematic Birthday Journey

A premium, cinematic, emotional birthday web experience for **Kothai Nachiyar**.

## 🌟 Key Features

✅ **Desktop Scrollable Content** - Page 3 message scrolls smoothly when content is long
✅ **Page 3 Heading** - "Hey My Darling" (customizable)
✅ **Perfect Mobile Support** - No text breaking, fully responsive
✅ **Keyboard Navigation** - Full Enter key support
✅ **Countdown from 10** - Celebration countdown
✅ **Interactive Cake** - Click to make a wish
✅ **Cinematic Animations** - Beautiful particle effects throughout

## 🚀 Quick Start

1. Download all files
2. Edit `js/config.js` to personalize
3. Add images to `assets/images/`
4. Open `index.html`

## ⚙️ Configuration

```javascript
const CONFIG = {
    personName: "Kothai Nachiyar",
    
    pageTitles: {
        page2: "My Cute Princess",
        page3Heading: "Hey My Darling" // Customize this!
    },
    
    messages: {
        mainMessage: `Your long message here...
        
        It will scroll on desktop if too long!`,
        // ... more messages
    }
};