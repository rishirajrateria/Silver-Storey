import { describe, expect, it } from 'vitest';
import config from '../../next.config';

const OLD = [
  '/silverstorey',
  '/silver-storey-commercial-designers-kolkata-india-residential-projects',
  '/silver-storey-interior-designers-kolkata-india-about-us',
  '/silver-storey-interior-designers-kolkata-india-residential-projects',
  '/silver-storey-pricing-structure',
  '/silver-storey-interior-designers-kolkata-india-how-it-works',
  '/silver-storey-terms-and-conditions',
  '/silver-storey-interior-designers-kolkata-india-contact',
];

describe('old site URLs', () => {
  it('all redirect permanently', async () => {
    const rules = await config.redirects!();
    for (const path of OLD) {
      expect(rules.find((r) => r.source === path)).toMatchObject({
        permanent: true,
      });
    }
  });
});
