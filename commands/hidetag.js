import config from '../config.js';
import { isAdmin, getGroupMembers } from '../utils/helper.js';

export default {
    name: 'hidetag',
    aliases: ['h', 'ht'],
    description: 'Tag semua member tanpa terlihat (khusus admin)',
    category: 'group',
    usage: '!hidetag <pesan>',
    adminOnly: true,
    groupOnly: true,
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            const senderId = msg.key.participant || msg.key.remoteJid;
            
            // Check if in group
            if (!msg.key.remoteJid.endsWith('@g.us')) {
                return await sock.sendMessage(chatId, { 
                    text: config.messages.onlyGroup 
                });
            }
            
            // Check if user is admin
            const userIsAdmin = await isAdmin(sock, chatId, senderId);
            if (!userIsAdmin) {
                return await sock.sendMessage(chatId, { 
                    text: config.messages.onlyAdmin 
                });
            }
            
            // Get all member
            const members = await getGroupMembers(sock, chatId);
            
            if (members.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Gagal mengambil data member grup!' 
                });
            }
            
            // Create Message
            const message = args.join(' ') || 'Perhatian!';
            
            // send with hidden mention
            await sock.sendMessage(chatId, {
                text: message,
                mentions: members
            });
            
        } catch (error) {
            console.error('Error hidetag command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
