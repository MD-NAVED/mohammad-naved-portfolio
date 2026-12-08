import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  console.log('Starting OpenGraph preview generation...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
  });

  const page = await browser.newPage();

  // Exact OpenGraph social card dimensions: 1200 x 630
  await page.setViewport({
    width: 1200,
    height: 630,
    deviceScaleFactor: 1
  });

  const htmlPath = path.join(__dirname, 'public', 'og-preview.html');
  const url = pathToFileURL(htmlPath).href;
  console.log(`Navigating to ${url}...`);

  try {
    await page.goto(url, {
      waitUntil: 'networkidle0',
      timeout: 60000
    });
  } catch (error) {
    console.error('Error navigating to og-preview.html:', error);
    await browser.close();
    process.exit(1);
  }

  // Wait for web fonts to settle
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 800));

  // Normalize wrapper styles so the 1200x630 card renders edge-to-edge without outer padding
  await page.evaluate(() => {
    document.body.style.padding = '0';
    document.body.style.margin = '0';
    document.body.style.minHeight = 'auto';
    document.body.style.background = '#0a0a0a';

    const frame = document.querySelector('.card-frame');
    if (frame) {
      frame.style.boxShadow = 'none';
      frame.style.borderRadius = '0';
    }
  });

  const cardElement = await page.$('#og-card');
  const pngPath = path.join(__dirname, 'public', 'og-preview.png');

  if (!cardElement) {
    console.error('Could not find #og-card element in public/og-preview.html');
    await browser.close();
    process.exit(1);
  }

  await cardElement.screenshot({
    path: pngPath,
    type: 'png'
  });

  await browser.close();
  console.log('Generated OpenGraph PNG (1200x630):', pngPath);
})();
