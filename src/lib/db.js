import { neon } from '@neondatabase/serverless';

let _sql = null;
let _schemaPromise = null;

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql() {
  if (!process.env.DATABASE_URL) return null;
  if (!_sql) {
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

export async function ensureDbSchema(seedFns) {
  const sql = getSql();
  if (!sql) return false;

  if (!_schemaPromise) {
    _schemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS flats (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          data JSONB NOT NULL,
          published BOOLEAN NOT NULL DEFAULT true,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS blogs (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          data JSONB NOT NULL,
          published BOOLEAN NOT NULL DEFAULT true,
          date_published TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS analytics_daily (
          date TEXT PRIMARY KEY,
          views INTEGER NOT NULL DEFAULT 0,
          leads INTEGER NOT NULL DEFAULT 0,
          whatsapp_clicks INTEGER NOT NULL DEFAULT 0
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS analytics_sections (
          section TEXT PRIMARY KEY,
          count INTEGER NOT NULL DEFAULT 0
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS analytics_events (
          id TEXT PRIMARY KEY,
          type TEXT NOT NULL,
          path TEXT NOT NULL,
          title TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS analytics_pages (
          path TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          views INTEGER NOT NULL DEFAULT 0,
          last_viewed TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS schedule_runs (
          execution_id TEXT PRIMARY KEY,
          schedule_name TEXT NOT NULL,
          blog_slug TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      // Seed initial data if flats table is empty
      if (seedFns) {
        const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM flats`;
        if (count === 0) {
          for (const flat of seedFns.buildSeedFlats()) {
            await sql`
              INSERT INTO flats (id, slug, data, published, created_at, updated_at)
              VALUES (${flat.id}, ${flat.slug}, ${JSON.stringify(flat)}::jsonb, ${flat.published !== false}, ${flat.createdAt}, ${flat.updatedAt})
              ON CONFLICT (id) DO NOTHING
            `;
          }
          for (const blog of seedFns.buildSeedBlogs()) {
            await sql`
              INSERT INTO blogs (id, slug, data, published, date_published)
              VALUES (${blog.id}, ${blog.slug}, ${JSON.stringify(blog)}::jsonb, ${blog.published !== false}, ${blog.datePublished})
              ON CONFLICT (id) DO NOTHING
            `;
          }
          for (const lead of seedFns.buildSeedLeads()) {
            await sql`
              INSERT INTO leads (id, data, created_at)
              VALUES (${lead.id}, ${JSON.stringify(lead)}::jsonb, ${lead.createdAt})
              ON CONFLICT (id) DO NOTHING
            `;
          }
          const analyticsSeed = seedFns.buildSeedAnalytics();
          for (const day of analyticsSeed.daily) {
            await sql`
              INSERT INTO analytics_daily (date, views, leads, whatsapp_clicks)
              VALUES (${day.date}, ${day.views}, ${day.leads}, ${day.whatsappClicks})
              ON CONFLICT (date) DO NOTHING
            `;
          }
          for (const [section, secCount] of Object.entries(analyticsSeed.sections)) {
            await sql`
              INSERT INTO analytics_sections (section, count)
              VALUES (${section}, ${secCount})
              ON CONFLICT (section) DO NOTHING
            `;
          }
          for (const evt of analyticsSeed.recentEvents) {
            await sql`
              INSERT INTO analytics_events (id, type, path, title, created_at)
              VALUES (${evt.id}, ${evt.type}, ${evt.path}, ${evt.title}, ${evt.timestamp})
              ON CONFLICT (id) DO NOTHING
            `;
          }
        }
      }
    })().catch((err) => {
      _schemaPromise = null;
      throw err;
    });
  }

  await _schemaPromise;
  return true;
}
