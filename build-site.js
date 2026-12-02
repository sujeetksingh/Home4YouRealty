const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const outputDirectory = path.join(root, 'dist');
const siteManifest = JSON.parse(fs.readFileSync(path.join(root, 'sites.json'), 'utf8'));

function assertSafeRelativePath(value, label) {
  if (typeof value !== 'string' || value.length === 0 || path.isAbsolute(value) || value.split(/[\\/]/).includes('..')) {
    throw new Error(`${label} must be a safe relative path.`);
  }
}

if (!Array.isArray(siteManifest.sites) || siteManifest.sites.length === 0) {
  throw new Error('sites.json must define at least one site.');
}

const hosts = new Set();
for (const site of siteManifest.sites) {
  if (!site || typeof site.id !== 'string' || !Array.isArray(site.hosts) || site.hosts.length === 0) {
    throw new Error('Each site must define an id and at least one hostname.');
  }
  assertSafeRelativePath(site.source, `Source for ${site.id}`);
  assertSafeRelativePath(site.output, `Output for ${site.id}`);
  if (!fs.existsSync(path.join(root, site.source, 'index.html'))) {
    throw new Error(`Missing index.html for ${site.id} at ${site.source}.`);
  }
  for (const host of site.hosts) {
    if (typeof host !== 'string' || hosts.has(host.toLowerCase())) {
      throw new Error(`Missing or duplicate hostname in sites.json: ${host}`);
    }
    hosts.add(host.toLowerCase());
  }
}

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const site of siteManifest.sites) {
  const source = path.join(root, site.source);
  const destination = path.join(outputDirectory, site.output);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true });
}

console.log(`Built ${siteManifest.sites.length} sites for ${hosts.size} hostnames in dist/.`);
