import { spawn } from 'child_process';
import fs from 'fs';

async function verify3ColGrid() {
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

    // 1. DESKTOP 1440px - OUR VILLAS
    console.log('=== Verifying 3-Col Grid: Our Villas (1440px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 2200));

    const villasInfo = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const grid = document.querySelector(".villas-new-grid");
          if (!grid) return { error: "No grid found" };
          const cs = window.getComputedStyle(grid);
          const cards = Array.from(grid.querySelectorAll(".villas-new-card"));
          return {
            gridTemplateColumns: cs.gridTemplateColumns,
            columnCount: cs.gridTemplateColumns.split(" ").length,
            cardCount: cards.length,
            firstRowCards: cards.slice(0, 3).map(c => {
              const r = c.getBoundingClientRect();
              return {
                title: c.querySelector(".villas-new-card-title")?.textContent.trim(),
                width: Math.round(r.width),
                height: Math.round(r.height),
                top: Math.round(r.top)
              };
            })
          };
        })()
      `,
    });
    console.log('Our Villas 1440px Grid:', JSON.stringify(villasInfo.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.villas-new-grid');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-3col-our-villas.png`, Buffer.from(shot.data, 'base64'));

    // 2. DESKTOP 1440px - VILLAS FOR SALE
    console.log('=== Verifying 3-Col Grid: Villas for Sale (1440px) ===');
    await send('Page.navigate', { url: 'http://localhost:3000/villas-for-sale' });
    await new Promise((r) => setTimeout(r, 2200));

    const salesInfo = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const grid = document.querySelector(".villas-new-grid");
          if (!grid) return { error: "No grid found" };
          const cs = window.getComputedStyle(grid);
          const cards = Array.from(grid.querySelectorAll(".sales-new-card"));
          return {
            gridTemplateColumns: cs.gridTemplateColumns,
            columnCount: cs.gridTemplateColumns.split(" ").length,
            cardCount: cards.length,
            firstRowCards: cards.slice(0, 3).map(c => {
              const r = c.getBoundingClientRect();
              return {
                title: c.querySelector(".villas-new-card-title")?.textContent.trim(),
                width: Math.round(r.width),
                height: Math.round(r.height),
                top: Math.round(r.top)
              };
            })
          };
        })()
      `,
    });
    console.log('Villas for Sale 1440px Grid:', JSON.stringify(salesInfo.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.villas-new-grid');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      `,
    });
    await new Promise((r) => setTimeout(r, 600));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-3col-villas-for-sale.png`, Buffer.from(shot.data, 'base64'));

    // 3. TABLET 900px - OUR VILLAS
    console.log('=== Verifying Tablet Responsive (900px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 900,
      height: 1024,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 1800));

    const tabletInfo = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const grid = document.querySelector(".villas-new-grid");
          const cs = window.getComputedStyle(grid);
          return {
            gridTemplateColumns: cs.gridTemplateColumns,
            columnCount: cs.gridTemplateColumns.split(" ").length
          };
        })()
      `,
    });
    console.log('Our Villas 900px Grid:', JSON.stringify(tabletInfo.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.villas-new-grid');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      `,
    });
    await new Promise((r) => setTimeout(r, 500));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-3col-tablet-our-villas.png`, Buffer.from(shot.data, 'base64'));

    // 4. MOBILE 390px - OUR VILLAS
    console.log('=== Verifying Mobile Responsive (390px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 1800));

    const mobileInfo = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const grid = document.querySelector(".villas-new-grid");
          const cs = window.getComputedStyle(grid);
          return {
            gridTemplateColumns: cs.gridTemplateColumns,
            columnCount: cs.gridTemplateColumns.split(" ").length
          };
        })()
      `,
    });
    console.log('Our Villas 390px Grid:', JSON.stringify(mobileInfo.result.value, null, 2));

    await send('Runtime.evaluate', {
      expression: `
        const el = document.querySelector('.villas-new-grid');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      `,
    });
    await new Promise((r) => setTimeout(r, 500));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${artifactDir}/screen-3col-mobile-our-villas.png`, Buffer.from(shot.data, 'base64'));

    ws.close();
    console.log('3-COLUMN VERIFICATION COMPLETE!');
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chrome.kill('SIGTERM');
  }
}

verify3ColGrid();
