import { spawn } from 'child_process';
import fs from 'fs';

async function captureAllPages() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const list = await listRes.json();
    const target = list[0];
    const ws = new WebSocket(target.webSocketDebuggerUrl);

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

    // Check Our Villas New
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas-new' });
    await new Promise(r => setTimeout(r, 2000));
    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `
    });
    await new Promise(r => setTimeout(r, 500));
    const shotVillas = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-our-villas-google-reviews.png', Buffer.from(shotVillas.data, 'base64'));
    console.log('Captured Our Villas reviews');

    // Check Villas For Sale New
    await send('Page.navigate', { url: 'http://localhost:3000/villas-for-sale-new' });
    await new Promise(r => setTimeout(r, 2000));
    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.google-reviews-section');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
      `
    });
    await new Promise(r => setTimeout(r, 500));
    const shotSales = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-sales-google-reviews.png', Buffer.from(shotSales.data, 'base64'));
    console.log('Captured Sales reviews');

    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

captureAllPages();
