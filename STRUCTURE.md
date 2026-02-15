# 📁 WhatsApp Bot Project Structure

Complete documentation of the folder and file structure in this project.

## 🌳 Tree Structure

```
whatsapp-bot/
│
├── 📁 commands/                    # Folder containing all bot commands
│   ├── ai.js                      # AI chat command
│   ├── calc.js                    # Calculator command
│   ├── groupinfo.js               # Group info command
│   ├── hidetag.js                 # Hide tag command (admin only)
│   ├── instagram.js               # Instagram download command
│   ├── meme.js                    # Random meme command
│   ├── menu.js                    # Menu/help command
│   ├── quote.js                   # Inspirational quote command
│   ├── shorturl.js                # URL shortener command
│   ├── sticker.js                 # Sticker maker command
│   ├── tagall.js                  # Tag all command (admin only)
│   ├── tiktok.js                  # TikTok download command
│   ├── translate.js               # Text translation command
│   ├── weather.js                 # Weather info command
│   └── wiki.js                    # Wikipedia search command
│
├── 📁 scrapers/                    # Folder containing scrapers/downloaders
│   ├── tiktok.js                  # TikTok video scraper
│   └── instagram.js               # Instagram video scraper
│
├── 📁 utils/                       # Folder containing utility functions
│   ├── helper.js                  # General helper functions
│   └── sticker.js                 # Sticker processor functions
│
├── 📁 auth_info/                   # WhatsApp session (auto-generated)
│   └── creds.json                 # Credentials file
│
├── 📄 config.js                    # Bot configuration
├── 📄 index.js                     # Main bot file
├── 📄 package.json                 # Dependencies & scripts
│
├── 📄 README.md                    # Main documentation
├── 📄 INSTALLATION.md              # Installation guide
├── 📄 STRUCTURE.md                 # Structure documentation (this file)
│
├── 📄 .gitignore                   # Git ignore file
├── 📄 .env.example                 # Environment variables template
│
└── 📄 baileys_store.json           # Data store (auto-generated)
```

## 📝 Detailed Explanation

### 📁 commands/
This folder contains all commands that can be executed by the bot.

#### Command File Format:
```javascript
export default {
    name: 'commandname',           // Main command name
    aliases: ['alias1', 'alias2'], // Command aliases/shortcuts
    description: 'Description',    // Command explanation
    category: 'category',          // Command category
    usage: '!command <args>',      // Usage
    adminOnly: false,              // Group admin only?
    groupOnly: false,              // Group only?
    
    execute: async (sock, msg, args) => {
        // Command logic here
    }
};
```

#### Command Categories:
- **group** - Group management commands
- **downloader** - Media download commands
- **converter** - File conversion commands
- **ai** - AI-based commands
- **general** - General commands

### 📁 scrapers/
This folder contains modules for scraping/downloading from various platforms.

#### tiktok.js
- `tiktokDownloader(url)` - Download TikTok video
- `tiktokSearch(query)` - Search TikTok video

#### instagram.js
- `instagramDownloader(url)` - Download Instagram video/reels
- `instagramStoryDownloader(username)` - Download Instagram story

### 📁 utils/
This folder contains helper functions used throughout the bot.

#### helper.js
```javascript
// Available functions:
formatTime(time)              // Format timestamp
formatBytes(bytes)            // Format file size
sleep(ms)                     // Delay function
randomElement(array)          // Random element from array
isAdmin(sock, chatId, userId) // Check group admin
isBotAdmin(sock, chatId)      // Check if bot is admin
getGroupMembers(sock, chatId) // Get group members
parseMention(text)            // Parse mention
formatPhoneNumber(number)     // Format WA number
generateRandomString(length)  // Generate random string
```

#### sticker.js
```javascript
// Available functions:
createSticker(buffer, options)           // Create normal sticker
createStickerWithText(buffer, text, opt) // Create sticker + text
videoToSticker(videoBuffer, options)     // Video to sticker
```

### 📄 Important Files

#### config.js
Main bot configuration file:
```javascript
- botName         // Bot name
- ownerNumber     // Owner number
- ownerName       // Owner name
- prefix          // Command prefix
- timezone        // Timezone
- maxDownloadSize // Download limit
- messages        // Bot messages
```

#### index.js
Main file that runs the bot:
- Connection handler
- Message handler
- Command loader
- Event listeners
- Error handling

#### package.json
Project information and dependencies:
```json
{
  "scripts": {
    "start": "node index.js",     // Run bot
    "dev": "nodemon index.js"     // Run with auto-reload
  },
  "dependencies": {
    "@whiskeysockets/baileys": "WhatsApp Web API",
    "axios": "HTTP client",
    "sharp": "Image processing",
    // ... and others
  }
}
```

## 🔄 Bot Workflow

```
1. Bot Start (index.js)
   ↓
2. Load Commands from commands/ folder
   ↓
3. Connect to WhatsApp (scan QR)
   ↓
4. Listen for messages
   ↓
5. Parse command & args
   ↓
6. Execute command from commands/
   ↓
7. Use scrapers/ or utils/ if needed
   ↓
8. Send response to user
```

## 📦 Main Dependencies

| Package | Function |
|---------|----------|
| @whiskeysockets/baileys | WhatsApp Web API |
| axios | HTTP requests |
| sharp | Image processing |
| chalk | Console colors |
| pino | Logger |
| moment-timezone | Date/time handling |
| qrcode-terminal | Display QR code |

## 🎨 Adding New Commands

### Steps:

1. **Create new file** in `commands/` folder
   ```bash
   touch commands/mycommand.js
   ```

2. **Copy command template:**
   ```javascript
   import config from '../config.js';
   
   export default {
       name: 'mycommand',
       aliases: ['mc'],
       description: 'My command',
       category: 'general',
       usage: '!mycommand',
       
       execute: async (sock, msg, args) => {
           try {
               const chatId = msg.key.remoteJid;
               
               await sock.sendMessage(chatId, { 
                   text: 'Hello from my command!' 
               });
               
           } catch (error) {
               console.error('Error:', error);
           }
       }
   };
   ```

3. **Restart bot** - The command will strictly load automatically!

## 🔍 Debugging

### Log Files Location:
- Console output (stdout/stderr)
- PM2 logs: `~/.pm2/logs/`

### Common Issues:

1. **Command not working:**
   - Check if filename ends with `.js`
   - Check `export default`
   - Check console for errors

2. **Module not found:**
   - Run `npm install`
   - Check import path

3. **Bot disconnect:**
   - Check internet connection
   - Check session in `auth_info/`

## 📊 Monitoring

### File sizes to monitor:
```
auth_info/        # ~2-5 MB
baileys_store.json # ~1-10 MB (depending on usage)
node_modules/     # ~100-200 MB
```

### Cleanup commands:
```bash
# Clear store
rm baileys_store.json

# Clear session (bot will logout)
rm -rf auth_info/

# Clear logs
pm2 flush
```

## 🚀 Best Practices

1. **Naming Convention:**
   - Command files: `lowercase.js`
   - Helper functions: `camelCase`
   - Constants: `UPPER_CASE`

2. **Error Handling:**
   - Always use try-catch
   - Log errors to console
   - Send friendly message to user

3. **Code Organization:**
   - One command = one file
   - Helper functions in utils/
   - API calls in scrapers/

4. **Performance:**
   - Avoid blocking operations
   - Use async/await
   - Cleanup resources

## 📚 Resources

- [Baileys Documentation](https://github.com/WhiskeySockets/Baileys)
- [Node.js Documentation](https://nodejs.org/docs/)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

---

Happy coding! 💻✨
