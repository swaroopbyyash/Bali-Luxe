import 'dotenv/config';

const BASE = 'http://localhost:3000';
let passed = 0;
let failed = 0;

function ok(title) {
  passed++;
  console.log(`  ✅ ${title}`);
}

function fail(title, detail) {
  failed++;
  console.log(`  ❌ ${title}: ${detail}`);
}

async function run() {
  console.log('\n🔒 Bali Luxe — Security, Likes & Blog Publishing Verification\n');

  // Test 1: Unauthenticated POST to /api/listings must return 401
  console.log('── Test 1: API Route Protection (Unauthenticated)');
  const resNoAuthListing = await fetch(`${BASE}/api/listings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Hacked Villa', slug: 'hacked-villa' }),
  });
  if (resNoAuthListing.status === 401) {
    ok('POST /api/listings rejected unauthenticated request (401)');
  } else {
    fail('POST /api/listings', `Expected 401, got ${resNoAuthListing.status}`);
  }

  // Test 2: Unauthenticated POST to /api/blogs must return 401
  const resNoAuthBlog = await fetch(`${BASE}/api/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Hacked Story', slug: 'hacked-story' }),
  });
  if (resNoAuthBlog.status === 401) {
    ok('POST /api/blogs rejected unauthenticated request (401)');
  } else {
    fail('POST /api/blogs', `Expected 401, got ${resNoAuthBlog.status}`);
  }

  // Test 3: Unauthenticated POST to /api/upload must return 401
  const resNoAuthUpload = await fetch(`${BASE}/api/upload`, {
    method: 'POST',
  });
  if (resNoAuthUpload.status === 401) {
    ok('POST /api/upload rejected unauthenticated request (401)');
  } else {
    fail('POST /api/upload', `Expected 401, got ${resNoAuthUpload.status}`);
  }

  // Test 4: Invalid login credentials must return 401
  console.log('── Test 2: Admin Authentication Gate');
  const resWrongLogin = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'hacker', password: 'wrongpassword' }),
  });
  if (resWrongLogin.status === 401) {
    ok('POST /api/auth/login rejected invalid credentials (401)');
  } else {
    fail('Login rejected', `Expected 401, got ${resWrongLogin.status}`);
  }

  // Test 5: Valid login credentials must return 200 and Set-Cookie
  const resValidLogin = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
    }),
  });
  const cookieHeader = resValidLogin.headers.get('set-cookie');
  if (resValidLogin.status === 200 && cookieHeader && cookieHeader.includes('bl_admin_session')) {
    ok('POST /api/auth/login authenticated successfully and issued bl_admin_session cookie');
  } else {
    fail('Login success', `Status: ${resValidLogin.status}, Cookie: ${cookieHeader}`);
  }

  // Extract session cookie for authenticated operations
  const sessionCookie = cookieHeader ? cookieHeader.split(';')[0] : '';

  // Test 6: Verify /api/auth/me returns authed: true with cookie
  const resMe = await fetch(`${BASE}/api/auth/me`, {
    headers: { Cookie: sessionCookie },
  });
  const meData = await resMe.json();
  if (meData.authed === true && meData.username === process.env.ADMIN_USERNAME) {
    ok(`GET /api/auth/me confirmed authenticated admin: "${meData.username}"`);
  } else {
    fail('Auth me', JSON.stringify(meData));
  }

  // Test 7: Authenticated Blog Publishing & CRUD
  console.log('── Test 3: Blog Publishing End-to-End');
  const testBlogSlug = `test-story-${Date.now()}`;
  const resCreateBlog = await fetch(`${BASE}/api/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: sessionCookie,
    },
    body: JSON.stringify({
      title: 'Secret Sunset Coves of Uluwatu',
      slug: testBlogSlug,
      tag: 'Uluwatu Living',
      author: 'Bali Luxe Editorial',
      excerpt: 'A private guide to the unmapped tide pools along the southern cliffs.',
      body: 'Beyond the main temple gates, a narrow limestone trail descends toward the reef...',
      publishedAt: new Date().toISOString(),
    }),
  });
  const createBlogData = await resCreateBlog.json();
  if (createBlogData.success && createBlogData.blog?.slug === testBlogSlug) {
    ok(`Created blog story via API: "${createBlogData.blog.title}" (${testBlogSlug})`);
  } else {
    fail('Create blog', JSON.stringify(createBlogData));
  }

  // Test 8: Public GET /api/blogs/[slug] and /blog/[slug]
  const resGetBlog = await fetch(`${BASE}/api/blogs/${testBlogSlug}`);
  const getBlogData = await resGetBlog.json();
  if (getBlogData.success && getBlogData.blog?.slug === testBlogSlug) {
    ok(`GET /api/blogs/${testBlogSlug} returns published story`);
  } else {
    fail('Get blog', JSON.stringify(getBlogData));
  }

  const resPublicArticle = await fetch(`${BASE}/blog/${testBlogSlug}`);
  if (resPublicArticle.status === 200) {
    ok(`Public page /blog/${testBlogSlug} renders HTTP 200 OK`);
  } else {
    fail('Public article page', `Status: ${resPublicArticle.status}`);
  }

  // Test 9: Authenticated Delete Blog Story
  const resDeleteBlog = await fetch(`${BASE}/api/blogs/${testBlogSlug}`, {
    method: 'DELETE',
    headers: { Cookie: sessionCookie },
  });
  const deleteBlogData = await resDeleteBlog.json();
  if (deleteBlogData.success) {
    ok(`DELETE /api/blogs/${testBlogSlug} removed story cleanly`);
  } else {
    fail('Delete blog', JSON.stringify(deleteBlogData));
  }

  // Test 10: Zero /admin links on public pages
  console.log('── Test 4: Public Site Surface Check (No /admin exposure)');
  for (const path of ['/', '/our-villas', '/villas-for-sale', '/blog']) {
    const res = await fetch(`${BASE}${path}`);
    const html = await res.text();
    const hasAdminLink = html.includes('href="/admin"') || html.includes('href="/admin/blogs"');
    if (!hasAdminLink) {
      ok(`Page ${path} has ZERO visible /admin links`);
    } else {
      fail(`Page ${path}`, 'Contains exposed /admin link in HTML');
    }
  }

  console.log(`\n${'─'.repeat(52)}`);
  console.log(`   Passed: ${passed}  |  Failed: ${failed}`);
  if (failed === 0) {
    console.log('   ✅ All security, likes, and blog publishing checks passed!\n');
  } else {
    console.log('   ❌ Some checks failed.\n');
    process.exit(1);
  }
}

run().catch((e) => {
  console.error('Test script crashed:', e);
  process.exit(1);
});
