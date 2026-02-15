import 'dotenv/config'

export default {
    // Info Bot
    botName: process.env.BOT_NAME || 'Prince Mars',
    ownerNumber: process.env.OWNER_NUMBER || '628xxxxxxxxxxx',
    ownerName: process.env.OWNER_NAME || 'Mars-Sama',
    
    // Prefix Command
    prefix: process.env.PREFIX || '!',
    
    // Timezone
    timezone: process.env.TIMEZONE ||'Asia/Jakarta',
    
    // Limit for certain features (optional)
    maxDownloadSize: process.env.MAX_DOWNLOAD_SIZE || 50, // dalam MB
    
    // API Keys
    openaiKey: process.env.OPENAI_API_KEY || '',
    openWeatherMapApiKey: process.env.OPENWEATHERMAP_API_KEY || '',
    geminiKey: process.env.GEMINI_API_KEY || '',
    groqKey: process.env.GROQ_API_KEY || '',

    // Messages
    messages: {
        wait: '⏳ Tunggu sebentar...',
        success: '✅ Berhasil!',
        error: '❌ Terjadi kesalahan!',
        onlyGroup: '⚠️ Perintah ini hanya bisa digunakan di grup!',
        onlyAdmin: '⚠️ Perintah ini hanya untuk admin grup!',
        onlyBotAdmin: '⚠️ Bot harus menjadi admin untuk menggunakan fitur ini!',
        invalidUrl: '❌ URL tidak valid!',
    }
};
