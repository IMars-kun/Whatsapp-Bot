/**
 * EXAMPLE CUSTOM COMMAND
 * 
 * File ini adalah template untuk membuat command baru.
 * Copy file ini dan modifikasi sesuai kebutuhan.
 * 
 * Lokasi: commands/example.js (rename sesuai nama command)
 */

import config from '../config.js';

export default {
    // Nama command utama (required)
    name: 'example',
    
    // Aliases/shortcut untuk command (optional)
    aliases: ['ex', 'contoh'],
    
    // Deskripsi command (recommended)
    description: 'Ini adalah contoh command',
    
    // Kategori command (recommended)
    // Options: 'group', 'downloader', 'converter', 'ai', 'general'
    category: 'general',
    
    // Cara penggunaan (recommended)
    usage: '!example <argument>',
    
    // Apakah command hanya untuk admin? (optional, default: false)
    adminOnly: false,
    
    // Apakah command hanya untuk grup? (optional, default: false)
    groupOnly: false,
    
    // Fungsi yang dijalankan saat command dipanggil (required)
    execute: async (sock, msg, args) => {
        try {
            // Get chat ID
            const chatId = msg.key.remoteJid;
            
            // Get sender info
            const sender = msg.key.participant || msg.key.remoteJid;
            const senderName = msg.pushName || 'Unknown';
            
            // Check if in group
            const isGroup = chatId.endsWith('@g.us');
            
            // Example: Validasi argumen
            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan argumen!\n\nContoh: !example test' 
                });
            }
            
            // Example: Send loading message
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Example: Process argumen
            const input = args.join(' ');
            
            // === YOUR LOGIC HERE ===
            // Tambahkan logic command di sini
            
            // Example: Simple response
            const response = `Hello ${senderName}!\nYou said: ${input}`;
            
            // Example: Formatted response
            let text = `╭─❏ *「 EXAMPLE COMMAND 」*\n`;
            text += `│\n`;
            text += `│ *Input:* ${input}\n`;
            text += `│ *From:* ${senderName}\n`;
            text += `│ *Type:* ${isGroup ? 'Group' : 'Private'}\n`;
            text += `╰────────────`;
            
            // Send response
            await sock.sendMessage(chatId, { 
                text: text 
            });
            
            // Example: Send with mention
            // await sock.sendMessage(chatId, {
            //     text: `Hello @${sender.split('@')[0]}!`,
            //     mentions: [sender]
            // });
            
            // Example: Send image
            // await sock.sendMessage(chatId, {
            //     image: imageBuffer,
            //     caption: 'Image caption'
            // });
            
            // Example: Send video
            // await sock.sendMessage(chatId, {
            //     video: videoBuffer,
            //     caption: 'Video caption',
            //     mimetype: 'video/mp4'
            // });
            
            // Example: Send audio
            // await sock.sendMessage(chatId, {
            //     audio: audioBuffer,
            //     mimetype: 'audio/mpeg',
            //     ptt: false // true untuk voice note
            // });
            
            // Example: Send sticker
            // await sock.sendMessage(chatId, {
            //     sticker: stickerBuffer
            // });
            
            // Example: Send document
            // await sock.sendMessage(chatId, {
            //     document: documentBuffer,
            //     mimetype: 'application/pdf',
            //     fileName: 'document.pdf'
            // });
            
            // Example: Reply to message
            // await sock.sendMessage(chatId, {
            //     text: 'Reply text'
            // }, {
            //     quoted: msg
            // });
            
        } catch (error) {
            // Error handling
            console.error('Error example command:', error);
            
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};

/**
 * TIPS:
 * 
 * 1. Import modules yang dibutuhkan di bagian atas
 *    import axios from 'axios';
 *    import { helper } from '../utils/helper.js';
 * 
 * 2. Gunakan try-catch untuk error handling
 * 
 * 3. Validasi input dari user
 * 
 * 4. Berikan feedback ke user (loading, success, error)
 * 
 * 5. Test command di grup test dulu
 * 
 * 6. Tambahkan console.log untuk debugging
 *    console.log('Debug:', variable);
 * 
 * 7. Ikuti naming convention:
 *    - Command name: lowercase
 *    - Function: camelCase
 *    - Constant: UPPER_CASE
 * 
 * 8. Gunakan helper functions dari utils/helper.js
 * 
 * 9. Dokumentasikan command di COMMANDS.md
 * 
 * 10. Update README.md jika perlu
 */

/**
 * COMMON PATTERNS:
 * 
 * // Check if user is admin
 * import { isAdmin } from '../utils/helper.js';
 * const userIsAdmin = await isAdmin(sock, chatId, sender);
 * 
 * // Get all group members
 * import { getGroupMembers } from '../utils/helper.js';
 * const members = await getGroupMembers(sock, chatId);
 * 
 * // Download media from message
 * import { downloadMediaMessage } from '@whiskeysockets/baileys';
 * const buffer = await downloadMediaMessage(msg, 'buffer');
 * 
 * // HTTP request
 * import axios from 'axios';
 * const response = await axios.get('https://api.example.com');
 * 
 * // Sleep/delay
 * import { sleep } from '../utils/helper.js';
 * await sleep(1000); // 1 second
 */
