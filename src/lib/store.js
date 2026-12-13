import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { del } from '@vercel/blob';
import { GUIDES } from '@/data/guides';
import { ensureDbSchema, getSql, hasDatabase } from '@/lib/db';

const PRIMARY_STORE_DIR = path.join(process.cwd(), 'src', 'data', 'store');
const FALLBACK_STORE_DIR = path.join(os.tmpdir(), 'mm-properties-store');

function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatDateISO(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

async function deleteBlobUrlsIfManaged(urls = []) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  const targets = urls.filter((u) => typeof u === 'string' && u.includes('blob.vercel-storage.com'));
  if (targets.length === 0) return;
  await del(targets).catch((err) => console.error('Blob cleanup failed:', err));
}

function buildSeedFlats() {
  const now = new Date().toISOString();
  return [
    {
      id: 'flat-dahisar-2bhk-metro',
      slug: '2-bhk-near-dahisar-east-metro-station',
      title: '2 BHK Corner Flat Near Dahisar East Metro & WEH',
      bhk: '2 BHK',
      areaSlug: 'dahisar',
      areaName: 'Dahisar',
      locality: 'Dahisar East, Near Western Express Highway',
      priceDisplay: '₹1.38 Cr',
      priceLakhs: 138,
      carpetAreaSqft: 685,
      status: 'Ready to Move',
      possession: 'Immediate (OC Received)',
      reraId: 'P51800031492',
      floor: '11th of 22 Floors',
      parking: '1 Covered Stilt',
      facing: 'East',
      amenities: ['Metro Access (400m)', 'Covered Stilt Parking', 'Rooftop Fitness Deck', '24x7 Security & CCTV', 'Power Backup'],
      highlights: [
        'Full Occupation Certificate (OC) received — 0% GST applicable',
        '5-minute walk to Dahisar East Metro (Line 7) and Western Express Highway',
        'Cross-ventilated corner layout with unobstructed SGNP green views',
      ],
      description:
        'Well-planned 2 BHK residence in a completed residential tower in Dahisar East. Ideal for families seeking immediate possession near Metro Line 7 and Western Express Highway without under-construction risk.',
      imageUrl: '',
      galleryImages: [],
      featured: true,
      published: true,
      views: 142,
      inquiries: 9,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'flat-borivali-west-3bhk',
      slug: '3-bhk-ic-colony-borivali-west',
      title: '3 BHK Spacious Residence in I.C. Colony, Borivali West',
      bhk: '3 BHK',
      areaSlug: 'borivali',
      areaName: 'Borivali',
      locality: 'I.C. Colony, Borivali West',
      priceDisplay: '₹2.45 Cr',
      priceLakhs: 245,
      carpetAreaSqft: 1020,
      status: 'Ready to Move',
      possession: 'Immediate',
      reraId: 'P51800028910',
      floor: '8th of 16 Floors',
      parking: '2 Covered Podium',
      facing: 'North-East',
      amenities: ['2 Covered Parking', 'Clubhouse', 'Kids Play Area', 'Intercom & Video Door', 'Rainwater Harvesting'],
      highlights: [
        'Quiet tree-lined residential lane in I.C. Colony',
        'Close to Metro Line 2A Link Road station and reputed schools',
        'Clear society title and OC verified by MM Properties legal desk',
      ],
      description:
        'Rare 1,020 sq. ft. RERA carpet 3 BHK flat in Borivali West with two covered podium parking spaces. Suitable for end-user families upgrading from 2 BHK homes.',
      imageUrl: '',
      galleryImages: [],
      featured: true,
      published: true,
      views: 118,
      inquiries: 7,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'flat-kandivali-thakur-village-2bhk',
      slug: '2-bhk-thakur-village-kandivali-east',
      title: '2 BHK Vastu-Compliant Flat in Thakur Village, Kandivali East',
      bhk: '2 BHK',
      areaSlug: 'kandivali',
      areaName: 'Kandivali',
      locality: 'Thakur Village, Kandivali East',
      priceDisplay: '₹1.62 Cr',
      priceLakhs: 162,
      carpetAreaSqft: 740,
      status: 'Under Construction',
      possession: 'Dec 2027',
      reraId: 'P51800045218',
      floor: '15th of 34 Floors',
      parking: '1 Covered Podium',
      facing: 'East',
      amenities: ['Swimming Pool', 'Gymnasium', 'Jogging Track', 'Indoor Games', 'EV Charging'],
      highlights: [
        'MahaRERA registered with CC approved up to 24th habitable floor',
        'Walkable to Thakur Public School, D-Mart, and WEH',
        'Flexible construction-linked payment plan',
      ],
      description:
        'Modern 2 BHK in a gated township pocket of Thakur Village, Kandivali East. Strong social infrastructure and direct access to Western Express Highway.',
      imageUrl: '',
      galleryImages: [],
      featured: false,
      published: true,
      views: 94,
      inquiries: 5,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'flat-malad-west-1bhk',
      slug: '1-bhk-evershine-nagar-malad-west',
      title: '1 BHK Smart Starter Home in Evershine Nagar, Malad West',
      bhk: '1 BHK',
      areaSlug: 'malad',
      areaName: 'Malad',
      locality: 'Evershine Nagar, Malad West',
      priceDisplay: '₹1.05 Cr',
      priceLakhs: 105,
      carpetAreaSqft: 445,
      status: 'Resale',
      possession: 'Immediate',
      reraId: 'Resale (OC Received)',
      floor: '5th of 12 Floors',
      parking: 'Open Society Parking',
      facing: 'West',
      amenities: ['Lift', '24x7 Water Supply', 'Gated Society', 'Near Inorbit Mall'],
      highlights: [
        'High rental yield pocket near Mindspace IT Park & Link Road',
        'Walking distance to Malad West Metro Line 2A station',
        'Clean cooperative housing society with low monthly maintenance',
      ],
      description:
        'Well-maintained 1 BHK resale flat in Evershine Nagar, Malad West. Excellent option for working professionals in Mindspace/Goregaon or investors seeking steady rental demand.',
      imageUrl: '',
      galleryImages: [],
      featured: false,
      published: true,
      views: 81,
      inquiries: 6,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

function buildSeedBlogs() {
  return [
    {
      id: 'blog-metro-2a-7-price-impact',
      slug: 'metro-line-2a-and-7-impact-on-dahisar-borivali-flats',
      title: 'How Metro Lines 2A & 7 Are Reshaping Flat Demand in Dahisar & Borivali (2026)',
      shortTitle: 'Metro 2A & 7 Impact on Flats',
      category: 'Market Insights',
      readTime: '5 min read',
      datePublished: '2026-12-10',
      dateModified: '2026-12-12',
      metaTitle: 'Metro 2A & 7 Impact on Dahisar & Borivali Flats',
      metaDescription:
        'Data-backed look at how Metro Lines 2A and 7 have changed buyer preferences, commute times, and fair pricing across Dahisar, Borivali, and Kandivali.',
      quickAnswer:
        'Operational Metro Lines 2A (Link Road) and 7 (Western Express Highway) have cut peak-hour commutes between Dahisar and Andheri by 35–45 minutes, driving stronger end-user demand for walkable 1 BHK and 2 BHK flats within 600 meters of stations.',
      keywords: ['Metro Line 2A flats', 'Dahisar East Metro property', 'Borivali real estate 2026'],
      body: `## Why station-walkable projects command a real premium\n\nBuyers comparing flats along the Dahisar–Malad belt increasingly filter by walking distance to Metro Line 2A and Line 7 stations rather than highway frontage alone. Projects within 500–700 meters of a station show faster resale liquidity and stronger rental yields.\n\n- Reduced dependence on peak-hour SV Road and WEH bottlenecks\n- Direct interchange at Dahisar East connecting Link Road and WEH corridors\n- Higher tenant preference from Bandra, Andheri, and Goregaon office commuters\n\n## What buyers should still check before paying a Metro premium\n\nNot every project marketed as "2 mins from Metro" actually has safe pedestrian access or clear MahaRERA approvals. Always verify exact walking routes, noise buffers for highway-facing wings, and net RERA carpet area before comparing per-sq-ft quotes.`,
      coverImage: '',
      published: true,
      views: 176,
    },
  ];
}

function buildSeedAnalytics() {
  return {
    totalViews: 0,
    totalLeads: 0,
    totalWhatsappClicks: 0,
    totalCallClicks: 0,
    totalShareClicks: 0,
    daily: [],
    sections: {},
    pages: {},
    recentEvents: [],
  };
}

function buildSeedLeads() {
  return [
    {
      id: 'lead-seed-1',
      name: 'Rohan Deshmukh',
      phone: '9820411223',
      email: 'rohan.d@example.com',
      location: 'Dahisar',
      budget: '₹1.2 Cr – ₹1.5 Cr',
      bhk: '2 BHK',
      timeline: 'Within 3 months',
      source: 'flat-detail',
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'lead-seed-2',
      name: 'Sneha Kulkarni',
      phone: '9819554321',
      email: 'sneha.k@example.com',
      location: 'Borivali',
      budget: '₹2.0 Cr – ₹2.5 Cr',
      bhk: '3 BHK',
      timeline: 'Immediate',
      source: 'home-hero',
      createdAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
    },
  ];
}

const SEED_FNS = {
  buildSeedFlats,
  buildSeedBlogs,
  buildSeedAnalytics,
  buildSeedLeads,
};

const SEED_BUILDERS = {
  'flats.json': buildSeedFlats,
  'blogs.json': buildSeedBlogs,
  'analytics.json': buildSeedAnalytics,
  'leads.json': buildSeedLeads,
};

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function readStoreFile(filename) {
  const primaryPath = path.join(PRIMARY_STORE_DIR, filename);
  const fallbackPath = path.join(FALLBACK_STORE_DIR, filename);

  for (const filePath of [fallbackPath, primaryPath]) {
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      return JSON.parse(raw);
    } catch {
      // try next path
    }
  }

  const seeded = SEED_BUILDERS[filename]();
  await writeStoreFile(filename, seeded);
  return seeded;
}

async function writeStoreFile(filename, data) {
  const serialized = JSON.stringify(data, null, 2);
  const primaryPath = path.join(PRIMARY_STORE_DIR, filename);

  try {
    await ensureDir(PRIMARY_STORE_DIR);
    await fs.writeFile(primaryPath, serialized, 'utf8');
    return;
  } catch {
    await ensureDir(FALLBACK_STORE_DIR);
    await fs.writeFile(path.join(FALLBACK_STORE_DIR, filename), serialized, 'utf8');
  }
}

/* ==================== FLATS ==================== */

function isLocalNetworkFallback(err) {
  if (process.env.VERCEL === '1') return false;
  const msg = `${err?.message || ''} ${err?.sourceError?.cause?.code || ''}`;
  return msg.includes('fetch failed') || msg.includes('ENOTFOUND') || msg.includes('ECONNREFUSED');
}

export async function getFlats({ includeDrafts = false } = {}) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = includeDrafts
        ? await sql`SELECT data FROM flats ORDER BY created_at DESC`
        : await sql`SELECT data FROM flats WHERE published = true ORDER BY created_at DESC`;
      return rows.map((r) => r.data);
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const flats = await readStoreFile('flats.json');
  const filtered = includeDrafts ? flats : flats.filter((f) => f.published !== false);
  return [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getFlatBySlug(slug, { includeDrafts = false } = {}) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = includeDrafts
        ? await sql`SELECT data FROM flats WHERE slug = ${slug} LIMIT 1`
        : await sql`SELECT data FROM flats WHERE slug = ${slug} AND published = true LIMIT 1`;
      return rows[0]?.data || null;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const flats = await getFlats({ includeDrafts });
  return flats.find((f) => f.slug === slug) || null;
}

export async function createFlat(input) {
  const existingFlats = await getFlats({ includeDrafts: true });
  const baseSlug = slugify(input.slug || input.title) || `flat-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (existingFlats.some((f) => f.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const galleryImages = Array.isArray(input.galleryImages)
    ? input.galleryImages.map((u) => String(u).trim()).filter(Boolean)
    : [];
  const primaryImage = String(input.imageUrl || '').trim() || galleryImages[0] || '';

  const now = new Date().toISOString();
  const newFlat = {
    id: `flat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: uniqueSlug,
    title: String(input.title || '').trim(),
    bhk: String(input.bhk || '2 BHK').trim(),
    areaSlug: String(input.areaSlug || 'dahisar').trim(),
    areaName: String(input.areaName || 'Dahisar').trim(),
    locality: String(input.locality || '').trim(),
    priceDisplay: String(input.priceDisplay || '').trim(),
    priceLakhs: Number(input.priceLakhs) || 0,
    carpetAreaSqft: Number(input.carpetAreaSqft) || 0,
    status: String(input.status || 'Ready to Move').trim(),
    possession: String(input.possession || 'Immediate').trim(),
    reraId: String(input.reraId || '').trim(),
    floor: String(input.floor || '').trim(),
    parking: String(input.parking || '').trim(),
    facing: String(input.facing || '').trim(),
    amenities: Array.isArray(input.amenities) ? input.amenities : [],
    highlights: Array.isArray(input.highlights) ? input.highlights : [],
    description: String(input.description || '').trim(),
    imageUrl: primaryImage,
    galleryImages,
    featured: Boolean(input.featured),
    published: input.published !== false,
    views: 0,
    inquiries: 0,
    createdAt: now,
    updatedAt: now,
  };

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      await sql`
        INSERT INTO flats (id, slug, data, published, created_at, updated_at)
        VALUES (${newFlat.id}, ${newFlat.slug}, ${JSON.stringify(newFlat)}::jsonb, ${newFlat.published}, ${now}, ${now})
      `;
      return newFlat;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const flats = await readStoreFile('flats.json');
  flats.unshift(newFlat);
  await writeStoreFile('flats.json', flats);
  return newFlat;
}

export async function updateFlat(id, updates) {
  const now = new Date().toISOString();

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`SELECT data FROM flats WHERE id = ${id} LIMIT 1`;
      if (!rows[0]) return null;
      const updated = {
        ...rows[0].data,
        ...updates,
        id,
        updatedAt: now,
      };
      await sql`
        UPDATE flats
        SET data = ${JSON.stringify(updated)}::jsonb,
            published = ${updated.published !== false},
            updated_at = ${now}
        WHERE id = ${id}
      `;
      return updated;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const flats = await readStoreFile('flats.json');
  const idx = flats.findIndex((f) => f.id === id);
  if (idx === -1) return null;

  const updated = {
    ...flats[idx],
    ...updates,
    id: flats[idx].id,
    updatedAt: now,
  };
  flats[idx] = updated;
  await writeStoreFile('flats.json', flats);
  return updated;
}

export async function deleteFlat(id) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`DELETE FROM flats WHERE id = ${id} RETURNING data`;
      if (!rows[0]) return false;
      const flat = rows[0].data;
      await deleteBlobUrlsIfManaged([flat.imageUrl, ...(flat.galleryImages || [])]);
      return true;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const flats = await readStoreFile('flats.json');
  const target = flats.find((f) => f.id === id);
  if (!target) return false;
  const filtered = flats.filter((f) => f.id !== id);
  await writeStoreFile('flats.json', filtered);
  await deleteBlobUrlsIfManaged([target.imageUrl, ...(target.galleryImages || [])]);
  return true;
}

