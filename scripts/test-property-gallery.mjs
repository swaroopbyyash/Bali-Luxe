import { spawn } from 'child_process';
import fs from 'fs';

async function testPropertyGallery() {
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
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas/luxury-1br-villa' });

    // Dismiss popup
    await new Promise(r => setTimeout(r, 2000));
    await send('Runtime.evaluate', {
      expression: `sessionStorage.setItem('bl_popup_dismissed', 'true');`
    });

    // Verify elements
    const check = await send('Runtime.evaluate', {
      expression: `(() => {
        const title = document.querySelector('.experience-gallery-title');
        const subtitle = document.querySelector('.experience-gallery-subtitle');
        const stage = document.querySelector('.experience-gallery-stage');
        const panels = document.querySelectorAll('.experience-panel');
        const dots = document.querySelectorAll('.experience-dot');
        const prevBtn = document.querySelector('.experience-chevron-left');
        const nextBtn = document.querySelector('.experience-chevron-right');

        // Scroll to experience gallery
        const section = document.querySelector('.experience-gallery-section');
        if (section) {
          section.scrollIntoView({ behavior: 'instant', block: 'center' });
        }

        return {
          titleText: title ? title.textContent.trim() : null,
          subtitleText: subtitle ? subtitle.textContent.trim() : null,
          panelsCount: panels.length,
          dotsCount: dots.length,
          hasPrevBtn: !!prevBtn,
          hasNextBtn: !!nextBtn
        };
      })()`,
      returnByValue: true
    });

    console.log('Gallery Check Result:', JSON.stringify(check.result.value, null, 2));

    await new Promise(r => setTimeout(r, 1200));

    // Capture screenshot
    const screenshot = await send('Page.captureScreenshot', {
      format: 'png',
    });

    const buffer = Buffer.from(screenshot.data, 'base64');
    const outPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-property-experience-gallery.png';
    fs.writeFileSync(outPath, buffer);
    console.log('Captured screenshot to:', outPath);

    ws.close();
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

testPropertyGallery();
