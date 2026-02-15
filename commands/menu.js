import config from '../config.js';
import { readdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    name: 'menu',
    aliases: ['help', 'commands'],
    description: 'Tampilkan menu bot',
    category: 'general',
    usage: '!menu',
    
    execute: async (sock, msg) => {
        try {
            const chatId = msg.key.remoteJid;
            const senderName = msg.pushName || "User";

            // Load all commands
            const commandFiles = readdirSync(__dirname).filter(file => 
                file.endsWith('.js') && file !== 'menu.js' && file !== 'EXAMPLE_COMMAND_TEMPLATE.js'
            );
            
            const commands = [];
            for (const file of commandFiles) {
                const command = (await import(`./${file}`)).default;
                commands.push(command);
            }
            
            // Group by category
            const categories = {};
            commands.forEach(cmd => {
                const category = cmd.category || 'other';
                if (!categories[category]) {
                    categories[category] = [];
                }
                categories[category].push(cmd);
            });
            
            // Category Icon
            const categoryIcons = {
                group: '👥',
                downloader: '📥',
                converter: '🔄',
                ai: '🤖',
                general: '⚙️',
                other: '📌'
            };
            
            // Category Name
            const categoryNames = {
                group: 'Group Management',
                downloader: 'Downloader',
                converter: 'Converter',
                ai: 'Artificial Intelligence',
                general: 'General',
                other: 'Other'
            };

            // Header
            let text = `
╭───〔 🤖 *${config.botName.toUpperCase()}* 〕───╮
│ 👋 Hi, *${senderName}*
│ 🚀 WhatsApp Multi-Function Bot
│ ⏰ ${new Date().toLocaleString('id-ID')}
╰────────────────────────────╯

`;

            // Body
            for (const [category, cmds] of Object.entries(categories)) {
                const icon = categoryIcons[category] || '📌';
                const categoryName = categoryNames[category] || category.toUpperCase();
                
                text += `╭──〔 ${icon} *${categoryName}* 〕\n`;
                
                cmds.forEach(cmd => {
                    const aliases = cmd.aliases ? ` (${cmd.aliases.join(', ')})` : '';
                    text += `│ ✦ *${config.prefix}${cmd.name}*${aliases}\n`;
                    if (cmd.description) {
                        text += `│   └ ${cmd.description}\n`;
                    }
                });
                
                text += `╰──────────────\n\n`;
            }

            // Footer
            text += `
╭──〔 📌 *INFO* 〕
│ ⚡ Prefix : ${config.prefix}
│ 👑 Owner  : ${config.ownerName}
│ 📦 Total  : ${commands.length} Commands
╰──────────────

✨ Ketik: *${config.prefix}command*
Contoh: *${config.prefix}ai siapa presiden indonesia*
`;

            await sock.sendMessage(chatId, { text });

        } catch (error) {
            console.error('Error menu command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
