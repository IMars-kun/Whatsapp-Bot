import moment from 'moment-timezone';
import config from '../config.js';

// Time Format
export const formatTime = (time) => {
    return moment(time).tz(config.timezone).format('HH:mm:ss DD/MM/YYYY');
};

// Format bytes to a more readable size
export const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

// Delay/sleep function
export const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

// Random from array
export const randomElement = (array) => {
    return array[Math.floor(Math.random() * array.length)];
};

// Check if user is admin group
export const isAdmin = async (sock, chatId, userId) => {
    try {
        const groupMetadata = await sock.groupMetadata(chatId);
        const admins = groupMetadata.participants
            .filter(p => p.admin === 'admin' || p.admin === 'superadmin')
            .map(p => p.id);
        return admins.includes(userId);
    } catch (error) {
        console.error('Error checking admin:', error);
        return false;
    }
};

// Check if bot is admin group
export const isBotAdmin = async (sock, chatId) => {
    try {
        const groupMetadata = await sock.groupMetadata(chatId);
        const botNumber = sock.user.id.split(':')[0] + '@s.whatsapp.net';
        const admins = groupMetadata.participants
            .filter(p => p.admin === 'admin' || p.admin === 'superadmin')
            .map(p => p.id);
        return admins.includes(botNumber);
    } catch (error) {
        console.error('Error checking bot admin:', error);
        return false;
    }
};

// Get all group members
export const getGroupMembers = async (sock, chatId) => {
    try {
        const groupMetadata = await sock.groupMetadata(chatId);
        return groupMetadata.participants.map(p => p.id);
    } catch (error) {
        console.error('Error getting group members:', error);
        return [];
    }
};

// Parse mention from text
export const parseMention = (text) => {
    return [...text.matchAll(/@(\d+)/g)].map(v => v[1] + '@s.whatsapp.net');
};

// Format WhatsApp number
export const formatPhoneNumber = (number) => {
    let formatted = number.replace(/\D/g, '');
    if (formatted.startsWith('0')) {
        formatted = '62' + formatted.substring(1);
    } else if (!formatted.startsWith('62')) {
        formatted = '62' + formatted;
    }
    return formatted + '@s.whatsapp.net';
};

// Generate random string
export const generateRandomString = (length) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};
