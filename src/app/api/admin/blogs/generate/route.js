import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';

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

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'GROQ_API_KEY is not configured.' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const inputTitle = String(body?.title || '').trim();
    const notes = String(body?.notes || '').trim();
    const preferredCategory = String(body?.category || '').trim();

    if (inputTitle.length < 5) {
      return NextResponse.json({ error: 'Please enter a blog title (at least 5 characters).' }, { status: 400 });
    }

    const systemPrompt = `You are a senior Mumbai real estate editor and SEO strategist writing for MM Properties (MahaRERA Registration: A51800020919), a buyer-side property advisory covering Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander, and Andheri West.

Given ONLY a blog title (and optional notes), generate a complete, authoritative, helpful blog article in JSON format.

Requirements:
- Tone: Clear, objective, practical, Mumbai homebuyer-focused (mention MahaRERA, RERA carpet area, OC/CC, BMC stamp duty, Metro 2A/7, Western Express Highway, or society checks where relevant).
- Category MUST be one of: ${VALID_CATEGORIES.join(', ')}.
- relatedAreas MUST be 2–3 slugs from: ${VALID_AREAS.join(', ')}.
- relatedServices MUST be 2 slugs from: ${VALID_SERVICES.join(', ')}.
- body MUST be rich Markdown containing:
  - 3 to 4 "## Section Heading" sections
  - Informative paragraphs
  - At least one "- bullet point" checklist
  - At least one Markdown pipe table ("| Header 1 | Header 2 | Header 3 |" with "| --- | --- | --- |" separator row and 3–4 data rows) comparing costs, timelines, pockets, or checks.
- faqs MUST be an array of 3 realistic { "question": string, "answer": string } objects.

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
          { role: 'user', content: userPrompt },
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

    const generated = {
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

    return NextResponse.json({ generated, model: MODEL });
  } catch (error) {
    console.error('AI blog generation failed:', error);
    return NextResponse.json(
      { error: error?.message || 'Could not generate blog post with AI.' },
      { status: 500 }
    );
  }
}
