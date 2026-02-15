import config from '../config.js';
import { isAdmin, getGroupMembers } from '../utils/helper.js';

export default {
    name: 'tagall',
    aliases: ['tag', 'everyone'],
    description: 'Tag semua member grup (khusus admin)',
    category: 'group',
    usage: '!tagall <pesan>',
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
            
            // Create message with all member mention
            const message = args.join(' ') || 'Perhatian semua!';
            let text = `╭─❏ *「 TAG ALL 」*\n│\n`;
            text += `│ *Pesan:* ${message}\n│\n`;
            text += `│ *Total:* ${members.length} member\n`;
            text += `╰────────────\n\n`;
            
            // Add mention
            members.forEach((member, index) => {
                text += `${index + 1}. @${member.split('@')[0]}\n`;
            });
            
            await sock.sendMessage(chatId, {
                text: text,
                mentions: members
            });
            
        } catch (error) {
            console.error('Error tagall command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
