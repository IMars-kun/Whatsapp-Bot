import config from '../config.js';
import axios from 'axios';

export default {
    name: 'ai',
    aliases: ['ask', 'chatgpt'],
    description: 'Chat dengan AI (Groq)',
    category: 'ai',
    usage: '!ai <pertanyaan>',
    
    execute: async (sock, msg, args) => {
        try {
            const chatId = msg.key.remoteJid;

            if (!args.length) {
                return sock.sendMessage(chatId, { 
                    text: '❌ Masukkan pertanyaan!\n\nContoh:\n!ai Apa itu JavaScript?' 
                });
            }

            if (!config.groqKey) {
                return sock.sendMessage(chatId, { 
                    text: '❌ GROQ_API_KEY belum disetting di .env' 
                });
            }

            const question = args.join(' ');

            await sock.sendMessage(chatId, { 
                text: config.messages.wait 
            });

            const response = await axios.post(
                'https://api.groq.com/openai/v1/chat/completions',
                {
                    model: 'llama-3.1-8b-instant',
                    messages: [
                        { role: 'system', content: `Kamu adalah AI WhatsApp bernama Prince Mars.
                        Perkenalkan dirimu sebagai Prince Mars.
                        Gunakan bahasa Indonesia yang santai, sopan, dan membantu.
                        Jika ditanya siapa kamu, jawab:
                        "Saya Prince Mars yang akan selalu membantu menjawab pertanyaan kamu."
                        Jangan menyebut dirimu sebagai ChatGPT atau AI lain.` },
                        { role: 'user', content: question }
                    ],
                    temperature: 0.7,
                    max_tokens: 1024
                },
                {
                    headers: {
                        Authorization: `Bearer ${config.groqKey}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const answer = response.data.choices[0].message.content;

            await sock.sendMessage(chatId, { 
                text: `🤖 *Prince Mars AI*\n\n${answer}` 
            });

        } catch (error) {
            console.error('Groq Error:', error.response?.status, error.response?.data || error.message);

            await sock.sendMessage(msg.key.remoteJid, { 
                text: '❌ Groq Error: ' + (error.response?.data?.error?.message || error.message)
            });
        }
    }
};