/* ==================== BLOGS / GUIDES ==================== */

export function parseMarkdownBodyToSections(bodyText = '') {
  const lines = String(bodyText || '').split(/\r?\n/);
  const sections = [];
  let current = {
    heading: 'Overview',
    blocks: [],
    paragraphs: [],
    bullets: [],
    tableLines: [],
  };
  let pendingBullets = [];

  const flushBullets = () => {
    if (pendingBullets.length > 0) {
      current.blocks.push({ type: 'bullets', items: pendingBullets });
      current.bullets.push(...pendingBullets);
      pendingBullets = [];
    }
  };

  const flushTable = () => {
    if (current.tableLines.length >= 2) {
      const parseRow = (rowStr) =>
        rowStr
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(current.tableLines[0]);
      const dataRows = current.tableLines
        .slice(1)
        .filter((r) => !/^[\|\s:-]+$/.test(r))
        .map(parseRow)
        .filter((r) => r.length > 0);
      if (headers.length > 0 && dataRows.length > 0) {
        const tableObj = { headers, rows: dataRows };
        current.blocks.push({ type: 'table', table: tableObj });
        current.table = tableObj;
      }
    }
    current.tableLines = [];
  };

  const pushCurrent = () => {
    flushBullets();
    flushTable();
    if (current.blocks.length > 0) {
      const cleaned = { heading: current.heading, blocks: current.blocks };
      if (current.paragraphs.length > 0) cleaned.paragraphs = current.paragraphs;
      if (current.bullets.length > 0) cleaned.bullets = current.bullets;
      if (current.table) cleaned.table = current.table;
      sections.push(cleaned);
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushBullets();
      flushTable();
      continue;
    }

    if (line.startsWith('## ')) {
      pushCurrent();
      current = {
        heading: line.replace(/^##\s+/, '').trim(),
        blocks: [],
        paragraphs: [],
        bullets: [],
        tableLines: [],
      };
    } else if (line.startsWith('### ') || line.startsWith('#### ')) {
      flushBullets();
      flushTable();
      const sub = line.replace(/^#{3,4}\s+/, '').trim();
      if (sub) {
        current.blocks.push({ type: 'subheading', text: sub });
      }
    } else if (line.startsWith('|') && line.endsWith('|')) {
      flushBullets();
      current.tableLines.push(line);
    } else if (/^([-*]|\d+\.)\s+/.test(line)) {
      flushTable();
      const item = line
        .replace(/^([-*]|\d+\.)\s+/, '')
        .replace(/^\[[ xX]?\]\s*/, '')
        .trim();
      if (item) pendingBullets.push(item);
    } else if (/^\[[ xX]?\]\s+/.test(line)) {
      flushTable();
      const item = line.replace(/^\[[ xX]?\]\s+/, '').trim();
      if (item) pendingBullets.push(item);
    } else {
      flushBullets();
      flushTable();
      const cleanPara = line.replace(/^>\s*/, '').trim();
      if (cleanPara) {
        current.blocks.push({ type: 'paragraph', text: cleanPara });
        current.paragraphs.push(cleanPara);
      }
    }
  }

  pushCurrent();
  return sections;
}

export function blogToGuideFormat(blog) {
  return {
    slug: blog.slug,
    title: blog.title,
    shortTitle: blog.shortTitle || blog.title.slice(0, 42),
    category: blog.category || 'Market Insights',
    readTime: blog.readTime || '5 min read',
    datePublished: blog.datePublished || formatDateISO(),
    dateModified: blog.dateModified || blog.datePublished || formatDateISO(),
    metaTitle: blog.metaTitle || blog.title.slice(0, 60),
    metaDescription: blog.metaDescription || blog.quickAnswer || blog.title,
    quickAnswer: blog.quickAnswer || blog.metaDescription || blog.title,
    keywords: Array.isArray(blog.keywords) ? blog.keywords : [],
    coverImage: blog.coverImage || '',
    sections: Array.isArray(blog.sections) && blog.sections.length > 0
      ? blog.sections
      : parseMarkdownBodyToSections(blog.body),
    relatedAreas: Array.isArray(blog.relatedAreas) && blog.relatedAreas.length > 0
      ? blog.relatedAreas
      : ['dahisar', 'borivali'],
    relatedServices: Array.isArray(blog.relatedServices) && blog.relatedServices.length > 0
      ? blog.relatedServices
      : ['guided-home-buying', 'legal-verification'],
    faqs: Array.isArray(blog.faqs) ? blog.faqs : [],
    isDynamicBlog: true,
    id: blog.id,
    views: blog.views || 0,
  };
}

export async function getBlogs({ includeDrafts = false } = {}) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = includeDrafts
        ? await sql`SELECT data FROM blogs ORDER BY date_published DESC, updated_at DESC`
        : await sql`SELECT data FROM blogs WHERE published = true ORDER BY date_published DESC, updated_at DESC`;
      return rows.map((r) => r.data);
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const blogs = await readStoreFile('blogs.json');
  const filtered = includeDrafts ? blogs : blogs.filter((b) => b.published !== false);
  return [...filtered].sort((a, b) => new Date(b.datePublished) - new Date(a.datePublished));
}

export async function getAllGuidesAndBlogs() {
  const dynamicBlogs = await getBlogs({ includeDrafts: false });
  const converted = dynamicBlogs.map(blogToGuideFormat);
  const existingSlugs = new Set(converted.map((g) => g.slug));
  const staticRemaining = GUIDES.filter((g) => !existingSlugs.has(g.slug));
  return [...converted, ...staticRemaining];
}

export async function getGuideOrBlogBySlug(slug) {
  const all = await getAllGuidesAndBlogs();
  return all.find((g) => g.slug === slug) || null;
}

export async function createBlog(input) {
  const existingBlogs = await getBlogs({ includeDrafts: true });
  const baseSlug = slugify(input.slug || input.title) || `blog-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (
    existingBlogs.some((b) => b.slug === uniqueSlug) ||
    GUIDES.some((g) => g.slug === uniqueSlug)
  ) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const today = formatDateISO();
  const newBlog = {
    id: `blog-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: uniqueSlug,
    title: String(input.title || '').trim(),
    shortTitle: String(input.shortTitle || input.title || '').trim().slice(0, 48),
    category: String(input.category || 'Market Insights').trim(),
    readTime: String(input.readTime || '5 min read').trim(),
    datePublished: today,
    dateModified: today,
    metaTitle: String(input.metaTitle || input.title || '').trim().slice(0, 70),
    metaDescription: String(input.metaDescription || '').trim(),
    quickAnswer: String(input.quickAnswer || '').trim(),
    keywords: Array.isArray(input.keywords) ? input.keywords : [],
    body: String(input.body || '').trim(),
    coverImage: String(input.coverImage || '').trim(),
    faqs: Array.isArray(input.faqs) ? input.faqs : [],
    relatedAreas: Array.isArray(input.relatedAreas) ? input.relatedAreas : ['dahisar', 'borivali'],
    relatedServices: Array.isArray(input.relatedServices)
      ? input.relatedServices
      : ['guided-home-buying', 'legal-verification'],
    published: input.published !== false,
    views: 0,
  };

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      await sql`
        INSERT INTO blogs (id, slug, data, published, date_published)
        VALUES (${newBlog.id}, ${newBlog.slug}, ${JSON.stringify(newBlog)}::jsonb, ${newBlog.published}, ${today})
      `;
      return newBlog;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const blogs = await readStoreFile('blogs.json');
  blogs.unshift(newBlog);
  await writeStoreFile('blogs.json', blogs);
  return newBlog;
}

