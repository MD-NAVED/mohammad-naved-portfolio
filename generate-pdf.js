import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Renders public/resume.html to an A4 PDF at public/Mohammad_Naved_Resume.pdf,
 * preserving vector text, print backgrounds, and clickable <a> link annotations.
 */
async function generatePdf() {
  console.log('Starting PDF generation...');

  const htmlPath = path.join(__dirname, 'public', 'resume.html');
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Resume HTML not found at: ${htmlPath}`);
  }

  const outputPath = path.join(__dirname, 'public', 'Mohammad_Naved_Resume.pdf');
  const url = pathToFileURL(htmlPath).href;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
    });

    const page = await browser.newPage();

    console.log(`Navigating to ${url}...`);
    await page.goto(url, {
      waitUntil: 'networkidle0',
      timeout: 60000
    });

    // Wait for fonts and layout to settle so crisp text and clickable <a> PDF link annotations render cleanly
    await page.evaluate(() => document.fonts.ready);
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log('Generating A4 PDF...');
    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: false,
      margin: { top: 0, bottom: 0, left: 0, right: 0 }
    });

    const { size } = fs.statSync(outputPath);
    if (size <= 0) {
      throw new Error(`Generated PDF is empty: ${outputPath}`);
    }

    console.log(`PDF generated successfully: ${outputPath} (${(size / 1024).toFixed(2)} KB)`);
  } finally {
    if (browser) {
      await browser.close().catch((err) => {
        console.error('Error closing browser:', err);
      });
    }
  }
}

generatePdf().catch((error) => {
  console.error('PDF generation failed:', error);
  process.exit(1);
});
