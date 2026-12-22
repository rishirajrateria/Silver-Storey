import { IS_INDEXABLE_DEPLOY, SITE_URL } from './site';

/**
 * IndexNow tells Bing (and the engines that share its feed) about our URLs
 * without waiting for a crawl. The key is public by design: the protocol
 * proves ownership by finding the same string at /<key>.txt.
 */
export const INDEXNOW_KEY = '08cac664caf9c843fe4ab59b21a661d4';

export async function submitToIndexNow(urls: string[]) {
  if (!IS_INDEXABLE_DEPLOY || !urls.length) return { sent: 0, status: 0 };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: urls.slice(0, 10_000),
    }),
    cache: 'no-store',
  });
  return { sent: urls.length, status: res.status };
}
