import config from '../config.js';
import { createSticker, createStickerWithText } from '../utils/sticker.js';
import { downloadMediaMessage } from '@whiskeysockets/baileys';

export default {
    name: 'sticker',
    aliases: ['s', 'stiker'],
    description: 'Buat sticker dari gambar/video',
    category: 'converter',
    usage: '!sticker (kirim/reply gambar)\n!sticker <text> (untuk tambah text)',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
            
            // Get media from message
            let buffer;
            let mediaType;
            
            // Check from quoted message
            if (quoted) {
                if (quoted.imageMessage) {
                    buffer = await downloadMediaMessage(
                        { message: { imageMessage: quoted.imageMessage } },
                        'buffer',
                        {},
                        { 
                            logger: console,
                            reuploadRequest: sock.updateMediaMessage
                        }
                    );
                    mediaType = 'image';
                } else if (quoted.videoMessage) {
                    buffer = await downloadMediaMessage(
                        { message: { videoMessage: quoted.videoMessage } },
                        'buffer',
                        {},
                        { 
                            logger: console,
                            reuploadRequest: sock.updateMediaMessage
                        }
                    );
                    mediaType = 'video';
                }
            }
            // Check from current message
            else if (msg.message?.imageMessage) {
                buffer = await downloadMediaMessage(
                    msg,
                    'buffer',
                    {},
                    { 
                        logger: console,
                        reuploadRequest: sock.updateMediaMessage
                    }
                );
                mediaType = 'image';
            } else if (msg.message?.videoMessage) {
                buffer = await downloadMediaMessage(
                    msg,
                    'buffer',
                    {},
                    { 
                        logger: console,
                        reuploadRequest: sock.updateMediaMessage
                    }
                );
                mediaType = 'video';
            }
            
            if (!buffer) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Kirim/reply gambar dengan caption !sticker\n\nUntuk tambah text: !sticker <text>' 
                });
            }
            
            // Send loading message
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            let stickerBuffer;
            
            // Check if there is text to add
            if (args.length > 0 && mediaType === 'image') {
                const text = args.join(' ');
                const result = await createStickerWithText(buffer, text, {
                    pack: config.botName,
                    author: config.ownerName
                });
                
                if (!result.status) {
                    return await sock.sendMessage(chatId, { 
                        text: `❌ Gagal membuat sticker!\n\nError: ${result.message}` 
                    });
                }
                
                stickerBuffer = result.buffer;
            } else {
                // Create normal sticker
                const result = await createSticker(buffer, {
                    pack: config.botName,
                    author: config.ownerName
                });
                
                if (!result.status) {
                    return await sock.sendMessage(chatId, { 
                        text: `❌ Gagal membuat sticker!\n\nError: ${result.message}` 
                    });
                }
                
                stickerBuffer = result.buffer;
            }
            
            // Send sticker
            await sock.sendMessage(chatId, {
                sticker: stickerBuffer
            });
            
        } catch (error) {
            console.error('Error sticker command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
