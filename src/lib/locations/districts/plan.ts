export interface PlannedDistrict {
  slug: string;
  name: string;
  batch: string;
}

/** West Bengal districts with a page of their own. */
export const DISTRICT_PLAN: PlannedDistrict[] = [
  ...(
    [
      ['hooghly', 'Hooghly'],
      ['north-24-parganas', 'North 24 Parganas'],
      ['south-24-parganas', 'South 24 Parganas'],
      ['nadia', 'Nadia'],
      ['purba-medinipur', 'Purba Medinipur'],
      ['paschim-medinipur', 'Paschim Medinipur'],
    ] as const
  ).map(([slug, name]) => ({ slug, name, batch: 'a' })),
  ...(
    [
      ['murshidabad', 'Murshidabad'],
      ['malda', 'Malda'],
      ['uttar-dinajpur', 'Uttar Dinajpur'],
      ['dakshin-dinajpur', 'Dakshin Dinajpur'],
      ['cooch-behar', 'Cooch Behar'],
      ['alipurduar', 'Alipurduar'],
    ] as const
  ).map(([slug, name]) => ({ slug, name, batch: 'b' })),
  ...(
    [
      ['bankura', 'Bankura'],
      ['birbhum', 'Birbhum'],
      ['purulia', 'Purulia'],
      ['jhargram', 'Jhargram'],
      ['kalimpong', 'Kalimpong'],
    ] as const
  ).map(([slug, name]) => ({ slug, name, batch: 'c' })),
  ...(
    [
      ['howrah', 'Howrah'],
      ['darjeeling', 'Darjeeling'],
      ['jalpaiguri', 'Jalpaiguri'],
      ['purba-bardhaman', 'Purba Bardhaman'],
      ['paschim-bardhaman', 'Paschim Bardhaman'],
    ] as const
  ).map(([slug, name]) => ({ slug, name, batch: 'd' })),
];
