import { spawn } from 'child_process';
import fs from 'fs';

async function testPopupModal() {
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
    await send('Page.navigate', { url: 'http://localhost:3000/' });

    // Ensure session storage doesn't have dismissal
    await new Promise(r => setTimeout(r, 1500));
    await send('Runtime.evaluate', {
      expression: `sessionStorage.removeItem('bl_popup_dismissed');`
    });

    console.log('Waiting 10.5 seconds for auto-trigger popup...');
    await new Promise(r => setTimeout(r, 10500));

    // Check modal state
    const modalCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        const backdrop = document.querySelector('.bl-modal-backdrop');
        const card = document.querySelector('.bl-modal-card');
        const heading = document.querySelector('#bl-popup-heading');
        const emailInput = document.querySelector('#bl-popup-email');
        const submitBtn = document.querySelector('.bl-modal-submit-btn');
        const waLink = document.querySelector('.bl-modal-whatsapp-btn');
        const socialIcons = document.querySelectorAll('.bl-modal-social-btn');
        const closeBtn = document.querySelector('.bl-modal-close-btn');

        return {
          hasBackdrop: !!backdrop,
          hasCard: !!card,
          headingText: heading ? heading.textContent : null,
          hasEmailInput: !!emailInput,
          hasSubmitBtn: !!submitBtn,
          submitBtnText: submitBtn ? submitBtn.textContent.trim() : null,
          waHref: waLink ? waLink.getAttribute('href') : null,
          socialCount: socialIcons.length,
          hasCloseBtn: !!closeBtn
        };
      })()`,
      returnByValue: true
    });

    console.log('Modal Verification Result:', JSON.stringify(modalCheck.result.value, null, 2));

    // Capture screenshot of the triggered popup
    const screenshot = await send('Page.captureScreenshot', {
      format: 'png',
    });

    const buffer = Buffer.from(screenshot.data, 'base64');
    const outPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-10s-popup-modal.png';
    fs.writeFileSync(outPath, buffer);
    console.log('Captured 10s popup screenshot to:', outPath);

    ws.close();
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

testPopupModal();
