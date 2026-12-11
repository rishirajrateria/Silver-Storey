/**
 * Upload limits shared by the server (validateUpload) and the admin UI.
 *
 * Uploads are POSTed to /api/admin/upload as multipart form data, and Vercel
 * rejects any request body over 4.5 MB before our code runs. The limit is
 * therefore 4 MB per file, leaving room for the multipart envelope. Images
 * are still resized and converted to WebP on the server; the limit applies to
 * the original file the browser sends.
 *
 * This file has no server-only imports so client components can use it.
 */

const MB = 1024 * 1024;

export const MAX_IMAGE_BYTES = 4 * MB;
export const MAX_FILE_BYTES = 4 * MB;

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
] as const;

export const ALLOWED_FILE_TYPES = ['application/pdf'] as const;

export type UploadKind = 'image' | 'file';

export function maxBytesFor(kind: UploadKind): number {
  return kind === 'image' ? MAX_IMAGE_BYTES : MAX_FILE_BYTES;
}

/** Human message for a file that is over the limit, or null when it fits. */
export function sizeProblem(
  file: { name?: string; size: number },
  kind: UploadKind,
): string | null {
  const max = maxBytesFor(kind);
  if (file.size <= max) return null;
  const size = (file.size / MB).toFixed(1);
  const what = file.name ? `"${file.name}"` : 'This file';
  return kind === 'image'
    ? `${what} is too large (${size} MB). Images must be ${max / MB} MB or smaller. Export a smaller version of the photo and try again.`
    : `${what} is too large (${size} MB). PDFs must be ${max / MB} MB or smaller. Compress the PDF and try again.`;
}

/**
 * Uploads one file from the browser and returns its public URL. Throws an
 * Error with a message suitable for showing to the admin, including when the
 * platform rejects the request with a non-JSON body (413 and similar).
 */
export async function uploadFromBrowser(
  file: File,
  kind: UploadKind,
): Promise<string> {
  const tooBig = sizeProblem(file, kind);
  if (tooBig) throw new Error(tooBig);

  const body = new FormData();
  body.append('file', file);
  body.append('kind', kind);

  let res: Response;
  try {
    res = await fetch('/api/admin/upload', { method: 'POST', body });
  } catch {
    throw new Error('Could not reach the server. Check your connection.');
  }

  if (res.status === 413) {
    throw new Error(
      `The file is too large for the server. Keep it under ${maxBytesFor(kind) / MB} MB.`,
    );
  }
  const data = (await res.json().catch(() => null)) as {
    url?: string;
    error?: string;
  } | null;
  if (!res.ok || !data?.url) {
    throw new Error(
      data?.error ?? `Upload failed (server returned ${res.status}).`,
    );
  }
  return data.url;
}
