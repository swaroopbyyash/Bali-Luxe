import { spawn } from 'child_process';
import fs from 'fs';

async function testVantaGsap() {
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);

  await new Promise(r => setTimeout(r, 1500));

  let ws;
  try {
    const listRes = await fetch('http://127.0.0.1:9223/json/list');
    const list = await listRes.json();
    const target = list[0];
    ws = new WebSocket(target.webSocketDebuggerUrl);

    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    let id = 1;
    const send = (method, params = {}) => {
      return new Promise((resolve) => {
        const msgId = id++;
        const handler = (e) => {
          const data = JSON.parse(e.data);
          if (data.id === msgId) {
            ws.removeEventListener('message', handler);
            resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:3000/ ...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 3000));

    // Check Home elements
    const homeEval = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        hasVanta: !!document.querySelector('.vanta-bg-container canvas'),
        magneticCount: document.querySelectorAll('.magnetic-wrap').length,
        tiltCount: document.querySelectorAll('.tilt-card-wrap').length,
        hasLenis: document.documentElement.classList.contains('lenis')
      })`,
      returnByValue: true,
    });
    console.log('Home evaluation:', homeEval.result.value);

    // Capture screenshot of Home
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-home-vanta-gsap.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved screen-home-vanta-gsap.png');

    // Scroll down to check villa cards tilt and magnetic arrow buttons
    await send('Runtime.evaluate', {
      expression: `window.scrollTo({ top: 900, behavior: 'instant' })`,
    });
    await new Promise(r => setTimeout(r, 1000));
    const shotCards = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-home-cards-tilt.png', Buffer.from(shotCards.data, 'base64'));
    console.log('Saved screen-home-cards-tilt.png');

    // Scroll to Newsletter
    await send('Runtime.evaluate', {
      expression: `window.scrollTo({ top: 3200, behavior: 'instant' })`,
    });
    await new Promise(r => setTimeout(r, 1000));
    const shotNl = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-home-newsletter-vanta.png', Buffer.from(shotNl.data, 'base64'));
    console.log('Saved screen-home-newsletter-vanta.png');

    // Navigate to About Us
    console.log('Navigating to http://localhost:3000/about-us ...');
    await send('Page.navigate', { url: 'http://localhost:3000/about-us' });
    await new Promise(r => setTimeout(r, 3000));

    const aboutEval = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        hasVanta: !!document.querySelector('.about-new-hero-banner-wrap .vanta-bg-container canvas'),
        magneticCount: document.querySelectorAll('.magnetic-wrap').length,
        hasCounters: document.querySelectorAll('[data-counter]').length
      })`,
      returnByValue: true,
    });
    console.log('About Us evaluation:', aboutEval.result.value);

    const shotAbout = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-about-vanta-gsap.png', Buffer.from(shotAbout.data, 'base64'));
    console.log('Saved screen-about-vanta-gsap.png');

    // Check Our Villas
    console.log('Navigating to http://localhost:3000/our-villas ...');
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise(r => setTimeout(r, 3000));

    const villasEval = await send('Runtime.evaluate', {
      expression: `JSON.stringify({
        cardCount: document.querySelectorAll('.ref-listing-card').length,
        tiltCount: document.querySelectorAll('.tilt-card-wrap').length,
        magneticArrowCount: document.querySelectorAll('.ref-card-arrow-btn').length
      })`,
      returnByValue: true,
    });
    console.log('Our Villas evaluation:', villasEval.result.value);

    const shotVillas = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-our-villas-vanta-gsap.png', Buffer.from(shotVillas.data, 'base64'));
    console.log('Saved screen-our-villas-vanta-gsap.png');

    ws.close();
  } catch (err) {
    console.error('Error during test:', err);
  } finally {
    chrome.kill();
  }
}

testVantaGsap();
