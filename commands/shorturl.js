import config from '../config.js';
import axios from 'axios';

export default {
    name: 'shorturl',
    aliases: ['short', 'tinyurl'],
    description: 'Perpendek URL panjang',
    category: 'general',
    usage: '!shorturl <url>',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan URL yang ingin diperpendek!\n\nContoh: !shorturl https://example.com/very/long/url' 
                });
            }
            
            const url = args[0];
            
            // URL Validation
            try {
                new URL(url);
            } catch {
                return await sock.sendMessage(chatId, { 
                    text: '❌ URL tidak valid!' 
                });
            }
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Use TinyURL API
            const response = await axios.get(`https://tinyurl.com/api-create.php`, {
                params: {
                    url: url
                }
            });
            
            const shortUrl = response.data;
            
            let text = `╭─❏ *「 URL SHORTENER 」*\n`;
            text += `│\n`;
            text += `│ *Original URL:*\n`;
            text += `│ ${url}\n`;
            text += `│\n`;
            text += `│ *Short URL:*\n`;
            text += `│ ${shortUrl}\n`;
            text += `╰────────────`;
            
            await sock.sendMessage(chatId, { 
                text: text 
            });
            
        } catch (error) {
            console.error('Error shorturl command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
