import config from '../config.js';
import axios from 'axios';

export default {
    name: 'quote',
    aliases: ['quotes', 'motivasi'],
    description: 'Dapatkan quote inspiratif random',
    category: 'general',
    usage: '!quote',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Ambil quote dari API
            const response = await axios.get('https://api.quotable.io/random');
            const quote = response.data;
            
            let text = `╭─❏ *「 QUOTE OF THE DAY 」*\n`;
            text += `│\n`;
            text += `│ "${quote.content}"\n`;
            text += `│\n`;
            text += `│ _- ${quote.author}_\n`;
            text += `╰────────────`;
            
            await sock.sendMessage(chatId, { 
                text: text 
            });
            
        } catch (error) {
            console.error('Error quote command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
