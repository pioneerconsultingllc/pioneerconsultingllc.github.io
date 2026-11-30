const { chromium } = require(process.env.PW || 'playwright');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage();
 await p.goto('https://pioneerconsultingllc.github.io/?v=' + Date.now(), { waitUntil: 'networkidle' });
 console.log('footer emails:', (await p.locator('footer').innerText()).match(/\S+@\S+/g)); await b.close(); })();
