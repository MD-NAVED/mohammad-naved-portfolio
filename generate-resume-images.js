import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import puppeteer from 'puppeteer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FOOTER_HTML =
  'Full-Stack &amp; AI Software Engineer &bull; React &amp; Next.js &bull; FastAPI &amp; PostgreSQL &bull; AI/LLM Systems &bull; <strong>mohammad-naved-portfolio.vercel.app</strong>';

/**
 * Captures high-resolution PNG and JPEG screenshots for a single resume `.page` element
 * and returns its PNG payload as a base64 string for showcase composition.
 */
async function captureResumePage(element, pageNumber, publicDir) {
  const baseName = `Mohammad_Naved_Resume_Page${pageNumber}`;
  const pngPath = path.join(publicDir, `${baseName}.png`);
  const jpgPath = path.join(publicDir, `${baseName}.jpg`);

  console.log(`Capturing Page ${pageNumber}...`);
  await element.screenshot({ path: pngPath, type: 'png' });
  await element.screenshot({ path: jpgPath, type: 'jpeg', quality: 98 });
  console.log(`Page ${pageNumber} saved:`, pngPath);

  return fs.readFileSync(pngPath).toString('base64');
}

/**
 * Builds showcase layout config and HTML dynamically for 1-page vs multi-page resumes.
 */
function buildShowcaseSpec(pageCount, pageImages) {
  const isSinglePage = pageCount === 1;
  const spec = isSinglePage
    ? {
        viewport: { width: 1600, height: 1600, deviceScaleFactor: 1.5 },
        frameWidth: 960,
        bodyPadding: '36px 48px',
        badgeMarginBottom: '22px',
        footerMarginTop: '22px',
        footerFontSize: '15px',
        containerMaxWidth: '1200px',
        badgeHtml: 'Verified 1-Page ATS Resume &bull; Mohammad Naved'
      }
    : {
        viewport: { width: 2200, height: 1550, deviceScaleFactor: 1.5 },
        frameWidth: 880,
        bodyPadding: '50px 40px',
        badgeMarginBottom: '30px',
        footerMarginTop: '32px',
        footerFontSize: '16px',
        containerMaxWidth: '2000px',
        badgeHtml: `Verified ATS-Optimized Resume (${pageCount} Pages) &bull; Mohammad Naved`
      };

  const framesHtml = pageImages
    .map(
      (base64, index) => `
      <div class="resume-frame">
        <img src="data:image/png;base64,${base64}" alt="Mohammad Naved Resume Page ${index + 1}" />
      </div>`
    )
    .join('');

  const html = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        background: #020617;
        background-image: radial-gradient(circle at 50% 0%, #0f172a 0%, #020617 100%);
        font-family: Arial, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: ${spec.bodyPadding};
      }
      .badge {
        color: #38bdf8;
        font-family: monospace;
        font-size: 18px;
        letter-spacing: 2px;
        text-transform: uppercase;
        font-weight: 700;
        margin-bottom: ${spec.badgeMarginBottom};
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .badge span {
        width: 10px;
        height: 10px;
        background: #10b981;
        border-radius: 50%;
        display: inline-block;
        box-shadow: 0 0 12px #10b981;
      }
      .showcase-container {
        display: flex;
        gap: 40px;
        align-items: center;
        justify-content: center;
        max-width: ${spec.containerMaxWidth};
      }
      .resume-frame {
        background: #ffffff;
        border-radius: 10px;
        box-shadow: 0 30px 80px -15px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.15);
        overflow: hidden;
        width: ${spec.frameWidth}px;
      }
      .resume-frame img {
        width: 100%;
        display: block;
      }
      .footer-tag {
        margin-top: ${spec.footerMarginTop};
        color: #94a3b8;
        font-size: ${spec.footerFontSize};
        font-family: monospace;
        text-align: center;
        line-height: 1.4;
      }
      .footer-tag strong {
        color: #f1f5f9;
      }
    </style>
  </head>
  <body>
    <div class="badge"><span></span> ${spec.badgeHtml}</div>
    <div class="showcase-container">${framesHtml}
    </div>
    <div class="footer-tag">
      ${FOOTER_HTML}
    </div>
  </body>
  </html>
  `;

  return { viewport: spec.viewport, html };
}

/**
 * Generates high-DPI page PNG/JPG assets and the social Showcase PNG/JPG from public/resume.html.
 */
async function generateResumeImages() {
  console.log('Starting high-res Resume image generation...');

  const publicDir = path.join(__dirname, 'public');
  const htmlPath = path.join(publicDir, 'resume.html');
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Resume HTML not found at: ${htmlPath}`);
  }

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
    });

    const page = await browser.newPage();

    // High-DPI viewport (2x scale factor for crisp Retina page renders)
    await page.setViewport({
      width: 1200,
      height: 1600,
      deviceScaleFactor: 2
    });

    const url = pathToFileURL(htmlPath).href;
    console.log(`Navigating to ${url}...`);
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });

    await page.evaluate(() => document.fonts.ready);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const pages = await page.$$('.page');
    console.log(`Found ${pages.length} resume page(s).`);

    if (pages.length < 1) {
      throw new Error('No .page elements found in public/resume.html');
    }

    const pageImages = [];
    pageImages.push(await captureResumePage(pages[0], 1, publicDir));

    if (pages.length >= 2) {
      pageImages.push(await captureResumePage(pages[1], 2, publicDir));
    }

    console.log(`Creating ${pages.length === 1 ? '1-Page' : 'Side-by-Side'} Showcase Image...`);
    const { viewport, html } = buildShowcaseSpec(pages.length, pageImages);

    const showcasePage = await browser.newPage();
    await showcasePage.setViewport(viewport);
    await showcasePage.setContent(html, { waitUntil: 'networkidle0' });
    await showcasePage.evaluate(() => document.fonts.ready);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const showcasePathPng = path.join(publicDir, 'Mohammad_Naved_Resume_Showcase.png');
    const showcasePathJpg = path.join(publicDir, 'Mohammad_Naved_Resume_Showcase.jpg');
    await showcasePage.screenshot({ path: showcasePathPng, type: 'png' });
    await showcasePage.screenshot({ path: showcasePathJpg, type: 'jpeg', quality: 98 });
    console.log('Showcase image saved:', showcasePathPng);

    console.log('All Resume images generated successfully!');
  } finally {
    if (browser) {
      await browser.close().catch((err) => {
        console.error('Error closing browser:', err);
      });
    }
  }
}

generateResumeImages().catch((error) => {
  console.error('Resume image generation failed:', error);
  process.exit(1);
});
