import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const GROQ_BASE_URL = 'https://api.groq.com/openai/v1';
const WHISPER_MODEL = 'whisper-large-v3-turbo';
const EXTRACTION_MODEL = 'openai/gpt-oss-120b';
const MAX_AUDIO_BYTES = 25 * 1024 * 1024; // 25 MB Groq Whisper limit

const VALID_BHK = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Studio', 'Penthouse'];
const VALID_AREAS = [
  { slug: 'dahisar', name: 'Dahisar' },
  { slug: 'borivali', name: 'Borivali' },
  { slug: 'kandivali', name: 'Kandivali' },
  { slug: 'malad', name: 'Malad' },
  { slug: 'goregaon', name: 'Goregaon' },
  { slug: 'mira-road', name: 'Mira Road' },
  { slug: 'bhayander', name: 'Bhayander' },
  { slug: 'andheri-west', name: 'Andheri West' },
];
const VALID_STATUS = ['Ready to Move', 'Under Construction', 'Resale'];

function normalizeAreaSlug(rawSlug, rawText = '') {
  const validSlugs = new Set(VALID_AREAS.map((a) => a.slug));
  const candidate = String(rawSlug || '').toLowerCase().trim();
  if (validSlugs.has(candidate)) return candidate;

  const combined = `${candidate} ${rawText}`.toLowerCase();
  if (combined.includes('borivali')) return 'borivali';
  if (combined.includes('kandivali')) return 'kandivali';
  if (combined.includes('malad')) return 'malad';
  if (combined.includes('goregaon')) return 'goregaon';
  if (combined.includes('mira')) return 'mira-road';
  if (combined.includes('bhayander') || combined.includes('bhayandar')) return 'bhayander';
  if (combined.includes('andheri')) return 'andheri-west';
  return 'dahisar';
}

function normalizeBhk(rawBhk) {
  const s = String(rawBhk || '').toLowerCase();
  if (s.includes('studio') || s.includes('1 rk')) return 'Studio';
  if (s.includes('penthouse')) return 'Penthouse';
  if (s.includes('4')) return '4 BHK';
  if (s.includes('3')) return '3 BHK';
  if (s.includes('1')) return '1 BHK';
  if (s.includes('2')) return '2 BHK';
  return VALID_BHK.includes(rawBhk) ? rawBhk : '2 BHK';
}

function normalizeStatus(rawStatus) {
  if (VALID_STATUS.includes(rawStatus)) return rawStatus;
  const s = String(rawStatus || '').toLowerCase();
  if (s.includes('under') || s.includes('construction') || s.includes('upcoming')) {
    return 'Under Construction';
  }
  if (s.includes('resale') || s.includes('old')) return 'Resale';
  return 'Ready to Move';
}

function sanitizeExtracted(raw, transcript) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const areaSlug = normalizeAreaSlug(obj.areaSlug, `${obj.locality || ''} ${transcript}`);
  const bhk = normalizeBhk(obj.bhk);
  const status = normalizeStatus(obj.status);

  const priceLakhs = Math.max(0, Math.round(Number(obj.priceLakhs) || 0));
  let priceDisplay = String(obj.priceDisplay || '').trim();
  if (!priceDisplay && priceLakhs > 0) {
    priceDisplay =
      priceLakhs >= 100
        ? `₹${(priceLakhs / 100).toFixed(2).replace(/\.00$/, '')} Cr`
        : `₹${priceLakhs} Lakh`;
  }

  const amenities = Array.isArray(obj.amenities)
    ? obj.amenities.map((a) => String(a).trim()).filter(Boolean).slice(0, 12)
    : [];

  const highlights = Array.isArray(obj.highlights)
    ? obj.highlights.map((h) => String(h).trim()).filter(Boolean).slice(0, 6)
    : [];

  return {
    title: String(obj.title || '').trim(),
    bhk,
    areaSlug,
    locality: String(obj.locality || '').trim(),
    priceDisplay,
    priceLakhs,
    carpetAreaSqft: Math.max(0, Math.round(Number(obj.carpetAreaSqft) || 0)),
    status,
    possession: String(obj.possession || (status === 'Ready to Move' ? 'Immediate' : '')).trim(),
    reraId: String(obj.reraId || '').trim(),
    floor: String(obj.floor || '').trim(),
    parking: String(obj.parking || '').trim(),
    facing: String(obj.facing || '').trim(),
    amenities,
    highlights,
    description: String(obj.description || '').trim(),
    featured: Boolean(obj.featured),
  };
}

