import axios from 'axios';
import { load } from 'cheerio';

export const tiktokDownloader = async (url) => {
    try {
        // Verify TikTok URL
        if (!url.match(/tiktok\.com/gi)) {
            throw new Error('URL bukan dari TikTok!');
        }

        // Method 1: Using TikTok API (simplified)
        const response = await axios.post('https://www.tikwm.com/api/', {
            url: url,
            hd: 1
        });

        if (response.data.code === 0) {
            const data = response.data.data;
            return {
                status: true,
                title: data.title || 'TikTok Video',
                author: data.author?.nickname || 'Unknown',
                duration: data.duration || 0,
                video: data.play || data.wmplay,
                music: data.music,
                thumbnail: data.cover,
                stats: {
                    views: data.play_count || 0,
                    likes: data.digg_count || 0,
                    comments: data.comment_count || 0,
                    shares: data.share_count || 0
                }
            };
        }

        throw new Error('Gagal mengambil data dari TikTok');
    } catch (error) {
        console.error('Error TikTok downloader:', error.message);
        return {
            status: false,
            message: error.message
        };
    }
};

export const tiktokSearch = async (query) => {
    try {
        const response = await axios.get(`https://www.tikwm.com/api/feed/search`, {
            params: {
                keywords: query,
                count: 10,
                cursor: 0,
                HD: 1
            }
        });

        if (response.data.code === 0) {
            return {
                status: true,
                data: response.data.data.videos.map(v => ({
                    title: v.title,
                    video_id: v.video_id,
                    region: v.region,
                    duration: v.duration,
                    play: v.play,
                    author: v.author.nickname
                }))
            };
        }

        throw new Error('Gagal mencari video TikTok');
    } catch (error) {
        console.error('Error TikTok search:', error.message);
        return {
            status: false,
            message: error.message
        };
    }
};
