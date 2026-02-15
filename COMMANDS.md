# 📚 WhatsApp Bot Command List

Complete documentation of all available bot commands.

## 📋 Table of Contents

- [Group Management](#-group-management)
- [Downloader](#-downloader)
- [Converter](#-converter)
- [AI & Tools](#-ai--tools)
- [General](#-general)

---

## 👥 Group Management

### !tagall
Tag all group members (admin only).

**Aliases:** `!tag`, `!everyone`

**Usage:**
```
!tagall
!tagall Important announcement!
!tag Meeting at 3 PM
```

**Example Output:**
```
╭─❏ *「 TAG ALL 」*
│
│ *Message:* Important announcement!
│
│ *Total:* 50 members
╰────────────

1. @6281234567890
2. @6289876543210
...
```

**Requirements:** 
- ✅ Group only
- ✅ Admin only

---

### !hidetag
Tag all members invisibly (admin only).

**Aliases:** `!h`, `!ht`

**Usage:**
```
!hidetag Don't forget the meeting today
!h Important info for everyone
```

**Difference from tagall:**
- Tag is not visible in the message body
- More subtle and less intrusive
- All members still receive notification

**Requirements:**
- ✅ Group only
- ✅ Admin only

---

### !groupinfo
View complete group information.

**Aliases:** `!infogroup`, `!infogrup`

**Usage:**
```
!groupinfo
```

**Displayed Information:**
- Group Name
- Group ID
- Group Owner
- Created Date
- Total Members
- Total Admins
- Group Description

**Requirements:**
- ✅ Group only

---

## 📥 Downloader

### !tiktok
Download videos from TikTok without watermark.

**Aliases:** `!tt`, `!ttdl`

**Usage:**
```
!tiktok https://vt.tiktok.com/ZSxxxxx
!tt https://www.tiktok.com/@user/video/xxxxx
```

**Features:**
- Download video without watermark
- Get audio separately
- Video information (views, likes, etc)

**Example Output:**
```
╭─❏ *「 TIKTOK DOWNLOADER 」*
│
│ *Title:* Video Title
│ *Author:* @username
│ *Views:* 1,234,567
│ *Likes:* 12,345
│ *Comments:* 1,234
│ *Shares:* 567
╰────────────
```

---

### !instagram
Download video/reels from Instagram.

**Aliases:** `!ig`, `!igdl`, `!reels`

**Usage:**
```
!instagram https://www.instagram.com/reel/xxxxx
!ig https://www.instagram.com/p/xxxxx
!reels <instagram link>
```

**Support:**
- Instagram Reels
- Instagram Video Post
- Instagram Feed Video

**Note:** Does not support story & private account

---

## 🔄 Converter

### !sticker
Create sticker from image or video.

**Aliases:** `!s`, `!stiker`

**Usage:**

**Normal Sticker:**
```
# Send image with caption:
!sticker

# Or reply to an image with:
!sticker
```

**Sticker with Text:**
```
# Send/reply image with:
!sticker Text to add
!s Hello World
```

**Features:**
- Create sticker from image
- Add custom text
- Auto resize to 512x512
- WebP Format

**Supported Formats:**
- JPG/JPEG
- PNG
- WEBP

---

## 🤖 AI & Tools

### !ai
Chat with AI assistant.

**Aliases:** `!ask`, `!chatgpt`

**Usage:**
```
!ai What is JavaScript?
!ask Explain Node.js
!chatgpt How to learn programming?
```

**Capabilities:**
- Answer general questions
- Help with problem solving
- Provide explanations
- Write code

**Note:** Requires OpenAI API key

---

### !translate
Translate text to another language.

**Aliases:** `!tr`, `!terjemah`

**Usage:**
```
!translate en Hello world
!tr id Hello world
!terjemah es Good morning
```

**Language Codes:**
- `en` - English
- `id` - Indonesian
- `es` - Spanish
- `fr` - French
- `de` - German
- `jp` - Japanese
- `ko` - Korean
- `ar` - Arabic
- `zh` - Chinese

**Features:**
- Auto-detect source language
- Support 100+ languages
- Real-time translation

---

### !calc
Simple calculator.

**Aliases:** `!calculator`, `!hitung`

**Usage:**
```
!calc 5 + 3
!calc 10 * 2
!calc 15 / 3
!calc 2 ** 3
!hitung (5 + 3) * 2
```

**Supported Operators:**
- `+` (add)
- `-` (subtract)
- `*` (multiply)
- `/` (divide)
- `**` (power)
- `%` (modulo)
- `()` (parentheses)

---

## 📰 General

### !menu
Show list of all commands.

**Aliases:** `!help`, `!commands`

**Usage:**
```
!menu
!help
```

**Output:**
Displays all available commands, grouped by category.

---

### !quote
Get random inspirational quote.

**Aliases:** `!quotes`, `!motivasi`

**Usage:**
```
!quote
!motivasi
```

**Source:**
- Quotable API
- Quotes from various figures
- Random every request

---

### !meme
Get random meme from Reddit.

**Aliases:** `!memes`

**Usage:**
```
!meme
```

**Features:**
- Random meme from Reddit
- High quality images
- Various subreddits

---

### !weather
Check weather information for a city.

**Aliases:** `!cuaca`

**Usage:**
```
!weather Jakarta
!cuaca Surabaya
!weather Tokyo
```

**Information:**
- Current temperature
- Feels like temperature
- Min/max temperature
- Humidity
- Wind speed
- Weather description

**Note:** Requires OpenWeatherMap API key

---

### !wiki
Search information on Wikipedia.

**Aliases:** `!wikipedia`

**Usage:**
```
!wiki Albert Einstein
!wikipedia Borobudur Temple
```

**Features:**
- Search Wikipedia Indonesia/English
- Article summary
- Link to full article

---

### !shorturl
Shorten long URLs.

**Aliases:** `!short`, `!tinyurl`

**Usage:**
```
!shorturl https://example.com/very/long/url
!short https://domain.com/path/to/page
```

**Service:** TinyURL

---

## 📊 Command Categories

| Category | Count | Icon |
|----------|-------|------|
| Group Management | 3 | 👥 |
| Downloader | 2 | 📥 |
| Converter | 1 | 🔄 |
| AI & Tools | 3 | 🤖 |
| General | 6 | ⚙️ |
| **Total** | **15** | |

---

## 🎯 Usage Tips

### 1. Prefix
Default prefix is `!`. Can be changed in `config.js`.

### 2. Aliases
Every command has aliases for shortcuts. Example:
- `!tagall` = `!tag` = `!everyone`
- `!sticker` = `!s` = `!stiker`

### 3. Case Sensitive
Commands are not case sensitive:
- `!MENU` = `!menu` = `!MeNu`

### 4. Spaces
Spaces between prefix and command are allowed (but not recommended):
- `!menu` ✅
- `! menu` ✅

### 5. Group Commands
Commands tagged "Group only" cannot be used in private chat.

### 6. Admin Commands
Commands tagged "Admin only" can only be used by group admins.

---

## ⚠️ Limitations

### Rate Limiting
To avoid spam and bans:
- Don't spam commands too quickly
- Wait for a response before sending the next command
- Maximum 10 commands per minute (recommended)

### Download Limits
- TikTok: Video max 5 minutes
- Instagram: Video max 10 MB
- Sticker: Image max 5 MB

### API Limits
Some features use free APIs with limits:
- Weather: 60 calls/minute
- Translate: Unlimited (Google Translate)
- Quote: 180 calls/hour

---

## 🆘 Error Messages

### Common Errors:

| Error | Meaning | Solution |
|-------|---------|----------|
| ⚠️ This command can only be used in groups! | Group only command | Use in a group |
| ⚠️ This command is only for group admin! | Admin required | Ask admin to run it |
| ❌ Invalid URL! | Wrong link format | Check link again |
| ⏳ Please wait... | Processing | Wait for response |
| ❌ An error occurred! | Error during process | Try again/contact owner |

---

## 🔮 Coming Soon

Planned features:
- [ ] !youtube - Download YouTube video
- [ ] !spotify - Download Spotify track
- [ ] !twitter - Download Twitter video
- [ ] !play - Play audio in group
- [ ] !lyrics - Search song lyrics
- [ ] !image - AI image generator
- [ ] !qr - Generate QR code
- [ ] !ocr - Extract text from image

---

## 📞 Support

Need help?
1. Type `!menu` to see all commands
2. Contact owner (see `!menu`)
3. Read full documentation in README.md

---

**Last Updated:** February 2026
**Total Commands:** 15
**Bot Version:** 1.0.0
