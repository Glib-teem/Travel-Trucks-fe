// app/api/campers/route.ts

import { NextRequest, NextResponse } from 'next/server';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://69628300d9d64c7619081a23.mockapi.io';

interface CamperItem {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  form: string;
  transmission: string;
  engine: string;
  AC?: boolean;
  bathroom?: boolean;
  kitchen?: boolean;
  TV?: boolean;
  refrigerator?: boolean;
  microwave?: boolean;
  gas?: boolean;
  water?: boolean;
  [key: string]: any;
}

let cachedData: CamperItem[] | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 3600000;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '4');
  const form = searchParams.get('form');
  const location = searchParams.get('location');
  const transmission = searchParams.get('transmission');
  const AC = searchParams.get('AC') === 'true';
  const kitchen = searchParams.get('kitchen') === 'true';
  const TV = searchParams.get('TV') === 'true';
  const bathroom = searchParams.get('bathroom') === 'true';
  const refrigerator = searchParams.get('refrigerator') === 'true';
  const microwave = searchParams.get('microwave') === 'true';
  const gas = searchParams.get('gas') === 'true';
  const water = searchParams.get('water') === 'true';

  try {
    let data: CamperItem[];
    const now = Date.now();

    if (cachedData && now - cacheTimestamp < CACHE_DURATION) {
      data = cachedData;
    } else {
      const response = await fetch(`${API_URL}/campers`, {
        headers: { 'Content-Type': 'application/json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(10000),
      });

      if (response.ok) {
        const rawData = await response.json();

        if (Array.isArray(rawData)) {
          if (
            rawData.length > 0 &&
            rawData[0]?.items &&
            Array.isArray(rawData[0].items)
          ) {
            data = rawData[0].items;
          } else {
            data = rawData;
          }
        } else if (rawData.items && Array.isArray(rawData.items)) {
          data = rawData.items;
        } else {
          throw new Error('Invalid data format');
        }

        cachedData = data;
        cacheTimestamp = now;
      } else if (cachedData) {
        data = cachedData;
      } else {
        throw new Error(`API error: ${response.status}`);
      }
    }

    let filtered = [...data];

    if (form) filtered = filtered.filter((item) => item.form === form);
    if (location)
      filtered = filtered.filter((item) =>
        item.location?.toLowerCase().includes(location.toLowerCase())
      );
    if (transmission)
      filtered = filtered.filter((item) => item.transmission === transmission);
    if (AC) filtered = filtered.filter((item) => item.AC === true);
    if (kitchen) filtered = filtered.filter((item) => item.kitchen === true);
    if (TV) filtered = filtered.filter((item) => item.TV === true);
    if (bathroom) filtered = filtered.filter((item) => item.bathroom === true);
    if (refrigerator)
      filtered = filtered.filter((item) => item.refrigerator === true);
    if (microwave)
      filtered = filtered.filter((item) => item.microwave === true);
    if (gas) filtered = filtered.filter((item) => item.gas === true);
    if (water) filtered = filtered.filter((item) => item.water === true);

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return NextResponse.json(
      {
        items: paginatedData,
        total: total,
        page: page,
        limit: limit,
        totalPages: Math.ceil(total / limit),
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        items: [],
        total: 0,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
