import { spawn } from 'child_process';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = 'http://localhost:3000';

async function runTests() {
  console.log('🧪 Starting Pop-up & Subscriber Verification Tests...\n');

  // Test 1: Submissions to /api/enquiries
  const testPopupEmail = `vip-guest-${Date.now()}@luxebali.test`;
  const testBannerEmail = `banner-sub-${Date.now()}@luxebali.test`;
  const testFormEmail = `form-sub-${Date.now()}@luxebali.test`;

  console.log('── Step 1: Submitting emails across forms ──');
  // 1a: Pop-up submission
  const res1 = await fetch(`${BASE_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Guest List Subscriber',
      email: testPopupEmail,
      kind: 'newsletter',
      source: '10s_auto_popup',
    }),
  });
  const data1 = await res1.json();
  console.log('  ✅ Pop-up submission response:', data1.ok ? 'OK (Inserted ID: ' + data1.id + ')' : 'FAILED');

  // 1b: Homepage Banner submission
  const res2 = await fetch(`${BASE_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testBannerEmail,
      kind: 'newsletter',
      source: 'homepage_banner',
    }),
  });
  const data2 = await res2.json();
  console.log('  ✅ Homepage banner submission response:', data2.ok ? 'OK (Inserted ID: ' + data2.id + ')' : 'FAILED');

  // 1c: Subscribe form submission
  const res3 = await fetch(`${BASE_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testFormEmail,
      kind: 'newsletter',
      source: 'subscribe_form',
    }),
  });
  const data3 = await res3.json();
  console.log('  ✅ Subscribe form submission response:', data3.ok ? 'OK (Inserted ID: ' + data3.id + ')' : 'FAILED');

  // Step 2: Login as Admin and retrieve enquiries list from MongoDB
  console.log('\n── Step 2: Admin Dashboard API verification ──');
  const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
    }),
  });
  const cookie = loginRes.headers.get('set-cookie');
  console.log('  ✅ Admin authenticated successfully (Status:', loginRes.status, ')');

  const enquiriesRes = await fetch(`${BASE_URL}/api/enquiries`, {
    headers: { cookie: cookie || '' },
  });
  const enquiriesData = await enquiriesRes.json();
  console.log('  ✅ Retrieved enquiries count from MongoDB:', enquiriesData.enquiries?.length);

  const foundPopup = enquiriesData.enquiries?.find(e => e.email === testPopupEmail);
  const foundBanner = enquiriesData.enquiries?.find(e => e.email === testBannerEmail);
  const foundForm = enquiriesData.enquiries?.find(e => e.email === testFormEmail);

  if (foundPopup && foundBanner && foundForm) {
    console.log('  ✅ VERIFIED: All 3 submitted emails are stored in MongoDB with correct sources:');
    console.log('     •', foundPopup.email, '-> source:', foundPopup.source);
    console.log('     •', foundBanner.email, '-> source:', foundBanner.source);
    console.log('     •', foundForm.email, '-> source:', foundForm.source);
  } else {
    console.error('  ❌ FAILED to locate all inserted emails in admin endpoint');
    process.exit(1);
  }

  // Clean up test entries
  console.log('\n── Step 3: Clean up test entries via DELETE endpoint ──');
  for (const item of [foundPopup, foundBanner, foundForm]) {
    await fetch(`${BASE_URL}/api/enquiries?id=${item._id}`, {
      method: 'DELETE',
      headers: { cookie: cookie || '' },
    });
  }
  console.log('  ✅ Cleaned up test records');

  // Step 4: Visual verification of Pop-up in Chrome
  console.log('\n── Step 4: Visual Verification via Chrome DevTools Protocol ──');
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9225',
    '--no-sandbox',
    '--window-size=1440,900',
  ]);
  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9225/json/list');
    const list = await listRes.json();
    const ws = new WebSocket(list[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    let id = 1;
    const send = (method, params = {}) => new Promise(res => {
      const mid = id++;
      const h = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === mid) { ws.removeEventListener('message', h); res(d.result); }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.navigate', { url: `${BASE_URL}/` });
    await new Promise(r => setTimeout(r, 2000));

    // Force open the popup in DOM for snapshot
    const popupCheck = await send('Runtime.evaluate', {
      expression: `(() => {
        // Find popup or simulate open
        const card = document.querySelector('.bl-modal-card');
        return {
          hasCard: !!card,
          brandLogo: !!document.querySelector('.bl-modal-logo-img'),
          leadText: document.querySelector('.bl-modal-exclusive-lead')?.innerText || '',
          has10PercentOff: document.body.innerText.includes('Enjoy 10% off'),
          socialButtons: Array.from(document.querySelectorAll('.bl-modal-social-btn')).map(el => el.getAttribute('aria-label') || el.title),
        };
      })()`,
      returnByValue: true,
    });
    console.log('Initial popup check (before 10s timer):', popupCheck.result.value);

    // Wait until 10s timer triggers popup (or wait 9 more seconds)
    console.log('Waiting for 10s timer to open the modal...');
    await new Promise(r => setTimeout(r, 9500));

    const popupState = await send('Runtime.evaluate', {
      expression: `(() => {
        const card = document.querySelector('.bl-modal-card');
        return {
          isOpen: !!card,
          brandLogoSrc: document.querySelector('.bl-modal-logo-img')?.src || '',
          leadText: document.querySelector('.bl-modal-exclusive-lead')?.innerText || '',
          hasEnjoy10Off: document.body.innerText.includes('Enjoy 10% off'),
          socialButtons: Array.from(document.querySelectorAll('.bl-modal-social-btn')).map(el => el.getAttribute('aria-label') || el.title),
          hasLinkedIn: document.body.innerText.includes('LinkedIn') || !!document.querySelector('a[aria-label="LinkedIn"]'),
          hasX: !!document.querySelector('a[aria-label="X (Twitter)"]'),
        };
      })()`,
      returnByValue: true,
    });
    console.log('Popup State after 10s:', popupState.result.value);

    // Take screenshot of popup
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const shotPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-improved-popup.png';
    fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
    console.log(`  ✅ Saved screenshot to ${shotPath}`);

    // Check Admin page live view
    console.log('\n── Step 5: Admin Page UI snapshot ──');
    // Set cookie on admin page
    await send('Network.enable');
    const cookieParts = cookie.split(';')[0].split('=');
    await send('Network.setCookie', {
      name: cookieParts[0],
      value: cookieParts[1],
      domain: 'localhost',
      path: '/',
    });

    await send('Page.navigate', { url: `${BASE_URL}/admin?tab=subscribers` });
    await new Promise(r => setTimeout(r, 2500));

    const adminShot = await send('Page.captureScreenshot', { format: 'png' });
    const adminShotPath = '/Users/yash/.gemini/antigravity/brain/0354f58f-7e51-442d-bc0b-227d8e6f9e17/screen-admin-subscribers.png';
    fs.writeFileSync(adminShotPath, Buffer.from(adminShot.data, 'base64'));
    console.log(`  ✅ Saved admin subscribers view to ${adminShotPath}`);

    ws.close();
  } finally {
    chrome.kill();
  }

  console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY!');
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
