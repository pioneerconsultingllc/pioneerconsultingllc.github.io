// Renders _build/og.html to og-image.jpg (the link-preview picture).
const { chromium } = require(process.env.PW || 'playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
 await p.goto('file://' + path.join(__dirname, 'og.html')); await p.waitForTimeout(300);
 await p.screenshot({ path: path.join(__dirname, '..', 'og-image.jpg'), type: 'jpeg', quality: 88 }); await b.close(); })();
