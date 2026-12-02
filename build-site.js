const fs = require('node:fs');
const path = require('node:path');

const outputDirectory = path.join(__dirname, 'dist');
const siteFiles = [
  'index.html',
  'styles.css',
  'script.js',
  'properties.js',
  'home4you-logo.png',
  'home4you-favicon.svg',
  'm3m-capital-listing-image.webp',
  'm3m-antalya-hills-listing-image.png',
  'm3m-golf-hills-listing-image.png',
  'm3m-golf-estate-listimage.webp',
  'M3M Crown.png',
  'Central park Delphine 104.jpg',
  'Krisumi 36a.jpg',
  'Puri diplomatic residences 111.jpg',
  'Puri Diplomatic Greens 111.webp',
  'Puri Emerald Bay.jpg',
  'Sobha city 108.jpg',
  'Sobha international city 109.png',
  'Trump towers 65.png',
  'Emaar DigiHomes.jpg',
  'Experion Windchants.png',
  'M3M The Arbour.jpg',
  'Krisumi.jpeg'
];

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const file of siteFiles) {
  const destination = path.join(outputDirectory, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(__dirname, file), destination);
}