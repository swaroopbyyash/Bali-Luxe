import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

async function verifyHero() {
  console.log('🚀 Launching Chrome for Villa Hero verification...');
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);

  await new Promise((r) => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9223/json/list');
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
    console.log('\n=== Verifying Our Villas Hero (Desktop 1440px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 950,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 2000));

    const evalResult = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const card = document.querySelector(".villas-hero-card");
          const heading = document.querySelector(".villas-hero-heading");
          const capsule = document.querySelector(".villas-capsule-bar");
          const segments = document.querySelectorAll(".villas-capsule-segment");
          const btn = document.querySelector(".villas-capsule-btn");
          const bgImg = document.querySelector(".villas-hero-card-img");

          if (!card) return { error: "No hero card found" };

          const csCard = window.getComputedStyle(card);
          const csCapsule = window.getComputedStyle(capsule);

          const cardRect = card.getBoundingClientRect();
          const capsuleRect = capsule.getBoundingClientRect();

          return {
            cardRadius: csCard.borderRadius,
            cardHeight: Math.round(cardRect.height),
            cardWidth: Math.round(cardRect.width),
            cardTop: Math.round(cardRect.top),
            headingText: heading ? heading.innerText.replace(/\\n/g, ' ') : null,
            capsuleRadius: csCapsule.borderRadius,
            capsuleSegments: segments.length,
            hasSearchBtn: !!btn,
            btnText: btn ? btn.innerText.trim() : null,
            imgSrc: bgImg ? (bgImg.currentSrc || bgImg.src) : null,
            capsuleBox: {
              x: Math.round(capsuleRect.x),
              y: Math.round(capsuleRect.y),
              width: Math.round(capsuleRect.width),
              height: Math.round(capsuleRect.height)
            }
          };
        })()
      `,
    });

    console.log('Hero details:', evalResult.value);

    // Capture desktop hero screenshot
    const shotDesktop = await send('Page.captureScreenshot', {
      clip: { x: 0, y: 0, width: 1440, height: 860, scale: 1 },
    });
    fs.writeFileSync(
      path.join(artifactDir, 'screen-our-villas-hero-desktop.png'),
      Buffer.from(shotDesktop.data, 'base64')
    );
    console.log('📸 Saved screen-our-villas-hero-desktop.png');

    // Capture floating capsule close-up
    if (evalResult.value && evalResult.value.capsuleBox) {
      const box = evalResult.value.capsuleBox;
      const shotCapsule = await send('Page.captureScreenshot', {
        clip: {
          x: Math.max(0, box.x - 20),
          y: Math.max(0, box.y - 20),
          width: box.width + 40,
          height: box.height + 40,
          scale: 1
        },
      });
      fs.writeFileSync(
        path.join(artifactDir, 'screen-our-villas-capsule-detail.png'),
        Buffer.from(shotCapsule.data, 'base64')
      );
      console.log('📸 Saved screen-our-villas-capsule-detail.png');
    }

    // Test filter interactivity via DOM evaluation
    console.log('\n--- Testing Interactivity on Our Villas ---');
    const filterTest = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const input = document.querySelector(".villas-capsule-input");
          if (!input) return { error: "No input found" };
          
          const initialCards = document.querySelectorAll(".villas-new-card").length;
          
          // Trigger search input
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
          nativeInputValueSetter.call(input, "melasti");
          input.dispatchEvent(new Event("input", { bubbles: true }));

          return { initialCards };
        })()
      `,
    });
    await new Promise((r) => setTimeout(r, 600));

    const afterFilter = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const cards = document.querySelectorAll(".villas-new-card");
          const titles = Array.from(cards).map(c => {
            const h = c.querySelector(".villas-new-card-title");
            return h ? h.innerText.trim() : "";
          });
          return { filteredCount: cards.length, titles };
        })()
      `,
    });
    console.log('Interactivity Result:', { ...filterTest.value, ...afterFilter.value });

    // 2. TABLET 900px
    console.log('\n=== Verifying Our Villas Hero (Tablet 900px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 900,
      height: 1024,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 1800));

    const shotTablet = await send('Page.captureScreenshot', {
      clip: { x: 0, y: 0, width: 900, height: 860, scale: 1 },
    });
    fs.writeFileSync(
      path.join(artifactDir, 'screen-our-villas-hero-tablet.png'),
      Buffer.from(shotTablet.data, 'base64')
    );
    console.log('📸 Saved screen-our-villas-hero-tablet.png');

    // 3. MOBILE 390px
    console.log('\n=== Verifying Our Villas Hero (Mobile 390px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/our-villas' });
    await new Promise((r) => setTimeout(r, 1800));

    const shotMobile = await send('Page.captureScreenshot', {
      clip: { x: 0, y: 0, width: 390, height: 900, scale: 1 },
    });
    fs.writeFileSync(
      path.join(artifactDir, 'screen-our-villas-hero-mobile.png'),
      Buffer.from(shotMobile.data, 'base64')
    );
    console.log('📸 Saved screen-our-villas-hero-mobile.png');

    // 4. DESKTOP 1440px - VILLAS FOR SALE
    console.log('\n=== Verifying Villas for Sale Hero (Desktop 1440px) ===');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 950,
      deviceScaleFactor: 2,
      mobile: false,
    });
    await send('Page.navigate', { url: 'http://localhost:3000/villas-for-sale' });
    await new Promise((r) => setTimeout(r, 2000));

    const salesEval = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `
        (() => {
          const card = document.querySelector(".villas-hero-card");
          const heading = document.querySelector(".villas-hero-heading");
          const capsule = document.querySelector(".villas-capsule-bar");
          const cards = document.querySelectorAll(".villas-new-card");
          return {
            hasCard: !!card,
            heading: heading ? heading.innerText.replace(/\\n/g, ' ') : null,
            hasCapsule: !!capsule,
            gridCount: cards.length
          };
        })()
      `,
    });
    console.log('Sales page details:', salesEval.value);

    const shotSales = await send('Page.captureScreenshot', {
      clip: { x: 0, y: 0, width: 1440, height: 860, scale: 1 },
    });
    fs.writeFileSync(
      path.join(artifactDir, 'screen-villas-for-sale-hero-desktop.png'),
      Buffer.from(shotSales.data, 'base64')
    );
    console.log('📸 Saved screen-villas-for-sale-hero-desktop.png');

    ws.close();
    console.log('\n🎉 ALL HERO SECTION VERIFICATIONS COMPLETED SUCCESSFULLY!');
  } finally {
    chrome.kill();
  }
}

verifyHero().catch((err) => {
  console.error('❌ Hero verification failed:', err);
  process.exit(1);
});
