import makeWASocket, {
    DisconnectReason,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore
} from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import pino from 'pino';
import chalk from 'chalk';
import { readdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config.js';
import qrcode from "qrcode-terminal";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Logger
const logger = pino({ 
    level: 'silent',
    timestamp: () => `,"time":"${new Date().toISOString()}"` 
});


// Load all commands
const commands = new Map();
const commandsPath = path.join(__dirname, 'commands');

async function loadCommands() {
    const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = (await import(`file://${filePath}`)).default;
        
        if (command.name) {
            commands.set(command.name, command);
            
            // Load aliases
            if (command.aliases && Array.isArray(command.aliases)) {
                command.aliases.forEach(alias => {
                    commands.set(alias, command);
                });
            }
            
            console.log(chalk.green('✓'), `Command loaded: ${command.name}`);
        }
    }
    
    console.log(chalk.blue('\nTotal commands loaded:'), commands.size);
}

// Main function
async function startBot() {
    console.log(chalk.cyan(`
╔═══════════════════════════════╗
║     WhatsApp Bot Starting     ║
╚═══════════════════════════════╝
    `));
    
    // Load commands
    await loadCommands();
    
    // Auth state
    const { state, saveCreds } = await useMultiFileAuthState('./auth_info');
    
    // Fetch latest baileys version
    const { version, isLatest } = await fetchLatestBaileysVersion();
    console.log(chalk.yellow(`Using WA v${version.join('.')}, isLatest: ${isLatest}`));
    
    // Create socket
    const sock = makeWASocket({
        version,
        logger,
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, logger)
        },
        browser: ['Bot WhatsApp', 'Chrome', '3.0'],
        markOnlineOnConnect: true,
        generateHighQualityLinkPreview: true,
        getMessage: async () => undefined
    });
    
    
    // Connection update
    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log(chalk.yellow("\nScan QR Below:\n"));
            qrcode.generate(qr, {small: true});
        }
        
        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect?.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
            
            console.log(chalk.red('Connection closed due to'), lastDisconnect?.error, 
                chalk.yellow('Reconnecting:'), shouldReconnect);
            
            if (shouldReconnect) {
                startBot();
            }
        } else if (connection === 'open') {
            console.log(chalk.green('✓ Connected successfully!'));
            console.log(chalk.cyan('Bot is ready to receive messages\n'));
        }
    });
    
    // Credentials update
    sock.ev.on('creds.update', saveCreds);
    
    // Messages handler
    sock.ev.on('messages.upsert', async ({ messages, type }) => {
        try {
            if (type !== 'notify') return;
            
            const msg = messages[0];
            if (!msg.message) return;
            
            // Ignore messages from bot itself
            if (msg.key.fromMe) return;
            
            // Get message content
            const messageType = Object.keys(msg.message)[0];
            const messageContent = msg.message[messageType];
            
            // Get text from message
            let text = '';
            if (messageType === 'conversation') {
                text = msg.message.conversation;
            } else if (messageType === 'extendedTextMessage') {
                text = msg.message.extendedTextMessage.text;
            } else if (messageType === 'imageMessage' && msg.message.imageMessage.caption) {
                text = msg.message.imageMessage.caption;
            } else if (messageType === 'videoMessage' && msg.message.videoMessage.caption) {
                text = msg.message.videoMessage.caption;
            }
            
            // Check if message starts with prefix
            if (!text.startsWith(config.prefix)) return;
            
            // Parse command and args
            const args = text.slice(config.prefix.length).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();
            
            // Get command
            const command = commands.get(commandName);
            if (!command) return;
            
            // Log command usage
            const sender = msg.key.remoteJid;
            const senderName = msg.pushName || 'Unknown';
            console.log(chalk.blue('[CMD]'), chalk.green(commandName), 
                chalk.yellow('from'), chalk.cyan(senderName), 
                chalk.yellow('in'), chalk.magenta(sender));
            
            // Check if command is group only
            if (command.groupOnly && !sender.endsWith('@g.us')) {
                return await sock.sendMessage(sender, { 
                    text: config.messages.onlyGroup 
                });
            }
            
            // Execute command
            try {
                await command.execute(sock, msg, args);
            } catch (error) {
                console.error(chalk.red('Error executing command:'), error);
                await sock.sendMessage(sender, { 
                    text: '❌ Terjadi kesalahan saat menjalankan command!' 
                });
            }
            
        } catch (error) {
            console.error(chalk.red('Error in message handler:'), error);
        }
    });
    
    // Group participants update
    sock.ev.on('group-participants.update', async ({ id, participants, action }) => {
        try {
            const metadata = await sock.groupMetadata(id);
            
            for (const participant of participants) {
                if (action === 'add') {
                    const welcomeMessage = `👋 Selamat datang @${participant.split('@')[0]}!\n\nSelamat bergabung di *${metadata.subject}*`;
                    
                    await sock.sendMessage(id, {
                        text: welcomeMessage,
                        mentions: [participant]
                    });
                } else if (action === 'remove') {
                    const goodbyeMessage = `👋 Selamat tinggal @${participant.split('@')[0]}!`;
                    
                    await sock.sendMessage(id, {
                        text: goodbyeMessage,
                        mentions: [participant]
                    });
                }
            }
        } catch (error) {
            console.error('Error handling group update:', error);
        }
    });
    
    return sock;
}

// Start bot
startBot().catch(err => {
    console.error(chalk.red('Fatal error:'), err);
    process.exit(1);
});

// Handle process termination
process.on('SIGINT', () => {
    console.log(chalk.yellow('\nShutting down bot...'));
    process.exit(0);
});
