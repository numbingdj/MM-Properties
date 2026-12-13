import { revalidatePath } from 'next/cache';
import { createBlog, getAllGuidesAndBlogs } from '@/lib/store';
import { ensureDbSchema, getSql, hasDatabase } from '@/lib/db';

const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-120b';

const VALID_CATEGORIES = [
  'Market Insights',
  'Legal & Compliance',
  'Costs & Finance',
  'Locality Guide',
  'Buyer Checklist',
  'Redevelopment',
];

const VALID_AREAS = ['dahisar', 'borivali', 'kandivali', 'malad', 'goregaon', 'mira-road', 'bhayander', 'andheri-west'];
const VALID_SERVICES = ['guided-home-buying', 'property-reports', 'fair-price-analysis', 'negotiation-support', 'legal-verification'];

const TREND_SEEDS = [
  'mumbai flat buying',
  'dahisar borivali flat',
  'maharera verification',
  'mumbai stamp duty',
  'redevelopment flat mumbai',
  '2 bhk flat western suburbs mumbai',
];

async function fetchAutocompleteKeywords(seed) {
  try {
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&gl=in&hl=en&q=${encodeURIComponent(seed)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.[1]) ? data[1].slice(0, 6).map(String) : [];
  } catch {
    return [];
  }
}

async function fetchMumbaiRealEstateNews() {
  try {
    const url =
      'https://news.google.com/rss/search?q=Mumbai+real+estate+OR+MahaRERA+OR+BMC+housing&hl=en-IN&gl=IN&ceid=IN:en';
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const titles = [];
    const regex = /<item>[\s\S]*?<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/g;
    let match;
    while ((match = regex.exec(xml)) !== null && titles.length < 10) {
      const clean = match[1].replace(/<[^>]+>/g, '').trim();
      if (clean) titles.push(clean);
    }
    return titles;
  } catch {
    return [];
  }
}

export async function researchTrendingKeywords() {
  const [newsHeadlines, ...suggestLists] = await Promise.all([
    fetchMumbaiRealEstateNews(),
    ...TREND_SEEDS.map((s) => fetchAutocompleteKeywords(s)),
  ]);

  const keywords = Array.from(new Set(suggestLists.flat().map((k) => k.trim()).filter(Boolean)));
  return {
    keywords,
    newsHeadlines,
  };
}

