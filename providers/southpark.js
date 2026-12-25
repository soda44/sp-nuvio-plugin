/**
 * South Park Studios (BR) Provider for Nuvio
 */

var BASE_URL = 'https://www.southparkstudios.com.br';
var USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function request(url) {
    var res = await fetch(url, {
        headers: {
            'User-Agent': USER_AGENT,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
            'Referer': BASE_URL
        }
    });
    return await res.text();
}

async function getStreams(tmdbId, mediaType, season, episode, settings) {
    if (mediaType !== 'tv') return [];

    try {
        var seasonsPage = await request(`${BASE_URL}/seasons/south-park`);

        var epRegex = new RegExp(`href="(/episodios/[^"]+temporada-${season}-ep-${episode})"`, 'i');
        var match = seasonsPage.match(epRegex);

        if (!match) {
            console.log(`[SouthPark] Episode S${season}E${episode} not found on season list.`);
            return [];
        }

        var episodeUrl = BASE_URL + match[1];
        var episodePage = await request(episodeUrl);

        var m3u8Match = episodePage.match(/https?:\/\/[^"']+\.m3u8[^"']*/);

        if (m3u8Match) {
            return [{
                name: 'South Park Official',
                title: 'South Park Official',
                url: m3u8Match[0],
                quality: 'Auto',
                provider: 'South Park Studios',
                type: 'hls',
                language: 'Dublado'
            }];
        }

        return [];

    } catch (err) {
        console.error(`[SouthPark] Error: ${err.message}`);
        return [];
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getStreams };
}
