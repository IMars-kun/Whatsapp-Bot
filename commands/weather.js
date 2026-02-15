import config from '../config.js';
import axios from 'axios';

export default {
    name: 'weather',
    aliases: ['cuaca'],
    description: 'Cek cuaca suatu kota',
    category: 'general',
    usage: '!weather <nama kota>',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;

            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan nama kota!\n\nContoh: !weather Jakarta' 
                });
            }

            const city = args.join(' ');

            await sock.sendMessage(chatId, { text: config.messages.wait });

            // ================= GEO CODING =================
            const geo = await axios.get('https://nominatim.openstreetmap.org/search', {
                params: {
                    q: city,
                    format: 'json',
                    limit: 1
                },
                headers: {
                    'User-Agent': 'BotWeather/1.0'
                }
            });

            if (!geo.data.length) {
                return sock.sendMessage(chatId, { text: '❌ Kota tidak ditemukan.' });
            }

            const { lat, lon, display_name } = geo.data[0];

            // ================= WEATHER =================
            const weatherRes = await axios.get('https://api.open-meteo.com/v1/forecast', {
                params: {
                    latitude: lat,
                    longitude: lon,
                    current_weather: true,
                    timezone: 'auto'
                }
            });

            const w = weatherRes.data.current_weather;

            let text = `╭─❏ *「 WEATHER INFO 」*\n`;
            text += `│\n`;
            text += `│ *Lokasi:* ${display_name}\n`;
            text += `│ *Suhu:* ${w.temperature}°C\n`;
            text += `│ *Angin:* ${w.windspeed} km/h\n`;
            text += `│ *Arah Angin:* ${w.winddirection}°\n`;
            text += `│ *Waktu:* ${w.time}\n`;
            text += `╰────────────`;

            await sock.sendMessage(chatId, { text });

        } catch (error) {
            console.error('Error weather command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