async function transcribeAudioWithGroq(file, apiKey) {
  const form = new FormData();
  form.append('file', file, file.name || 'voice-note.webm');
  form.append('model', WHISPER_MODEL);
  form.append('response_format', 'json');
  form.append(
    'prompt',
    'Mumbai real estate flat listing: Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander, Andheri West, 1 BHK, 2 BHK, 3 BHK, Crore, Lakh, RERA carpet area, MahaRERA, OC received, stilt parking, podium parking, Vastu, Western Express Highway, Link Road.'
  );

  const res = await fetch(`${GROQ_BASE_URL}/audio/transcriptions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Whisper transcription failed (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return String(data?.text || '').trim();
}

async function extractFlatJsonWithGroq(rawText, apiKey) {
  const systemPrompt = `You are a Mumbai real estate listing assistant for MM Properties (Dahisar–Andheri West corridor).
Convert the user's spoken transcript or rough text dump into a clean, accurate JSON object for a flat listing form.

Rules:
- Return ONLY a valid JSON object matching the exact keys below.
- Do NOT invent RERA IDs, floor numbers, or prices that are not mentioned or strongly implied; leave unknown strings as "".
- Normalize Indian currency:
  - Example: "1.35 cr" or "1 crore 35 lakh" -> priceDisplay: "₹1.35 Cr", priceLakhs: 135
  - Example: "85L" or "85 lakhs" -> priceDisplay: "₹85 Lakh", priceLakhs: 85
- bhk MUST be one of: "1 BHK", "2 BHK", "3 BHK", "4 BHK", "Studio", "Penthouse".
- areaSlug MUST be one of: "dahisar", "borivali", "kandivali", "malad", "goregaon", "mira-road", "bhayander", "andheri-west".
- status MUST be one of: "Ready to Move", "Under Construction", "Resale".
- title: Write a crisp, appealing Mumbai property title (e.g., "2 BHK Corner Flat Near Dahisar East Metro").
- description: Write a clean 2–3 sentence buyer-focused summary in professional English.
- highlights: Array of 2–4 concise bullet strings highlighting key selling points.
- amenities: Array of clean amenity names (e.g., ["Covered Stilt Parking", "Lift", "24x7 Security"]).

Required JSON schema:
{
  "title": string,
  "bhk": string,
  "areaSlug": string,
  "locality": string,
  "priceDisplay": string,
  "priceLakhs": number,
  "carpetAreaSqft": number,
  "status": string,
  "possession": string,
  "reraId": string,
  "floor": string,
  "parking": string,
  "facing": string,
  "amenities": string[],
  "highlights": string[],
  "description": string,
  "featured": boolean
}`;

  const res = await fetch(`${GROQ_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: EXTRACTION_MODEL,
      temperature: 0.1,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Extract flat listing details from:\n\n${rawText}` },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`AI extraction failed (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content || '{}';
  return JSON.parse(content);
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GROQ_API_KEY is not configured on the server.' },
      { status: 503 }
    );
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let transcript = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const audio = formData.get('audio');
      if (!audio || typeof audio.arrayBuffer !== 'function') {
        return NextResponse.json({ error: 'No audio recording was provided.' }, { status: 400 });
      }
      if (audio.size > MAX_AUDIO_BYTES) {
        return NextResponse.json({ error: 'Audio file exceeds 25 MB limit.' }, { status: 413 });
      }
      transcript = await transcribeAudioWithGroq(audio, apiKey);
      if (!transcript) {
        return NextResponse.json(
          { error: 'Could not detect speech in the recording. Please try speaking closer to the mic.' },
          { status: 422 }
        );
      }
    } else {
      const body = await request.json();
      transcript = String(body?.text || '').trim();
      if (transcript.length < 8) {
        return NextResponse.json(
          { error: 'Please enter a few more details about the flat before extracting.' },
          { status: 400 }
        );
      }
    }

    const rawExtracted = await extractFlatJsonWithGroq(transcript, apiKey);
    const extracted = sanitizeExtracted(rawExtracted, transcript);

    return NextResponse.json({
      transcript,
      extracted,
      models: {
        stt: contentType.includes('multipart/form-data') ? WHISPER_MODEL : null,
        llm: EXTRACTION_MODEL,
      },
    });
  } catch (error) {
    console.error('AI flat parse failed:', error);
    return NextResponse.json(
      { error: error?.message || 'Could not process listing details with AI.' },
      { status: 500 }
    );
  }
}
