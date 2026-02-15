import config from '../config.js';
import axios from 'axios';

export default {
    name: 'meme',
    aliases: ['memes'],
    description: 'Dapatkan meme random',
    category: 'general',
    usage: '!meme',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Get meme from Reddit API
            const response = await axios.get('https://meme-api.com/gimme');
            const meme = response.data;
            
            if (!meme.url) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Gagal mendapatkan meme!' 
                });
            }
            
            // Download image
            const imageResponse = await axios.get(meme.url, {
                responseType: 'arraybuffer'
            });
            
            // Create caption
            let caption = `╭─❏ *「 RANDOM MEME 」*\n`;
            caption += `│\n`;
            caption += `│ *Title:* ${meme.title}\n`;
            caption += `│ *Author:* ${meme.author}\n`;
            caption += `│ *Subreddit:* r/${meme.subreddit}\n`;
            caption += `│ *Upvotes:* ${meme.ups}\n`;
            caption += `╰────────────`;
            
            // Send image
            await sock.sendMessage(chatId, {
                image: Buffer.from(imageResponse.data),
                caption: caption
            });
            
        } catch (error) {
            console.error('Error meme command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
