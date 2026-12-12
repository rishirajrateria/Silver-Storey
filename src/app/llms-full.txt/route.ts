import { buildLlmsFullTxt } from '@/lib/seo/llms';
import { getLlmsAvailability } from '@/lib/seo/llms-availability';

export const dynamic = 'force-static';
export const revalidate = 3600;

export async function GET() {
  return new Response(buildLlmsFullTxt(await getLlmsAvailability()), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
