import sharp from 'sharp';
import { readFile, writeFile, unlink } from 'fs/promises';
import path from 'path';
import { generateRandomString } from '../utils/helper.js';

export const createSticker = async (buffer, options = {}) => {
    try {
        const {
            pack = 'Bot Sticker',
            author = 'WhatsApp Bot',
            keepScale = true,
            cropPosition = 'center'
        } = options;

        // Process image with sharp
        let image = sharp(buffer);
        const metadata = await image.metadata();

        // Resize for WhatsApp sticker size (512x512)
        if (keepScale) {
            image = image.resize(512, 512, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            });
        } else {
            image = image.resize(512, 512, {
                fit: 'cover',
                position: cropPosition
            });
        }

        // Convert to WebP with metadata
        const webpBuffer = await image
            .webp({ quality: 90 })
            .toBuffer();

        return {
            status: true,
            buffer: webpBuffer,
            size: webpBuffer.length
        };
    } catch (error) {
        console.error('Error creating sticker:', error.message);
        return {
            status: false,
            message: error.message
        };
    }
};

export const createStickerWithText = async (buffer, text, options = {}) => {
    try {
        const {
            fontSize = 40,
            fontColor = 'white',
            backgroundColor = 'black',
            position = 'bottom', // top, center, bottom
            pack = 'Bot Sticker',
            author = 'WhatsApp Bot'
        } = options;

        // Create base sticker first
        let image = sharp(buffer);
        const metadata = await image.metadata();

        // Resize to 512x512
        image = await image
            .resize(512, 512, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .toBuffer();

        // Create text overlay using SVG
        const textHeight = fontSize + 20;
        let svgY;
        
        switch(position) {
            case 'top':
                svgY = 10;
                break;
            case 'center':
                svgY = (512 - textHeight) / 2;
                break;
            case 'bottom':
            default:
                svgY = 512 - textHeight - 10;
        }

        const textSvg = `
            <svg width="512" height="512">
                <style>
                    .text { 
                        fill: ${fontColor}; 
                        font-size: ${fontSize}px; 
                        font-family: Arial, sans-serif; 
                        font-weight: bold;
                        text-anchor: middle;
                    }
                    .background {
                        fill: ${backgroundColor};
                        opacity: 0.7;
                    }
                </style>
                <rect class="background" x="0" y="${svgY}" width="512" height="${textHeight}" rx="10"/>
                <text class="text" x="256" y="${svgY + fontSize + 5}" text-anchor="middle">
                    ${text}
                </text>
            </svg>
        `;

        // Composite text ke image
        const finalImage = await sharp(image)
            .composite([{
                input: Buffer.from(textSvg),
                top: 0,
                left: 0
            }])
            .webp({ quality: 90 })
            .toBuffer();

        return {
            status: true,
            buffer: finalImage,
            size: finalImage.length
        };
    } catch (error) {
        console.error('Error creating sticker with text:', error.message);
        return {
            status: false,
            message: error.message
        };
    }
};

export const videoToSticker = async (videoBuffer, options = {}) => {
    try {
        // Convert video to animated sticker (WebP animated)
        // Note: For animated sticker need ffmpeg
        const { duration = 5 } = options;
        
        // Simple implementation - extract first frame as sticker
        // For full animated sticker, need ffmpeg integration
        
        const tempPath = path.join('/tmp', `video_${generateRandomString(10)}.mp4`);
        const outputPath = path.join('/tmp', `sticker_${generateRandomString(10)}.webp`);
        
        await writeFile(tempPath, videoBuffer);
        
        // Use sharp to extract first frame
        // Or use ffmpeg for animated sticker
        
        // Cleanup
        await unlink(tempPath);
        
        return {
            status: false,
            message: 'Video sticker memerlukan ffmpeg. Gunakan gambar untuk sticker.'
        };
    } catch (error) {
        console.error('Error video to sticker:', error.message);
        return {
            status: false,
            message: error.message
        };
    }
};
