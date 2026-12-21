import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      mode: 'static-prototype',
      apiCallsOnIndex: 0,
      placeholder: true,
      sampleCourses: [
        { id: 'sample-101', title: 'Sample Cohort Foundations' },
        { id: 'sample-202', title: 'Placeholder Applied Labs' },
      ],
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    }
  );
}
