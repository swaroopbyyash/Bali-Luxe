import { spawn } from 'child_process';
import fs from 'fs';

async function capture() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);

  // wait 1.5s for chrome to start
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
    await send('Page.navigate', { url: 'http://localhost:3000/' });

    // Wait for page load
    await new Promise(r => setTimeout(r, 2000));

    // Capture 1: Scroll = 0 (Day)
    const shot0 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-crossfade-0-day.png', Buffer.from(shot0.data, 'base64'));
    console.log('Captured 0px (Day)');

    // Capture 2: Scroll = 70px (Midway blend)
    await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 70);' });
    await new Promise(r => setTimeout(r, 400));
    const shot70 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-crossfade-70-blend.png', Buffer.from(shot70.data, 'base64'));
    console.log('Captured 70px (Blend)');

    // Capture 3: Scroll = 140px (Full Night)
    await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 140);' });
    await new Promise(r => setTimeout(r, 400));
    const shot140 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-crossfade-140-night.png', Buffer.from(shot140.data, 'base64'));
    console.log('Captured 140px (Night)');

    ws.close();
  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

capture();
