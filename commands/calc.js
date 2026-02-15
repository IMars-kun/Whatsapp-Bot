import config from '../config.js';

export default {
    name: 'calc',
    aliases: ['calculator', 'hitung'],
    description: 'Kalkulator sederhana',
    category: 'general',
    usage: '!calc <operasi>\nContoh: !calc 5 + 3',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;
            
            if (args.length === 0) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Masukkan operasi matematika!\n\nContoh:\n!calc 5 + 3\n!calc 10 * 2\n!calc 15 / 3\n!calc 2 ** 3\n\nOperator:\n+ (tambah)\n- (kurang)\n* (kali)\n/ (bagi)\n** (pangkat)\n% (modulo)' 
                });
            }
            
            const expression = args.join(' ');
            
            // Validate expression for security
            if (!/^[\d\s+\-*/()\.\%\*\*]+$/.test(expression)) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Operasi tidak valid! Gunakan hanya angka dan operator (+, -, *, /, %, **)' 
                });
            }
            
            try {
                // Evaluate expression
                const result = eval(expression);
                
                if (isNaN(result) || !isFinite(result)) {
                    return await sock.sendMessage(chatId, { 
                        text: '❌ Hasil tidak valid!' 
                    });
                }
                
                let text = `╭─❏ *「 CALCULATOR 」*\n`;
                text += `│\n`;
                text += `│ *Operasi:*\n`;
                text += `│ ${expression}\n`;
                text += `│\n`;
                text += `│ *Hasil:*\n`;
                text += `│ ${result}\n`;
                text += `╰────────────`;
                
                await sock.sendMessage(chatId, { 
                    text: text 
                });
                
            } catch (error) {
                return await sock.sendMessage(chatId, { 
                    text: '❌ Operasi matematika tidak valid!' 
                });
            }
            
        } catch (error) {
            console.error('Error calc command:', error);
            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Terjadi kesalahan: ' + error.message 
            });
        }
    }
};
