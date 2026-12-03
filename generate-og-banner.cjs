const path = require('node:path');
const sharp = require('sharp');

const width = 1200;
const height = 630;
const root = __dirname;
const logoPath = path.join(root, 'Og-Banner-Logo.PNG');
const outputPath = path.join(root, 'og_banner_logo.png');

async function generateBanner() {
  const logo = await sharp(logoPath)
    .trim({ background: '#000000', threshold: 10 })
    .resize({ width: 600, height: 315, fit: 'inside' })
    .png()
    .toBuffer();
  const { width: logoWidth, height: logoHeight } = await sharp(logo).metadata();

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: '#000000',
    },
  })
    .composite([
      {
        input: logo,
        left: Math.round((width - logoWidth) / 2),
        top: Math.round((height - logoHeight) / 2),
      },
    ])
    .png()
    .toFile(outputPath);

  console.log(`Created ${outputPath} (${width}x${height})`);
}

generateBanner().catch((error) => {
  console.error('Failed to generate the OG banner:', error);
  process.exitCode = 1;
});
