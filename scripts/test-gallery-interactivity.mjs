import { spawn } from 'child_process';

async function testInteractivity() {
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
    const ws = new WebSocket(list[0].webSocketDebuggerUrl);
    await new Promise(res => ws.onopen = res);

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
    await new Promise(r => setTimeout(r, 2000));
    await send('Runtime.evaluate', { expression: 'sessionStorage.setItem("bl_popup_dismissed", "true");' });

    // Click next chevron
    await send('Runtime.evaluate', {
      expression: `(() => {
        const nextBtn = document.querySelector('.experience-chevron-right');
        if (nextBtn) nextBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 300));
    const clickNext = await send('Runtime.evaluate', {
      expression: `document.querySelector('.experience-counter-badge')?.textContent.trim()`,
      returnByValue: true
    });
    console.log('After Next Click Badge:', clickNext.result.value);

    // Click dot 4
    await send('Runtime.evaluate', {
      expression: `(() => {
        const dots = document.querySelectorAll('.experience-dot');
        if (dots[3]) dots[3].click();
      })()`
    });
    await new Promise(r => setTimeout(r, 300));
    const clickDot = await send('Runtime.evaluate', {
      expression: `document.querySelector('.experience-counter-badge')?.textContent.trim()`,
      returnByValue: true
    });
    console.log('After Dot 4 Click Badge:', clickDot.result.value);

    ws.close();
  } finally {
    chrome.kill('SIGTERM');
  }
}

testInteractivity();
