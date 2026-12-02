import { spawn } from 'child_process';
import fs from 'fs';

async function testPropertyFloater() {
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

    // Dismiss newsletter modal popup so only property floater is shown
    await new Promise(r => setTimeout(r, 1500));
    await send('Runtime.evaluate', {
      expression: `
        sessionStorage.setItem('bl_popup_dismissed', 'true');
        sessionStorage.removeItem('bl_wa_popup_luxury-1br-villa');
        window.scrollBy({ top: 350, behavior: 'smooth' });
      `
    });

    console.log('Waiting 10.5 seconds for property floater...');
    await new Promise(r => setTimeout(r, 10500));

    // Verify floater
    const check = await send('Runtime.evaluate', {
      expression: `(() => {
        const floater = document.querySelector('.ios-wa-notification');
        const appName = document.querySelector('.ios-wa-app-name');
        const time = document.querySelector('.ios-wa-time');
        const title = document.querySelector('.ios-wa-title');
        const link = document.querySelector('.ios-wa-card-link');
        const sendBtn = document.querySelector('.ios-wa-send-btn');
        const closeBtn = document.querySelector('.ios-wa-close-btn');

        return {
          hasFloater: !!floater,
          appName: appName ? appName.textContent.trim() : null,
          time: time ? time.textContent.trim() : null,
          titleText: title ? title.textContent.trim() : null,
          href: link ? link.getAttribute('href') : null,
          hasSendBtn: !!sendBtn,
          hasCloseBtn: !!closeBtn
        };
      })()`,
      returnByValue: true
    });

    console.log('Floater Verification Result:', JSON.stringify(check.result.value, null, 2));

    const screenshot = await send('Page.captureScreenshot', {
      format: 'png',
    });

    const buffer = Buffer.from(screenshot.data, 'base64');
    const outPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-property-floater-popup.png';
    fs.writeFileSync(outPath, buffer);
    console.log('Captured floater screenshot to:', outPath);

    ws.close();
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

testPropertyFloater();