export async function updateBlog(id, updates) {
  const today = formatDateISO();

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`SELECT data FROM blogs WHERE id = ${id} LIMIT 1`;
      if (!rows[0]) return null;
      const updated = {
        ...rows[0].data,
        ...updates,
        id,
        dateModified: today,
      };
      await sql`
        UPDATE blogs
        SET data = ${JSON.stringify(updated)}::jsonb,
            published = ${updated.published !== false},
            updated_at = NOW()
        WHERE id = ${id}
      `;
      return updated;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const blogs = await readStoreFile('blogs.json');
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx === -1) return null;

  const updated = {
    ...blogs[idx],
    ...updates,
    id: blogs[idx].id,
    dateModified: today,
  };
  blogs[idx] = updated;
  await writeStoreFile('blogs.json', blogs);
  return updated;
}

export async function deleteBlog(id) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`DELETE FROM blogs WHERE id = ${id} RETURNING data`;
      if (!rows[0]) return false;
      await deleteBlobUrlsIfManaged([rows[0].data.coverImage]);
      return true;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const blogs = await readStoreFile('blogs.json');
  const target = blogs.find((b) => b.id === id);
  if (!target) return false;
  const filtered = blogs.filter((b) => b.id !== id);
  await writeStoreFile('blogs.json', filtered);
  await deleteBlobUrlsIfManaged([target.coverImage]);
  return true;
}

