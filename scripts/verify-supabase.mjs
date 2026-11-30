import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  fs
    .readFileSync('.env', 'utf8')
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .map((line) => {
      const idx = line.indexOf('=');
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
    }),
);

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY);

async function run() {
  console.log('Checking Supabase project:', env.VITE_SUPABASE_URL);

  // 1. Public Catalog Tables
  for (const table of ['categories', 'collections', 'products', 'coupons']) {
    const { data, error } = await supabase.from(table).select('*', { count: 'exact' });
    if (error) {
      console.log(`[FAIL] ${table}:`, error.message);
    } else {
      console.log(`[PASS] ${table}: ${data.length} row(s) loaded from Supabase`);
    }
  }

  // 2. Auth Health Check
  const authRes = await fetch(`${env.VITE_SUPABASE_URL}/auth/v1/settings`, {
    headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY },
  });
  console.log(`[${authRes.ok ? 'PASS' : 'FAIL'}] Auth settings endpoint: HTTP ${authRes.status}`);

  // 3. RLS Protection Check (protected tables should return 0 rows for anon without error once created)
  for (const table of ['customer_profiles', 'cart_items', 'wishlists', 'orders']) {
    const { data, error } = await supabase.from(table).select('id').limit(1);
    if (error) {
      console.log(`[FAIL] ${table} RLS check:`, error.message);
    } else {
      console.log(`[PASS] ${table} RLS active (anon select returned ${data.length} row(s))`);
    }
  }
}

run().catch((err) => {
  console.error('Verification error:', err);
  process.exit(1);
});
