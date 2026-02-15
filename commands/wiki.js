import config from '../config.js';
import axios from 'axios';

export default {
    name: 'wiki',
    aliases: ['wikipedia'],
    description: 'Cari informasi di Wikipedia',
    category: 'general',
    usage: '!wiki <query>',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan kata kunci pencarian!\n\nContoh: !wiki Albert Einstein' 
                });
            }
            
            const query = args.join(' ');
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Search Wikipedia
            const searchResponse = await axios.get('https://id.wikipedia.org/w/api.php', {
                params: {
                    action: 'query',
                    list: 'search',
                    srsearch: query,
                    format: 'json',
                    srlimit: 1
                }
            });
            
            const searchResults = searchResponse.data.query.search;
            
            if (searchResults.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: `❌ Tidak ditemukan hasil untuk "${query}"` 
                });
            }
            
            const pageId = searchResults[0].pageid;
            
            // Get page content
            const contentResponse = await axios.get('https://id.wikipedia.org/w/api.php', {
                params: {
                    action: 'query',
                    prop: 'extracts',
                    exintro: true,
                    explaintext: true,
                    pageids: pageId,
                    format: 'json'
                }
            });
            
            const page = contentResponse.data.query.pages[pageId];
            let extract = page.extract;
            
            // Cut if too long
            if (extract.length > 1000) {
                extract = extract.substring(0, 1000) + '...';
            }
            
            let text = `╭─❏ *「 WIKIPEDIA 」*\n`;
            text += `│\n`;
            text += `│ *Judul:* ${page.title}\n`;
            text += `│\n`;
            text += `│ ${extract}\n`;
            text += `│\n`;
            text += `│ *Link:* https://id.wikipedia.org/?curid=${pageId}\n`;
            text += `╰────────────`;
            
            await sock.sendMessage(chatId, { 
                text: text 
            });
            
        } catch (error) {
            console.error('Error wiki command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
