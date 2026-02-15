import config from '../config.js';
import { tiktokDownloader } from '../scrapers/tiktok.js';
import axios from 'axios';

export default {
    name: 'tiktok',
    aliases: ['tt', 'ttdl'],
    description: 'Download video dari TikTok',
    category: 'downloader',
    usage: '!tiktok <url>',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            // Validasi URL
            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan URL TikTok!\n\nContoh: !tiktok https://vt.tiktok.com/xxxxx' 
                });
            }
            
            const url = args[0];
            
            if (!url.match(/tiktok\.com/gi)) {
                return await sock.sendMessage(chatId, { 
                    text: config.messages.invalidUrl 
                });
            }
            
            // Kirim pesan loading
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Download video
            const result = await tiktokDownloader(url);
            
            if (!result.status) {
                return await sock.sendMessage(chatId, { 
                    text: `❌ Gagal download video!\n\nError: ${result.message}` 
                });
            }
            
            // Buat caption
            let caption = `╭─❏ *「 TIKTOK DOWNLOADER 」*\n`;
            caption += `│\n`;
            caption += `│ *Judul:* ${result.title}\n`;
            caption += `│ *Author:* ${result.author}\n`;
            caption += `│ *Views:* ${result.stats.views.toLocaleString()}\n`;
            caption += `│ *Likes:* ${result.stats.likes.toLocaleString()}\n`;
            caption += `│ *Comments:* ${result.stats.comments.toLocaleString()}\n`;
            caption += `│ *Shares:* ${result.stats.shares.toLocaleString()}\n`;
            caption += `╰────────────\n\n`;
            caption += `_Powered by ${config.botName}_`;
            
            // Download video file
            const videoResponse = await axios.get(result.video, {
                responseType: 'arraybuffer'
            });
            
            // Kirim video
            await sock.sendMessage(chatId, {
                video: Buffer.from(videoResponse.data),
                caption: caption,
                mimetype: 'video/mp4'
            });
            
            // Kirim audio jika ada
            if (result.music) {
                try {
                    const audioResponse = await axios.get(result.music, {
                        responseType: 'arraybuffer'
                    });
                    
                    await sock.sendMessage(chatId, {
                        audio: Buffer.from(audioResponse.data),
                        mimetype: 'audio/mpeg',
                        ptt: false
                    });
                } catch (error) {
                    console.log('Audio tidak tersedia');
                }
            }
            
        } catch (error) {
            console.error('Error tiktok command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
