import { spawn } from 'child_process';
import fs from 'fs';

async function captureFooterRightAlign() {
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
    // Dismiss popup so it doesn't block footer view
    await new Promise(r => setTimeout(r, 1500));
    await send('Runtime.evaluate', {
      expression: `sessionStorage.setItem('bl_popup_dismissed', 'true');`
    });

    // Scroll directly to footer
    const coords = await send('Runtime.evaluate', {
      expression: `(() => {
        const headerInner = document.querySelector('.header-inner');
        const headerBtn = document.querySelector('.header-btn-inquire') || document.querySelector('.header-actions');
        const footerWrap = document.querySelector('.footer-wrap');
        const footerColRight = document.querySelector('.footer-col-right');
        const footerHeadline = document.querySelector('.footer-headline');
        const footerNav = document.querySelector('.footer-nav-menu');

        const hRect = headerInner ? headerInner.getBoundingClientRect() : null;
        const btnRect = headerBtn ? headerBtn.getBoundingClientRect() : null;
        const fRect = footerWrap ? footerWrap.getBoundingClientRect() : null;
        const rRect = footerColRight ? footerColRight.getBoundingClientRect() : null;

        document.querySelector('#footer').scrollIntoView({ behavior: 'instant', block: 'end' });

        return {
          headerInnerRight: hRect ? hRect.right : null,
          headerBtnRight: btnRect ? btnRect.right : null,
          footerWrapRight: fRect ? fRect.right : null,
          footerColRightRight: rRect ? rRect.right : null
        };
      })()`,
      returnByValue: true
    });

    console.log('Coordinates:', JSON.stringify(coords.result.value, null, 2));

    await new Promise(r => setTimeout(r, 1000));

    const screenshot = await send('Page.captureScreenshot', {
      format: 'png',
    });

    const buffer = Buffer.from(screenshot.data, 'base64');
    const outPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-footer-right-corner.png';
    fs.writeFileSync(outPath, buffer);
    console.log('Captured footer screenshot to:', outPath);

    ws.close();
  } catch (err) {
    console.error('Error:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

captureFooterRightAlign();
