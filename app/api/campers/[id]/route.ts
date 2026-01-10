// app/api/campers/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://69628300d9d64c7619081a23.mockapi.io';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const response = await fetch(`${API_URL}/campers`, {
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const rawData = await response.json();

    let items = [];
    if (Array.isArray(rawData)) {
      if (
        rawData.length > 0 &&
        rawData[0]?.items &&
        Array.isArray(rawData[0].items)
      ) {
        items = rawData[0].items;
      } else {
        items = rawData;
      }
    } else if (rawData.items && Array.isArray(rawData.items)) {
      items = rawData.items;
    }

    const camper = items.find((item: any) => item.id === id);

    if (!camper) {
      return NextResponse.json({ error: 'Camper not found' }, { status: 404 });
    }

    return NextResponse.json(camper, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch camper' },
      { status: 500 }
    );
  }
}
