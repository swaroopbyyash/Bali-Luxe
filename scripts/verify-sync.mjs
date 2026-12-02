import 'dotenv/config';
import { MongoClient } from 'mongodb';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'baliluxe';

let passed = 0;
let failed = 0;

function ok(label) {
  passed++;
  console.log(`  ✅ ${label}`);
}

function fail(label, detail) {
  failed++;
  console.log(`  ❌ ${label}: ${detail}`);
}

async function verify() {
  console.log('\n🔄 Bali Luxe — Full-Stack Sync Verification\n');
  console.log(`   API Base: ${BASE}`);
  console.log(`   MongoDB:  ${dbName} @ ${uri.split('@')[1]?.split('/')[0] || '(hidden)'}\n`);

  // ── Connect to MongoDB directly ──
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);
  const col = db.collection('listings');

  // ── Test 1: DB ↔ API listing count sync ──
  console.log('── Test 1: DB ↔ API listing count');
  const dbListings = await col.find({}).toArray();
  const apiRes = await fetch(`${BASE}/api/listings`);
  const apiData = await apiRes.json();

  if (apiData.success && apiData.listings.length === dbListings.length) {
    ok(`DB has ${dbListings.length} listings, API returns ${apiData.listings.length}`);
  } else {
    fail('Count mismatch', `DB: ${dbListings.length}, API: ${apiData.listings?.length ?? 'error'}`);
  }

  // ── Test 2: Create via API → verify in DB ──
  console.log('── Test 2: Create via API → verify in DB');
  const testSlug = `__sync-test-${Date.now()}`;
  const createRes = await fetch(`${BASE}/api/listings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Sync Test Villa',
      slug: testSlug,
      status: 'for-rent',
      price: 'IDR 99M / month (test)',
      beds: 9,
      baths: 9,
      area: '999 m²',
      tagline: 'Automated sync verification listing',
    }),
  });
  const created = await createRes.json();

  if (created.success) {
    const inDb = await col.findOne({ slug: testSlug });
    if (inDb && inDb.title === 'Sync Test Villa') {
      ok(`Created via API (slug: ${testSlug}), confirmed in MongoDB`);
    } else {
      fail('Create verify', 'API reported success but document not found in MongoDB');
    }
  } else {
    fail('Create', created.error || 'API create failed');
  }

  // ── Test 3: Update via API → verify in DB ──
  console.log('── Test 3: Update via API → verify in DB');
  const updateRes = await fetch(`${BASE}/api/listings/${testSlug}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Updated Sync Test Villa', price: 'IDR 100M / month (updated)' }),
  });
  const updateData = await updateRes.json();

  if (updateData.success) {
    const updated = await col.findOne({ slug: testSlug });
    if (updated && updated.title === 'Updated Sync Test Villa') {
      ok(`Updated title in MongoDB: "${updated.title}"`);
    } else {
      fail('Update verify', `DB title: "${updated?.title}"`);
    }
  } else {
    fail('Update', updateData.error || 'API update failed');
  }

  // ── Test 4: GET single via API ──
  console.log('── Test 4: GET single listing via API');
  const getRes = await fetch(`${BASE}/api/listings/${testSlug}`);
  const getData = await getRes.json();

  if (getData.success && getData.listing.slug === testSlug) {
    ok(`GET /api/listings/${testSlug} returned correct document`);
  } else {
    fail('GET single', getData.error || 'Mismatch');
  }

  // ── Test 5: Delete via API → verify gone from DB ──
  console.log('── Test 5: Delete via API → verify gone from DB');
  const deleteRes = await fetch(`${BASE}/api/listings/${testSlug}`, { method: 'DELETE' });
  const deleteData = await deleteRes.json();

  if (deleteData.success) {
    const deleted = await col.findOne({ slug: testSlug });
    if (deleted === null) {
      ok('Deleted from MongoDB: confirmed gone');
    } else {
      fail('Delete verify', 'API reported success but document still in MongoDB');
    }
  } else {
    fail('Delete', deleteData.error || 'API delete failed');
  }

  // ── Test 6: Public pages respond ──
  console.log('── Test 6: Public pages respond');
  for (const path of ['/', '/our-villas', '/villas-for-sale']) {
    try {
      const res = await fetch(`${BASE}${path}`);
      if (res.ok) {
        ok(`${path} → HTTP ${res.status}`);
      } else {
        fail(`${path}`, `HTTP ${res.status}`);
      }
    } catch (e) {
      fail(`${path}`, e.message);
    }
  }

  // ── Test 7: Detail pages for existing listings ──
  console.log('── Test 7: Detail pages for existing listings');
  const existingListings = await col.find({}).limit(2).toArray();
  for (const l of existingListings) {
    const prefix = l.status === 'for-sale' ? '/villas-for-sale' : '/our-villas';
    const detailUrl = `${BASE}${prefix}/${l.slug}`;
    try {
      const res = await fetch(detailUrl);
      if (res.ok) {
        ok(`${prefix}/${l.slug} → HTTP ${res.status}`);
      } else {
        fail(`${prefix}/${l.slug}`, `HTTP ${res.status}`);
      }
    } catch (e) {
      fail(`${prefix}/${l.slug}`, e.message);
    }
  }

  // ── Test 8: Listing count unchanged after test cleanup ──
  console.log('── Test 8: Listing count unchanged after cleanup');
  const finalCount = await col.countDocuments({});
  if (finalCount === dbListings.length) {
    ok(`Listing count preserved: ${finalCount} (no test artifacts left)`);
  } else {
    fail('Count check', `Before: ${dbListings.length}, After: ${finalCount}`);
  }

  await client.close();

  // ── Summary ──
  console.log(`\n${'─'.repeat(48)}`);
  console.log(`   Passed: ${passed}  |  Failed: ${failed}`);
  if (failed === 0) {
    console.log('   ✅ All sync checks passed!\n');
  } else {
    console.log('   ❌ Some checks failed — review above.\n');
    process.exit(1);
  }
}

verify().catch((err) => {
  console.error('\n💥 Verification crashed:', err.message);
  process.exit(1);
});
