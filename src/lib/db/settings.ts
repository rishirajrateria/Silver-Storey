import 'server-only';
import { cache } from 'react';
import { prisma, safeQuery } from './client';

/** Whether the strip of room cards appears on the home page. */
export const HOME_CARDS_KEY = 'home.categoryCards';

/**
 * Shown unless an admin has switched it off. A database that cannot be read,
 * or has no row yet, leaves the section visible.
 */
export const getHomeCardsVisible = cache(
  async (): Promise<boolean> =>
    safeQuery(
      async () => {
        const row = await prisma.siteSetting.findUnique({
          where: { key: HOME_CARDS_KEY },
        });
        return row?.value !== 'hidden';
      },
      true,
      'getHomeCardsVisible',
    ),
);
