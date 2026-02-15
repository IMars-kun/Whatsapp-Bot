import config from '../config.js';
import { formatTime } from '../utils/helper.js';

export default {
    name: 'groupinfo',
    aliases: ['infogroup', 'infogrup'],
    description: 'Lihat informasi grup',
    category: 'group',
    usage: '!groupinfo',
    groupOnly: true,
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            if (!msg.key.remoteJid.endsWith('@g.us')) {
                return await sock.sendMessage(chatId, { 
                    text: config.messages.onlyGroup 
                });
            }
            
            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });
            
            // Get group metadata
            const groupMetadata = await sock.groupMetadata(chatId);
            
            // Count admins and members
            const admins = groupMetadata.participants.filter(
                p => p.admin === 'admin' || p.admin === 'superadmin'
            ).length;
            
            const members = groupMetadata.participants.length;
            
            // Create info message
            let text = `╭─❏ *「 GROUP INFO 」*\n`;
            text += `│\n`;
            text += `│ *Nama:* ${groupMetadata.subject}\n`;
            text += `│ *ID:* ${groupMetadata.id}\n`;
            text += `│ *Owner:* @${groupMetadata.owner.split('@')[0]}\n`;
            text += `│ *Created:* ${formatTime(groupMetadata.creation * 1000)}\n`;
            text += `│\n`;
            text += `│ *Total Member:* ${members}\n`;
            text += `│ *Admin:* ${admins}\n`;
            text += `│ *Member Biasa:* ${members - admins}\n`;
            text += `│\n`;
            
            if (groupMetadata.desc) {
                text += `│ *Deskripsi:*\n`;
                text += `│ ${groupMetadata.desc}\n`;
                text += `│\n`;
            }
            
            text += `╰────────────`;
            
            // Send with owner mention
            await sock.sendMessage(chatId, {
                text: text,
                mentions: [groupMetadata.owner]
            });
            
        } catch (error) {
            console.error('Error groupinfo command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
