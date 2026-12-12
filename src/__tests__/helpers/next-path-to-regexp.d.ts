declare module 'next/dist/compiled/path-to-regexp' {
  export function match(
    source: string,
    options?: { decode?: (s: string) => string },
  ): (path: string) => false | { params: Record<string, unknown> };
  export function compile(
    destination: string,
  ): (params: Record<string, unknown>) => string;
}
