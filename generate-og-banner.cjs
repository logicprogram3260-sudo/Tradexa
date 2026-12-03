const path = require('node:path');
const sharp = require('sharp');

const width = 1200;
const height = 630;
const root = __dirname;
const logoPath = path.join(root, 'logo-cropped.png');
const outputPath = path.join(root, 'og-banner.png');

async function generateBanner() {
  const logo = await sharp(logoPath)
    .resize({ width: 600, height: 150, fit: 'inside' })
    .png()
    .toBuffer();
  const { width: logoWidth, height: logoHeight } = await sharp(logo).metadata();

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: '#0a0a0f',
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
