const RSS_URL = 'https://feeds.npr.org/279612138/rss.xml';

exports.handler = async function () {
    try {
        const res = await fetch(RSS_URL);
        if (!res.ok) {
            return { statusCode: res.status, body: 'RSS fetch failed' };
        }
        const xml = await res.text();
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/xml',
                'Cache-Control': 'public, max-age=900'
            },
            body: xml
        };
    } catch (err) {
        return { statusCode: 502, body: 'Error fetching RSS: ' + err.message };
    }
};
