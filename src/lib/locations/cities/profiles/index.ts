import type { PlaceProfile } from '../../types';
import { WB_CORE_PROFILES_A } from './wb-core-a';
import { WB_CORE_PROFILES_B } from './wb-core-b';

/** a: kolkata, howrah, barrackpore, haldia, kharagpur. b: siliguri, darjeeling, durgapur, asansol, bardhaman, jalpaiguri. */
export const WB_CORE_PROFILES: Record<string, PlaceProfile> = {
  ...WB_CORE_PROFILES_A,
  ...WB_CORE_PROFILES_B,
};
