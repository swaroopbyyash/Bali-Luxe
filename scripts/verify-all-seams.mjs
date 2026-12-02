import { spawn } from 'child_process';
import fs from 'fs';

async function verifyAllSeams() {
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

    // 1. HOME PAGE VERIFICATION
    console.log('=== Verifying Home Page (http://localhost:3000/) ===');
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
          const card = document.querySelector(".newsletter-banner-card");
          const btn = document.querySelector(".nl-submit-btn");

          function info(el, label) {
            if (!el) return { label, exists: false };
            const cs = window.getComputedStyle(el);
            return {
              label,
              exists: true,
              bg: cs.backgroundColor,
              bgImg: cs.backgroundImage,
              color: cs.color
            };
          }

          return {
            git: info(git, "GetInTouch"),
            rev: info(rev, "CustomerReviews"),
            why: info(why, "WhyChooseUs"),
            nl: info(nl, "NewsletterSection"),
            card: info(card, "NewsletterCard"),
            btn: info(btn, "NewsletterBtn")
          };
        })()
      `,
    });
    console.log('Home sections status:', JSON.stringify(homeData.result.value, null, 2));

    // Scroll and capture Home Reviews + Contact transition
    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-home-reviews.png`, Buffer.from(shot.data, 'base64'));

    // Scroll and capture Home Newsletter transition
    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.newsletter-banner-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-home-newsletter.png`, Buffer.from(shot.data, 'base64'));

    // 2. OUR VILLAS PAGE VERIFICATION
    console.log('=== Verifying Our Villas Page (http://localhost:3000/our-villas) ===');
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
              bgImg: cs.backgroundImage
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
    console.log('Villas sections status:', JSON.stringify(villasData.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-our-villas-reviews.png`, Buffer.from(shot.data, 'base64'));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.newsletter-banner-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-our-villas-newsletter.png`, Buffer.from(shot.data, 'base64'));

    // 3. VILLAS FOR SALE PAGE VERIFICATION
    console.log('=== Verifying Villas For Sale Page (http://localhost:3000/villas-for-sale) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/villas-for-sale' });
    await new Promise((r) => setTimeout(r, 2200));

    const salesData = await send('Runtime.evaluate', {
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
              bgImg: cs.backgroundImage
            };
          }

          return {
            rev: info(rev, "SalesReviews"),
            git: info(git, "SalesGetInTouch"),
            nl: info(nl, "SalesNewsletter")
          };
        })()
      `,
    });
    console.log('Sales sections status:', JSON.stringify(salesData.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-villas-for-sale-reviews.png`, Buffer.from(shot.data, 'base64'));

    // 4. SERVICES PAGE VERIFICATION
    console.log('=== Verifying Services Page (http://localhost:3000/services) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/services' });
    await new Promise((r) => setTimeout(r, 2200));

    const servicesData = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const rev = document.querySelector(".services-new-container .google-reviews-section");
          const git = document.querySelector(".services-new-container .get-in-touch-section");
          const nl = document.querySelector(".newsletter-banner-section");

          function info(el, label) {
            if (!el) return { label, exists: false };
            const cs = window.getComputedStyle(el);
            return {
              label,
              exists: true,
              bg: cs.backgroundColor,
              bgImg: cs.backgroundImage
            };
          }

          return {
            rev: info(rev, "ServicesReviews"),
            git: info(git, "ServicesGetInTouch"),
            nl: info(nl, "ServicesNewsletter")
          };
        })()
      `,
    });
    console.log('Services sections status:', JSON.stringify(servicesData.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.services-new-container .google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-seamless-services-reviews.png`, Buffer.from(shot.data, 'base64'));

    ws.close();
    console.log('ALL VERIFICATION COMPLETE!');
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

verifyAllSeams();
