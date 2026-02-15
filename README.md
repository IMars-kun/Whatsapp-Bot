# 🤖 WhatsApp Bot Multifunction

A powerful and easy-to-use WhatsApp Bot with various exciting features.

## ✨ Key Features

### 📱 Group Management
- **Tag All** - Tag all group members (admin only)
- **Hide Tag** - Hidden tag for all members (admin only)
- **Group Info** - View complete group information

### 📥 Downloader
- **TikTok Downloader** - Download TikTok videos without watermark
- **Instagram/Reels Downloader** - Download videos and reels from Instagram

### 🔄 Converter
- **Sticker Maker** - Create stickers from images or videos
- **Sticker with Text** - Create stickers with custom text overlay

### 🤖 AI & General
- **AI Chat** - Chat with AI assistant
- **Quote Generator** - Get random inspirational quotes
- **Weather Info** - Check city weather information

### 🎯 Additional Features
- Auto welcome/goodbye for new members
- Customizable command prefix
- Multi-device support
- Auto-saved session

## 📦 Installation

### Prerequisites
- Node.js v18 or newer
- npm or yarn
- FFmpeg (optional, for video features)

### Installation Steps

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Configure the bot in `config.js`:
```javascript
export default {
    botName: 'WhatsApp Bot',
    ownerNumber: '628123456789', // Replace with your number
    ownerName: 'Owner',
    prefix: '!',
    // ... other configurations
};
```

4. (Optional) Configure API keys:
   - OpenWeather API for weather feature
   - OpenAI API for AI chat feature

5. Run the bot:
```bash
npm start
```

OR for development:
```bash
npm run dev
```

6. Scan the QR Code that appears with your WhatsApp

## 📁 Project Structure

```
whatsapp-bot/
├── commands/              # All bot commands
│   ├── tagall.js         # Tag all command
│   ├── hidetag.js        # Hide tag command
│   ├── tiktok.js         # TikTok downloader
│   ├── instagram.js      # Instagram downloader
│   ├── sticker.js        # Sticker maker
│   ├── ai.js             # AI chat
│   ├── quote.js          # Quote generator
│   ├── weather.js        # Weather info
│   ├── groupinfo.js      # Group info
│   └── menu.js           # Menu/help command
│
├── scrapers/             # Scraper modules
│   ├── tiktok.js         # TikTok scraper
│   └── instagram.js      # Instagram scraper
│
├── utils/                # Utility functions
│   ├── helper.js         # General helper functions
│   └── sticker.js        # Sticker processor
│
├── auth_info/            # WhatsApp session (auto-generated)
├── config.js             # Bot configuration
├── index.js              # Main bot file
├── package.json          # Dependencies
└── README.md             # This documentation
```

## 🎮 Usage

### Command Format
```
!<command> [arguments]
```

### Usage Examples

#### Tag All (Admin Only)
```
!tagall Important announcement!
!tag Don't forget the meeting today
```

#### Hide Tag (Admin Only)
```
!hidetag Attention everyone
!h Important info
```

#### Download TikTok
```
!tiktok https://vt.tiktok.com/xxxxx
!tt <tiktok link>
```

#### Download Instagram Reels
```
!instagram https://www.instagram.com/reel/xxxxx
!ig <instagram link>
```

#### Create Sticker
```
# Send image with caption:
!sticker

# Or reply to an image with:
!sticker

# Sticker with text:
!sticker Text here
```

#### AI Chat
```
!ai What is JavaScript?
!ask Explain Node.js
```

#### Random Quote
```
!quote
!motivation
```

#### Check Weather
```
!weather Jakarta
!weather London
```

#### Group Info
```
!groupinfo
```

#### Menu/Help
```
!menu
!help
```

## ⚙️ Advanced Configuration

### Adding New Commands

1. Create a new file in `commands/` folder, e.g. `mycommand.js`:

```javascript
import config from '../config.js';

export default {
    name: 'mycommand',
    aliases: ['mc', 'mycmd'],
    description: 'Command description',
    category: 'general',
    usage: '!mycommand <args>',
    adminOnly: false,     // true if admin only
    groupOnly: false,     // true if group only
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            // Command logic here
            await sock.sendMessage(chatId, { 
                text: 'Hello from new command!' 
            });
            
        } catch (error) {
            console.error('Error mycommand:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Error: ' + error.message 
            });
        }
    }
};
```

2. The command will be automatically loaded when the bot restarts.

### Changing Prefix

Edit `config.js`:
```javascript
prefix: '.',  // Change from '!' to '.'
```

### Adding Owner Number

Edit `config.js`:
```javascript
ownerNumber: '628123456789@s.whatsapp.net',
```

## 🔧 Troubleshooting

### Bot not responding to commands
- Check if prefix is correct
- Check if bot is connected (see console)
- Ensure command is typed correctly

### QR Code not appearing
- Delete `auth_info` folder and restart bot
- Ensure no other session is active

### Error downloading TikTok/Instagram
- API might be down, try again later
- Link might be private or deleted

### Sticker creation failed
- Ensure image is not too large (max 5MB)
- Image format must be supported (JPG, PNG, WEBP)

### "Module not found" Error
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then reinstall

## 🚀 Tips & Tricks

1. **Use nodemon for development:**
   ```bash
   npm run dev
   ```
   Bot will auto-restart on code changes.

2. **Multi-device support:**
   Bot supports multi-device, so it stays active even if the phone is off.

3. **Backup session:**
   Backup `auth_info` folder to save session.

4. **Rate limiting:**
   Don't spam commands too quickly to avoid being banned.

## 📝 TODO / Upcoming Features

- [ ] YouTube downloader
- [ ] Spotify downloader
- [ ] Twitter/X downloader
- [ ] Image AI generator
- [ ] Simple games (quiz, etc)
- [ ] Database for user data
- [ ] Anti-spam protection
- [ ] Auto response
- [ ] Broadcast message
- [ ] Polling feature

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork repository
2. Create new branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Create Pull Request

## ⚠️ Disclaimer

This bot is made for educational and personal use purposes. Use wisely and obey WhatsApp terms of service. The developer is not responsible for any misuse of this bot.

## 📄 License

ISC License - Free to use for personal or commercial projects.

## 🙏 Credits

- [Baileys](https://github.com/WhiskeySockets/Baileys) - WhatsApp Web API
- [Sharp](https://github.com/lovell/sharp) - Image processing
- [Axios](https://github.com/axios/axios) - HTTP client

## 📞 Support

If you have any questions or issues:
- Create an issue on GitHub
- Contact owner (see config.js)

---

**Made with ❤️ using Node.js**

Happy coding! 🚀
