import config from '../config.js';
import { instagramDownloader } from '../scrapers/instagram.js';
import axios from 'axios';

export default {
    name: 'instagram',
    aliases: ['ig', 'igdl', 'reels'],
    description: 'Download video/reels dari Instagram',
    category: 'downloader',
    usage: '!instagram <url>',
    
    execute: async (sock, msg, args) => {
        const chatId = msg.key.remoteJid;

        try {
            if (!args.length) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan URL Instagram!\n\nContoh: !instagram https://www.instagram.com/reel/xxxxx' 
                });
            }

            const url = args[0];

            if (!/^https?:\/\/(www\.)?instagram\.com/.test(url)) {
                return await sock.sendMessage(chatId, { 
                    text: config.messages.invalidUrl 
                });
            }

            await sock.sendPresenceUpdate('composing', chatId);
            await sock.sendMessage(chatId, { text: config.messages.wait });

            const result = await instagramDownloader(url);

            if (!result?.status) {
                return await sock.sendMessage(chatId, { 
                    text: `❌ Gagal download!\n${result?.message || 'Unknown error'}` 
                });
            }

            if (!result.downloads || !result.downloads.length) {
                return await sock.sendMessage(chatId, {
                    text: '❌ Tidak menemukan media dari link tersebut.'
                });
            }

            const media = result.downloads[0];
            const downloadLink = media.link || result.url;

            if (!downloadLink) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Link download tidak ditemukan!' 
                });
            }

            const response = await axios.get(downloadLink, {
                responseType: 'arraybuffer',
                timeout: 60000,
                maxContentLength: 100 * 1024 * 1024,
                validateStatus: s => s === 200,
                headers: { 'User-Agent': 'Mozilla/5.0' }
            });

            const sizeMB = response.data.length / (1024 * 1024);
            if (sizeMB > 64) {
                return await sock.sendMessage(chatId, {
                    text: `❌ File terlalu besar (${sizeMB.toFixed(1)}MB).`
                });
            }

            let caption = `╭─❏ *「 INSTAGRAM DOWNLOADER 」*\n`;
            caption += `│\n`;
            caption += `│ *Quality:* ${media.quality || 'HD'}\n`;
            caption += `╰────────────\n\n`;
            caption += `_Powered by ${config.botName}_`;

            const buffer = Buffer.from(response.data);
            const isVideo = downloadLink.includes('.mp4');

            if (isVideo) {
                await sock.sendMessage(chatId, {
                    video: buffer,
                    caption,
                    mimetype: 'video/mp4'
                });
            } else {
                await sock.sendMessage(chatId, {
                    image: buffer,
                    caption
                });
            }

        } catch (error) {
            console.error('Error instagram command:', error?.response?.data || error);

            await sock.sendMessage(chatId, { 
                text: '❌ Terjadi kesalahan saat memproses Instagram.' 
            });
        }
    }
};
