/// <reference types="vite/client" />

/**
 * Loads every data/{batch}.ts file of a content set, so the plan tests cover
 * whatever batches the plan names instead of a hand-kept import list. Each
 * data file exports exactly one array.
 */
function toBatches<T>(
  modules: Record<string, Record<string, unknown>>,
): Record<string, T[]> {
  const out: Record<string, T[]> = {};
  for (const [file, mod] of Object.entries(modules)) {
    const batch = file.replace(/^.*\/([^/]+)\.ts$/, '$1');
    const arrays = Object.values(mod).filter(Array.isArray);
    if (arrays.length !== 1)
      throw new Error(`${file} must export exactly one array`);
    out[batch] = arrays[0] as T[];
  }
  return out;
}

export const neighbourhoodBatches = <T>() =>
  toBatches<T>(
    import.meta.glob('../../lib/locations/neighbourhoods/data/*.ts', {
      eager: true,
    }),
  );

export const districtBatches = <T>() =>
  toBatches<T>(
    import.meta.glob('../../lib/locations/districts/data/*.ts', {
      eager: true,
    }),
  );

export const townBatches = <T>() =>
  toBatches<T>(
    import.meta.glob('../../lib/locations/towns/data/*.ts', { eager: true }),
  );

export const kolkataServiceBatches = <T>() =>
  toBatches<T>(
    import.meta.glob('../../lib/services/kolkata/data/*.ts', { eager: true }),
  );

export const siliguriServiceBatches = <T>() =>
  toBatches<T>(
    import.meta.glob('../../lib/services/siliguri/data/*.ts', { eager: true }),
  );