/* ==================== ANALYTICS & LEADS ==================== */

function classifySection(pathname = '/') {
  if (pathname.startsWith('/flats')) return 'Flats';
  if (pathname.startsWith('/guides')) return 'Guides';
  if (pathname.startsWith('/areas')) return 'Areas';
  if (pathname.startsWith('/tools')) return 'Tools';
  return 'Home';
}

export async function trackAnalyticsEvent({ type = 'page_view', path: eventPath = '/', slug = '', title = '' }) {
  const today = formatDateISO();
  const evtId = `evt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();

      const viewsInc = type === 'page_view' ? 1 : 0;
      const leadsInc = type === 'lead' ? 1 : 0;
      const waInc = type === 'whatsapp_click' ? 1 : 0;

      await sql`
        INSERT INTO analytics_daily (date, views, leads, whatsapp_clicks)
        VALUES (${today}, ${viewsInc}, ${leadsInc}, ${waInc})
        ON CONFLICT (date) DO UPDATE SET
          views = analytics_daily.views + ${viewsInc},
          leads = analytics_daily.leads + ${leadsInc},
          whatsapp_clicks = analytics_daily.whatsapp_clicks + ${waInc}
      `;

      if (type === 'page_view') {
        const section = classifySection(eventPath);
        await sql`
          INSERT INTO analytics_sections (section, count)
          VALUES (${section}, 1)
          ON CONFLICT (section) DO UPDATE SET count = analytics_sections.count + 1
        `;
        await sql`
          INSERT INTO analytics_pages (path, title, views, last_viewed)
          VALUES (${eventPath}, ${title || eventPath}, 1, NOW())
          ON CONFLICT (path) DO UPDATE SET
            title = EXCLUDED.title,
            views = analytics_pages.views + 1,
            last_viewed = NOW()
        `;
      }

      await sql`
        INSERT INTO analytics_events (id, type, path, title)
        VALUES (${evtId}, ${type}, ${eventPath}, ${title || eventPath})
      `;

      if (eventPath.startsWith('/flats/') || slug) {
        const flatSlug = slug || eventPath.replace('/flats/', '').split('/')[0];
        if (flatSlug) {
          if (type === 'page_view') {
            await sql`
              UPDATE flats
              SET data = jsonb_set(data, '{views}', to_jsonb(COALESCE((data->>'views')::int, 0) + 1))
              WHERE slug = ${flatSlug}
            `;
          } else if (type === 'whatsapp_click' || type === 'lead') {
            await sql`
              UPDATE flats
              SET data = jsonb_set(data, '{inquiries}', to_jsonb(COALESCE((data->>'inquiries')::int, 0) + 1))
              WHERE slug = ${flatSlug}
            `;
          }
        }
      }

      if (eventPath.startsWith('/guides/') && type === 'page_view') {
        const guideSlug = eventPath.replace('/guides/', '').split('/')[0];
        if (guideSlug) {
          await sql`
            UPDATE blogs
            SET data = jsonb_set(data, '{views}', to_jsonb(COALESCE((data->>'views')::int, 0) + 1))
            WHERE slug = ${guideSlug}
          `;
        }
      }

      return { ok: true };
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const analytics = await readStoreFile('analytics.json');
  let dayEntry = analytics.daily.find((d) => d.date === today);
  if (!dayEntry) {
    dayEntry = { date: today, views: 0, leads: 0, whatsappClicks: 0 };
    analytics.daily.push(dayEntry);
    if (analytics.daily.length > 60) {
      analytics.daily = analytics.daily.slice(-60);
    }
  }

  if (type === 'page_view') {
    analytics.totalViews = (analytics.totalViews || 0) + 1;
    dayEntry.views += 1;
    const section = classifySection(eventPath);
    analytics.sections[section] = (analytics.sections[section] || 0) + 1;
    if (!analytics.pages) analytics.pages = {};
    const existingPage = analytics.pages[eventPath] || { path: eventPath, title: title || eventPath, views: 0 };
    existingPage.views += 1;
    if (title) existingPage.title = title;
    existingPage.lastViewed = new Date().toISOString();
    analytics.pages[eventPath] = existingPage;
  } else if (type === 'whatsapp_click') {
    analytics.totalWhatsappClicks = (analytics.totalWhatsappClicks || 0) + 1;
    dayEntry.whatsappClicks += 1;
  } else if (type === 'call_click') {
    analytics.totalCallClicks = (analytics.totalCallClicks || 0) + 1;
  } else if (type === 'share_click') {
    analytics.totalShareClicks = (analytics.totalShareClicks || 0) + 1;
  } else if (type === 'lead') {
    analytics.totalLeads = (analytics.totalLeads || 0) + 1;
    dayEntry.leads += 1;
  }

  analytics.recentEvents = [
    {
      id: evtId,
      type,
      path: eventPath,
      title: title || eventPath,
      timestamp: new Date().toISOString(),
    },
    ...(analytics.recentEvents || []),
  ].slice(0, 30);

  await writeStoreFile('analytics.json', analytics);

  if (eventPath.startsWith('/flats/') || slug) {
    const flatSlug = slug || eventPath.replace('/flats/', '').split('/')[0];
    if (flatSlug) {
      const flats = await readStoreFile('flats.json');
      const idx = flats.findIndex((f) => f.slug === flatSlug);
      if (idx !== -1) {
        if (type === 'page_view') flats[idx].views = (flats[idx].views || 0) + 1;
        if (type === 'whatsapp_click' || type === 'lead') {
          flats[idx].inquiries = (flats[idx].inquiries || 0) + 1;
        }
        await writeStoreFile('flats.json', flats);
      }
    }
  }

  if (eventPath.startsWith('/guides/') && type === 'page_view') {
    const guideSlug = eventPath.replace('/guides/', '').split('/')[0];
    if (guideSlug) {
      const blogs = await readStoreFile('blogs.json');
      const idx = blogs.findIndex((b) => b.slug === guideSlug);
      if (idx !== -1) {
        blogs[idx].views = (blogs[idx].views || 0) + 1;
        await writeStoreFile('blogs.json', blogs);
      }
    }
  }

  return { ok: true };
}

export async function getLeads() {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`SELECT data FROM leads ORDER BY created_at DESC LIMIT 200`;
      return rows.map((r) => r.data);
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const leads = await readStoreFile('leads.json');
  return [...leads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function updateLead(id, updates) {
  const cleanUpdates = {};
  if (updates.status !== undefined) cleanUpdates.status = String(updates.status).trim();
  if (updates.notes !== undefined) cleanUpdates.notes = String(updates.notes).slice(0, 500);
  cleanUpdates.updatedAt = new Date().toISOString();

  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      const rows = await sql`SELECT data FROM leads WHERE id = ${id} LIMIT 1`;
      if (!rows[0]) return null;
      const updated = { ...rows[0].data, ...cleanUpdates, id };
      await sql`
        UPDATE leads
        SET data = ${JSON.stringify(updated)}::jsonb
        WHERE id = ${id}
      `;
      return updated;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const leads = await readStoreFile('leads.json');
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  leads[idx] = { ...leads[idx], ...cleanUpdates, id };
  await writeStoreFile('leads.json', leads);
  return leads[idx];
}

export async function recordLead(leadData) {
  const entry = {
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    name: leadData.name || '',
    phone: leadData.phone || '',
    email: leadData.email || '',
    location: leadData.location || '',
    budget: leadData.budget || '',
    bhk: leadData.bhk || '',
    timeline: leadData.timeline || '',
    source: leadData.source || 'website',
    createdAt: new Date().toISOString(),
  };

  let savedInDb = false;
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();
      await sql`
        INSERT INTO leads (id, data, created_at)
        VALUES (${entry.id}, ${JSON.stringify(entry)}::jsonb, ${entry.createdAt})
      `;
      savedInDb = true;
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }
  if (!savedInDb) {
    const leads = await readStoreFile('leads.json');
    leads.unshift(entry);
    await writeStoreFile('leads.json', leads.slice(0, 200));
  }

  await trackAnalyticsEvent({
    type: 'lead',
    path: leadData.source ? `/${leadData.source}` : '/',
    slug: leadData.flatSlug || '',
    title: `Lead: ${entry.name} (${entry.location || 'Mumbai'})`,
  });

  return entry;
}

export async function resetAnalytics() {
  if (hasDatabase()) {
    await ensureDbSchema(SEED_FNS);
    const sql = getSql();
    await Promise.all([
      sql`TRUNCATE TABLE analytics_daily, analytics_sections, analytics_events, analytics_pages`,
      sql`UPDATE flats SET data = jsonb_set(jsonb_set(data, '{views}', '0'), '{inquiries}', '0')`,
      sql`UPDATE blogs SET data = jsonb_set(data, '{views}', '0')`,
    ]);
    return { ok: true };
  }

  await writeStoreFile('analytics.json', buildSeedAnalytics());
  return { ok: true };
}

export async function getAnalyticsSummary(days = 14) {
  if (hasDatabase()) {
    try {
      await ensureDbSchema(SEED_FNS);
      const sql = getSql();

      const [flats, blogs, leads, dailyRows, totalsRows, sectionRows, eventRows, pageRows, interactionRows] = await Promise.all([
        getFlats({ includeDrafts: true }),
        getBlogs({ includeDrafts: true }),
        getLeads(),
        sql`SELECT date, views, leads, whatsapp_clicks AS "whatsappClicks" FROM analytics_daily ORDER BY date DESC LIMIT ${days}`,
        sql`SELECT COALESCE(SUM(views), 0)::int AS total_views, COALESCE(SUM(leads), 0)::int AS total_leads, COALESCE(SUM(whatsapp_clicks), 0)::int AS total_wa FROM analytics_daily`,
        sql`SELECT section, count FROM analytics_sections`,
        sql`SELECT id, type, path, title, created_at AS timestamp FROM analytics_events ORDER BY created_at DESC LIMIT 15`,
        sql`SELECT path, title, views FROM analytics_pages ORDER BY views DESC LIMIT 10`,
        sql`SELECT COALESCE(SUM(CASE WHEN type = 'call_click' THEN 1 ELSE 0 END), 0)::int AS calls, COALESCE(SUM(CASE WHEN type = 'share_click' THEN 1 ELSE 0 END), 0)::int AS shares FROM analytics_events`,
      ]);

      const slicedDaily = [...dailyRows].reverse();
      const periodViews = slicedDaily.reduce((s, d) => s + (d.views || 0), 0);
      const periodLeads = slicedDaily.reduce((s, d) => s + (d.leads || 0), 0);
      const periodWhatsapp = slicedDaily.reduce((s, d) => s + (d.whatsappClicks || 0), 0);

      const sections = {};
      for (const r of sectionRows) {
        sections[r.section] = r.count;
      }

      return {
        storageMode: 'postgres',
        kpis: {
          totalViews: totalsRows[0]?.total_views || periodViews,
          periodViews,
          totalLeads: totalsRows[0]?.total_leads || leads.length,
          periodLeads,
          totalWhatsappClicks: totalsRows[0]?.total_wa || periodWhatsapp,
          totalCallClicks: interactionRows[0]?.calls || 0,
          totalShareClicks: interactionRows[0]?.shares || 0,
          activeFlats: flats.filter((f) => f.published !== false).length,
          totalFlats: flats.length,
          publishedBlogs: blogs.filter((b) => b.published !== false).length + GUIDES.length,
          dynamicBlogs: blogs.length,
          conversionRate: periodViews > 0 ? Number((((periodLeads + periodWhatsapp) / periodViews) * 100).toFixed(1)) : 0,
        },
        daily: slicedDaily,
        sections,
        topPages: pageRows,
        topFlats: [...flats]
          .sort((a, b) => (b.views || 0) - (a.views || 0))
          .slice(0, 5)
          .map((f) => ({ id: f.id, slug: f.slug, title: f.title, areaName: f.areaName, views: f.views || 0, inquiries: f.inquiries || 0 })),
        topBlogs: [...blogs]
          .sort((a, b) => (b.views || 0) - (a.views || 0))
          .slice(0, 5)
          .map((b) => ({ id: b.id, slug: b.slug, title: b.title, category: b.category, views: b.views || 0 })),
        recentEvents: eventRows,
        recentLeads: leads.slice(0, 15),
      };
    } catch (err) {
      if (!isLocalNetworkFallback(err)) throw err;
    }
  }

  const [analytics, flats, blogs, leads] = await Promise.all([
    readStoreFile('analytics.json'),
    getFlats({ includeDrafts: true }),
    getBlogs({ includeDrafts: true }),
    getLeads(),
  ]);

  const slicedDaily = (analytics.daily || []).slice(-days);
  const periodViews = slicedDaily.reduce((s, d) => s + (d.views || 0), 0);
  const periodLeads = slicedDaily.reduce((s, d) => s + (d.leads || 0), 0);
  const periodWhatsapp = slicedDaily.reduce((s, d) => s + (d.whatsappClicks || 0), 0);
  const topPages = Object.values(analytics.pages || {})
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 10);

  return {
    storageMode: 'local-json',
    kpis: {
      totalViews: analytics.totalViews || periodViews,
      periodViews,
      totalLeads: analytics.totalLeads || leads.length,
      periodLeads,
      totalWhatsappClicks: analytics.totalWhatsappClicks || periodWhatsapp,
      totalCallClicks: analytics.totalCallClicks || 0,
      totalShareClicks: analytics.totalShareClicks || 0,
      activeFlats: flats.filter((f) => f.published !== false).length,
      totalFlats: flats.length,
      publishedBlogs: blogs.filter((b) => b.published !== false).length + GUIDES.length,
      dynamicBlogs: blogs.length,
      conversionRate: periodViews > 0 ? Number((((periodLeads + periodWhatsapp) / periodViews) * 100).toFixed(1)) : 0,
    },
    daily: slicedDaily,
    sections: analytics.sections || {},
    topPages,
    topFlats: [...flats]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map((f) => ({ id: f.id, slug: f.slug, title: f.title, areaName: f.areaName, views: f.views || 0, inquiries: f.inquiries || 0 })),
    topBlogs: [...blogs]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map((b) => ({ id: b.id, slug: b.slug, title: b.title, category: b.category, views: b.views || 0 })),
    recentEvents: (analytics.recentEvents || []).slice(0, 15),
    recentLeads: leads.slice(0, 15),
  };
}
