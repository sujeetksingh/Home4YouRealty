import siteManifest from '../sites.json' with { type: 'json' };

const sitesByHost = new Map(
  siteManifest.sites.flatMap(site => site.hosts.map(host => [host.toLowerCase(), site.output]))
);

const YOUTUBE_FEED_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCVWpviDhxAk54zZ2i5H0DqA';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const siteDirectory = sitesByHost.get(url.hostname.toLowerCase());

    if (!siteDirectory) {
      return new Response('Not found', { status: 404 });
    }

    if (url.pathname === '/youtube-feed.xml') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method not allowed', {
          status: 405,
          headers: { Allow: 'GET, HEAD' }
        });
      }

      const feed = await fetch(YOUTUBE_FEED_URL, {
        headers: { Accept: 'application/atom+xml, application/xml;q=0.9' },
        cf: { cacheTtl: 300, cacheEverything: true }
      });

      if (!feed.ok) {
        return new Response('Unable to load the Home4You Realty YouTube feed.', {
          status: 502,
          headers: { 'Cache-Control': 'no-store' }
        });
      }

      return new Response(request.method === 'HEAD' ? null : feed.body, {
        status: 200,
        headers: {
          'Content-Type': 'application/atom+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300'
        }
      });
    }

    url.pathname = `/${siteDirectory}${url.pathname}`;
    if (url.pathname.endsWith('.html')) {
      url.pathname = url.pathname.slice(0, -'.html'.length);
    }

    return env.ASSETS.fetch(new Request(url, request));
  }
};
