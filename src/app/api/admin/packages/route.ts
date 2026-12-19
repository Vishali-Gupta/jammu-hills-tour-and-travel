import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const DATA_PATH = path.join(process.cwd(), 'src', 'data', 'packages.json');

const itineraryDaySchema = z.object({
  dayNumber: z.number().int().min(1),
  title: z.string().min(1),
  description: z.string(),
  overnightLocation: z.string(),
  meals: z.array(z.string()),
});

const packageSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(2),
  slug: z.string().min(2),
  summary: z.string().min(2),
  description: z.string().min(2),
  category: z.enum([
    'family',
    'honeymoon',
    'luxury',
    'budget',
    'pilgrimage',
    'adventure',
    'combined',
  ]),
  durationDays: z.number().int().min(1),
  durationNights: z.number().int().min(0),
  startingPriceInr: z.number().int().nonnegative().nullable(),
  priceBasis: z.string(),
  maxGroupSize: z.number().int().min(1),
  startLocation: z.string().min(1),
  bestSeason: z.string(),
  coverImageUrl: z.string().min(1),
  galleryImages: z.array(z.string()),
  destinationIds: z.array(z.string()),
  inclusions: z.array(z.string()),
  exclusions: z.array(z.string()),
  itinerary: z.array(itineraryDaySchema),
  isFeatured: z.boolean(),
  status: z.enum(['draft', 'published', 'archived']),
});

const packagesArraySchema = z.array(packageSchema);

export async function GET() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  const raw = await fs.readFile(DATA_PATH, 'utf8');
  return NextResponse.json(JSON.parse(raw));
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json(
      { error: 'Admin JSON writing is only enabled in local development mode.' },
      { status: 403 }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = packagesArraySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid package data', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const slugs = parsed.data.map((p) => p.slug);
    if (new Set(slugs).size !== slugs.length) {
      return NextResponse.json(
        { error: 'Each package must have a unique URL slug.' },
        { status: 400 }
      );
    }

    await fs.writeFile(DATA_PATH, `${JSON.stringify(parsed.data, null, 2)}\n`, 'utf8');
    return NextResponse.json({ ok: true, count: parsed.data.length });
  } catch {
    return NextResponse.json({ error: 'Failed to save packages.json' }, { status: 500 });
  }
}
