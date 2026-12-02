import { spawn } from 'child_process';
import fs from 'fs';

async function verifyAllDividers() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);

  await new Promise((r) => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const list = await listRes.json();
    const ws = new WebSocket(list[0].webSocketDebuggerUrl);
    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        const handler = (evt) => {
          const data = JSON.parse(evt.data);
          if (data.id === id) {
            ws.removeEventListener('message', handler);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    await send('Page.enable');

    const artifactDir = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17';

    // 1. HOME PAGE
    console.log('=== Verifying Home Page Dividers (http://localhost:3000/) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise((r) => setTimeout(r, 2200));

    const homeData = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const git = document.querySelector(".get-in-touch-section");
          const rev = document.querySelector(".google-reviews-section");
          const why = document.querySelector(".home-why-sand-section");
          const nl = document.querySelector(".newsletter-banner-section");

          function info(el, label) {
            if (!el) return { label, exists: false };
            const cs = window.getComputedStyle(el);
            return {
              label,
              exists: true,
              bg: cs.backgroundColor,
              borderTop: cs.borderTop,
              borderBottom: cs.borderBottom
            };
          }

          return {
            git: info(git, "GetInTouch"),
            rev: info(rev, "CustomerReviews"),
            why: info(why, "WhyChooseUs"),
            nl: info(nl, "NewsletterSection")
          };
        })()
      `,
    });
    console.log('Home dividers:', JSON.stringify(homeData.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-divider-home-reviews.png`, Buffer.from(shot.data, 'base64'));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.newsletter-banner-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-divider-home-newsletter.png`, Buffer.from(shot.data, 'base64'));

    // 2. OUR VILLAS PAGE
    console.log('=== Verifying Our Villas Dividers (http://localhost:3000/our-villas) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 2200));

    const villasData = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const rev = document.querySelector(".villas-new-container .google-reviews-section");
          const git = document.querySelector(".villas-new-container .get-in-touch-section");
          const nl = document.querySelector(".newsletter-banner-section");

          function info(el, label) {
            if (!el) return { label, exists: false };
            const cs = window.getComputedStyle(el);
            return {
              label,
              exists: true,
              bg: cs.backgroundColor,
              borderTop: cs.borderTop
            };
          }

          return {
            rev: info(rev, "VillasReviews"),
            git: info(git, "VillasGetInTouch"),
            nl: info(nl, "VillasNewsletter")
          };
        })()
      `,
    });
    console.log('Villas dividers:', JSON.stringify(villasData.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-divider-our-villas-reviews.png`, Buffer.from(shot.data, 'base64'));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.newsletter-banner-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-divider-our-villas-newsletter.png`, Buffer.from(shot.data, 'base64'));

    // 3. VILLAS FOR SALE PAGE
    console.log('=== Verifying Villas For Sale Dividers (http://localhost:3000/villas-for-sale) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/villas-for-sale' });
    await new Promise((r) => setTimeout(r, 2200));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-divider-villas-for-sale-reviews.png`, Buffer.from(shot.data, 'base64'));

    ws.close();
    console.log('ALL DIVIDER VERIFICATION COMPLETE!');
  } catch (err) {
    console.error('Error during divider verification:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

verifyAllDividers();
