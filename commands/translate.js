import config from '../config.js';
import axios from 'axios';

export default {
    name: 'translate',
    aliases: ['tr', 'terjemah'],
    description: 'Translate teks ke bahasa lain',
    category: 'general',
    usage: '!translate <kode bahasa> <teks>\nContoh: !translate en Halo dunia',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            if (args.length < 2) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Format salah!\n\nGunakan: !translate <kode> <teks>\n\nContoh:\n!translate en Halo dunia\n!translate id Hello world\n\nKode bahasa:\nen = English\nid = Indonesia\nes = Spanish\nfr = French\nde = German\njp = Japanese\nko = Korean' 
                });
            }
            
            const targetLang = args[0].toLowerCase();
            const text = args.slice(1).join(' ');
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Use Google Translate API (free)
            const response = await axios.get('https://translate.googleapis.com/translate_a/single', {
                params: {
                    client: 'gtx',
                    sl: 'auto',
                    tl: targetLang,
                    dt: 't',
                    q: text
                }
            });
            
            const translated = response.data[0].map(item => item[0]).join('');
            const sourceLang = response.data[2];
            
            let message = `╭─❏ *「 TRANSLATOR 」*\n`;
            message += `│\n`;
            message += `│ *From:* ${sourceLang.toUpperCase()}\n`;
            message += `│ *To:* ${targetLang.toUpperCase()}\n`;
            message += `│\n`;
            message += `│ *Original:*\n`;
            message += `│ ${text}\n`;
            message += `│\n`;
            message += `│ *Translation:*\n`;
            message += `│ ${translated}\n`;
            message += `╰────────────`;
            
            await sock.sendMessage(chatId, { 
                text: message 
            });
            
        } catch (error) {
            console.error('Error translate command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan saat translate!' 
            });
        }
    }
};
