
import igPackage from 'instagram-url-direct';

export const instagramDownloader = async (url) => {
  try {
    if (!/instagram\.com/.test(url)) {
      throw new Error("URL bukan Instagram");
    }

    // Handle potential import diffs (CJS/ESM interop)
    const instagramGetUrl = igPackage.instagramGetUrl || igPackage;

    if (typeof instagramGetUrl !== 'function') {
        throw new Error("Library instagram-url-direct not loaded correctly");
    }

    const result = await instagramGetUrl(url);
    
    // Result usually looks like: { results_number: x, url_list: [...] }
    if (result.url_list && result.url_list.length > 0) {
       const downloads = result.url_list.map(link => ({
           quality: 'HD', // The library doesn't always specify quality, assume HD
           link: link
       }));

       return {
           status: true,
           downloads: downloads
       };
    } else if (result.media_list && result.media_list.length > 0) {
        // Some versions might use media_list
        const downloads = result.media_list.map(link => ({
            quality: 'HD',
            link: link
        }));
         return {
           status: true,
           downloads: downloads
       };
    } else {
        throw new Error("Media tidak ditemukan");
    }

  } catch (err) {
    return {
      status: false,
      message: err.message
    };
  }
};
