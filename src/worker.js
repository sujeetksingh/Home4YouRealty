import siteManifest from '../sites.json' with { type: 'json' };

const sitesByHost = new Map(
  siteManifest.sites.flatMap(site => site.hosts.map(host => [host.toLowerCase(), site.output]))
);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const siteDirectory = sitesByHost.get(url.hostname.toLowerCase());

    if (!siteDirectory) {
      return new Response('Not found', { status: 404 });
    }

    url.pathname = `/${siteDirectory}${url.pathname}`;
    return env.ASSETS.fetch(new Request(url, request));
  }
};
