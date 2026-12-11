#!/usr/bin/env node
/**
 * Runs at the start of every build, before `next build`.
 *
 * With no DATABASE_URL the site still builds — pages fall back to empty
 * content, which is what happens before the database is provisioned. Once
 * DATABASE_URL is set, this applies any pending migrations and, on a brand
 * new database only, seeds the home page room cards so the first deploy comes
 * up with content instead of a collapsed marquee.
 *
 * Migrations need a direct (non-pooled) connection: pooled endpoints such as
 * Neon's or Supabase's pgBouncer cannot run DDL. DIRECT_DATABASE_URL is used
 * for the migration step when set, otherwise DATABASE_URL.
 */
import { execFileSync } from 'node:child_process';

const { DATABASE_URL, DIRECT_DATABASE_URL, NEXT_PUBLIC_SITE_URL, VERCEL_ENV } =
  process.env;

/*
 * A production deployment must never go live half-configured. On Vercel
 * production (VERCEL_ENV === 'production') a missing site URL, a missing or
 * unreachable database, or a failed migration stops the build, so the previous
 * good deployment keeps serving instead of an empty site replacing it. Local
 * and preview builds keep the forgiving behaviour below.
 */
const isProduction = VERCEL_ENV === 'production';

function failProduction(message) {
  console.error(`\n[build] ERROR: ${message}\n`);
  process.exit(1);
}

if (isProduction) {
  if (!NEXT_PUBLIC_SITE_URL) {
    failProduction(
      'NEXT_PUBLIC_SITE_URL is not set for the Production environment. Canonical URLs, the sitemap and robots.txt would point at a default host. Set it in Vercel (Settings, Environment Variables) to the exact public origin, for example https://www.example.com, then redeploy.',
    );
  }
  try {
    const url = new URL(NEXT_PUBLIC_SITE_URL);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error();
  } catch {
    failProduction(
      `NEXT_PUBLIC_SITE_URL ("${NEXT_PUBLIC_SITE_URL}") is not a valid URL. Use the full origin, for example https://www.example.com.`,
    );
  }
  if (!DATABASE_URL) {
    failProduction(
      'DATABASE_URL is not set for the Production environment. The site would be built with no content. Connect the database (or set DATABASE_URL for Production) and redeploy.',
    );
  }
}

if (!DATABASE_URL) {
  console.log(
    '[db] DATABASE_URL is not set — skipping migrations. The site will build and render with empty content.',
  );
  process.exit(0);
}

const migrationUrl = DIRECT_DATABASE_URL || DATABASE_URL;
if (DIRECT_DATABASE_URL) {
  console.log('[db] using DIRECT_DATABASE_URL for migrations');
}

console.log('[db] applying migrations…');
try {
  execFileSync('npx', ['prisma', 'migrate', 'deploy'], {
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL: migrationUrl },
  });
} catch (error) {
  if (isProduction) {
    failProduction(
      'Database migrations failed, or the database is unreachable. Check DATABASE_URL (and DIRECT_DATABASE_URL for pooled hosts) and the migration output above.',
    );
  }
  throw error;
}

/*
 * Seed only a genuinely empty table. Anything you have added or edited in the
 * admin panel is therefore never overwritten by a later deploy — including a
 * deliberately emptied category list, which stays empty after the first seed
 * because deleting all six is itself an edit you would have to make.
 */
const { PrismaClient } = await import('@prisma/client');
const prisma = new PrismaClient();

try {
  const existing = await prisma.category.count();

  if (existing > 0) {
    console.log(`[db] ${existing} categories already present — not seeding.`);
  } else {
    console.log('[db] empty database — seeding the home page room cards…');
    await prisma.category.createMany({
      data: [
        { name: 'Bedroom', slug: 'bedroom', price: '2.1 L', order: 0 },
        { name: 'Dining', slug: 'dining', price: '1 L', order: 1 },
        { name: 'Kitchen', slug: 'kitchen', price: '1.4 L', order: 2 },
        { name: 'Bathroom', slug: 'bathroom', price: '1.8 L', order: 3 },
        { name: 'Living Room', slug: 'living-room', price: '2.4 L', order: 4 },
        { name: 'Office', slug: 'office', price: '2 L', order: 5 },
      ],
    });
    console.log(
      '[db] seeded 6 categories. Add their images in /admin → Categories.',
    );
  }
} catch (error) {
  if (isProduction) {
    console.error(error);
    failProduction('Could not read or seed the database during the build.');
  }
  throw error;
} finally {
  await prisma.$disconnect();
}