export async function generateFullBlogFromTitle({ title: inputTitle, notes = '', category: preferredCategory = '' }) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured.');
  }

  const systemPrompt = `You are a senior Mumbai real estate editor and SEO strategist writing for MM Properties (MahaRERA Registration: A51800020919), a buyer-side property advisory covering Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander, and Andheri West.

Given a blog title (and optional notes/trend context), generate a complete, authoritative, helpful blog article in JSON format.

Requirements:
- Tone: Clear, objective, practical, Mumbai homebuyer-focused (mention MahaRERA, RERA carpet area, OC/CC, BMC stamp duty, Metro 2A/7, Western Express Highway, or society checks where relevant).
- Category MUST be one of: ${VALID_CATEGORIES.join(', ')}.
- relatedAreas MUST be 2–3 slugs from: ${VALID_AREAS.join(', ')}.
- relatedServices MUST be 2 slugs from: ${VALID_SERVICES.join(', ')}.
- body MUST be rich Markdown containing:
  - 3 to 4 "## Section Heading" sections (use ### for subheadings only when needed)
  - Informative paragraphs
  - Clean "- bullet point" lists (NEVER put "[ ]" or "[x]" checkboxes inside bullets)
  - At least one Markdown pipe table ("| Header 1 | Header 2 | Header 3 |" with "| --- | --- | --- |" separator row and 3–4 data rows) comparing costs, timelines, pockets, or checks.
- faqs MUST be an array of 3 realistic { "question": string, "answer": string } objects.
- ALL fields (title, shortTitle, category, readTime, quickAnswer, metaTitle, metaDescription, keywords, body, faqs, relatedAreas, relatedServices) MUST be non-empty.

Return ONLY valid JSON matching:
{
  "title": string,
  "shortTitle": string,
  "category": string,
  "readTime": string,
  "quickAnswer": string,
  "metaTitle": string,
  "metaDescription": string,
  "keywords": string[],
  "body": string,
  "faqs": [{ "question": string, "answer": string }],
  "relatedAreas": string[],
  "relatedServices": string[]
}`;

  const userPrompt = `Title: ${inputTitle}${preferredCategory ? `\nPreferred Category: ${preferredCategory}` : ''}${notes ? `\nExtra Notes/Focus: ${notes}` : ''}`;

  const validateBlogFields = (blog) => {
    const missing = [];
    if (!blog.title || blog.title.length < 10) missing.push('title');
    if (!blog.quickAnswer || blog.quickAnswer.length < 25) missing.push('quickAnswer');
    if (!blog.metaDescription || blog.metaDescription.length < 40) missing.push('metaDescription');
    if (!blog.body || blog.body.length < 300 || (blog.body.match(/^##\s+/gm) || []).length < 2) {
      missing.push('body (with at least 2 ## sections)');
    }
    if (!blog.faqs || blog.faqs.length < 1) missing.push('faqs');
    if (!blog.coverImage) missing.push('coverImage');
    return missing;
  };

  const callGroqAndFormat = async (extraInstruction = '') => {
    const res = await fetch(GROQ_CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.35,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: extraInstruction ? `${userPrompt}\n\nIMPORTANT: ${extraInstruction}` : userPrompt,
          },
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Groq blog generation failed (${res.status}): ${errText.slice(0, 200)}`);
    }

    const data = await res.json();
    const raw = JSON.parse(data?.choices?.[0]?.message?.content || '{}');

    const title = String(raw.title || inputTitle).trim();
    const category = VALID_CATEGORIES.includes(raw.category)
      ? raw.category
      : VALID_CATEGORIES.includes(preferredCategory)
      ? preferredCategory
      : 'Market Insights';
    const readTime = String(raw.readTime || '5 min read').trim();

    const coverImage = `/api/og/blog?title=${encodeURIComponent(title)}&category=${encodeURIComponent(category)}&readTime=${encodeURIComponent(readTime)}`;

    return {
      title,
      shortTitle: String(raw.shortTitle || title).trim().slice(0, 48),
      category,
      readTime,
      quickAnswer: String(raw.quickAnswer || '').trim(),
      metaTitle: String(raw.metaTitle || title).trim().slice(0, 65),
      metaDescription: String(raw.metaDescription || raw.quickAnswer || title).trim().slice(0, 165),
      keywords: Array.isArray(raw.keywords) ? raw.keywords.map((k) => String(k).trim()).filter(Boolean).slice(0, 8) : [],
      body: String(raw.body || '').trim(),
      faqs: Array.isArray(raw.faqs)
        ? raw.faqs
            .filter((f) => f?.question && f?.answer)
            .map((f) => ({ question: String(f.question).trim(), answer: String(f.answer).trim() }))
            .slice(0, 4)
        : [],
      relatedAreas: Array.isArray(raw.relatedAreas)
        ? raw.relatedAreas.filter((a) => VALID_AREAS.includes(a)).slice(0, 3)
        : ['dahisar', 'borivali'],
      relatedServices: Array.isArray(raw.relatedServices)
        ? raw.relatedServices.filter((s) => VALID_SERVICES.includes(s)).slice(0, 2)
        : ['guided-home-buying', 'legal-verification'],
      coverImage,
    };
  };

  let formatted = await callGroqAndFormat();
  let missing = validateBlogFields(formatted);

  if (missing.length > 0) {
    formatted = await callGroqAndFormat(
      `Your previous output was missing or too short on: ${missing.join(', ')}. Ensure every required field is complete.`
    );
    missing = validateBlogFields(formatted);
    if (missing.length > 0) {
      throw new Error(`Generated blog was incomplete (missing: ${missing.join(', ')}). Aborted publishing.`);
    }
  }

  return formatted;
}

async function selectTrendingTopicWithGroq({ keywords, newsHeadlines, existingTitles }) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error('GROQ_API_KEY is not configured.');

  const prompt = `You are an SEO Growth Strategist for MM Properties (Mumbai Western Suburbs real estate: Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander, Andheri West).

Live Google Autocomplete Search Queries in India:
${keywords.slice(0, 30).map((k) => `- ${k}`).join('\n') || '- mumbai flat buying guide\n- maharera verification mumbai'}

Recent Mumbai Real Estate News Headlines:
${newsHeadlines.slice(0, 10).map((h) => `- ${h}`).join('\n') || '- Mumbai Western Suburbs residential demand'}

Already Published Articles (DO NOT repeat these topics):
${existingTitles.map((t) => `- ${t}`).join('\n')}

Pick ONE high-search-intent, trending Mumbai homebuyer topic not yet covered above, and propose an engaging SEO blog title + target keyword + category.
Return ONLY JSON:
{
  "selectedKeyword": string,
  "title": string,
  "category": string,
  "angle": string
}`;

  const res = await fetch(GROQ_CHAT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Topic selection failed (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return JSON.parse(data?.choices?.[0]?.message?.content || '{}');
}

async function checkAndMarkExecutionId(executionId, scheduleName) {
  if (!executionId || !hasDatabase()) return false;
  try {
    await ensureDbSchema();
    const sql = getSql();
    const existing = await sql`SELECT execution_id FROM schedule_runs WHERE execution_id = ${executionId} LIMIT 1`;
    if (existing.length > 0) return true;
    await sql`
      INSERT INTO schedule_runs (execution_id, schedule_name)
      VALUES (${executionId}, ${scheduleName})
      ON CONFLICT (execution_id) DO NOTHING
    `;
    return false;
  } catch {
    return false;
  }
}

async function updateExecutionResult(executionId, blogSlug) {
  if (!executionId || !hasDatabase()) return;
  try {
    const sql = getSql();
    await sql`UPDATE schedule_runs SET blog_slug = ${blogSlug} WHERE execution_id = ${executionId}`;
  } catch {
    // ignore
  }
}

export async function runTrendingBlogPipeline({ executionId = '', scheduleName = 'trending-real-estate-blog' } = {}) {
  const alreadyRan = await checkAndMarkExecutionId(executionId, scheduleName);
  if (alreadyRan) {
    return { skipped: true, reason: 'duplicate_execution', executionId };
  }

  const [trends, existing] = await Promise.all([
    researchTrendingKeywords(),
    getAllGuidesAndBlogs().catch(() => []),
  ]);

  const existingTitles = existing.map((g) => g.title);
  const topic = await selectTrendingTopicWithGroq({
    keywords: trends.keywords,
    newsHeadlines: trends.newsHeadlines,
    existingTitles,
  });

  const targetTitle = String(topic?.title || 'Mumbai Western Suburbs Flat Buying Trends (2026)').trim();
  const generated = await generateFullBlogFromTitle({
    title: targetTitle,
    category: topic?.category || '',
    notes: `Target trending keyword: ${topic?.selectedKeyword || ''}. Angle: ${topic?.angle || ''}`,
  });

  const savedBlog = await createBlog({
    ...generated,
    published: true,
  });

  await updateExecutionResult(executionId, savedBlog.slug);

  try {
    revalidatePath('/');
    revalidatePath('/guides');
    revalidatePath(`/guides/${savedBlog.slug}`);
    revalidatePath('/sitemap.xml');
  } catch {
    // revalidatePath may throw outside Next.js request context; safe to ignore
  }

  return {
    skipped: false,
    trendingKeywordsFound: trends.keywords.slice(0, 10),
    selectedKeyword: topic?.selectedKeyword || '',
    blog: savedBlog,
  };
}
