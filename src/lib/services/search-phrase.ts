import type { ServiceData } from './index';

/**
 * How people actually search for each service next to a city name. The short
 * names are menu labels ("Bathroom", "Wardrobes"); as titles they produced
 * "Bathroom in Kolkata", which is nobody's query and says nothing about
 * interiors. Used for the title and h1 of service × city pages.
 */
const PHRASES: Record<string, string> = {
  'full-home-interiors': 'Full Home Interior Design',
  'modular-kitchen': 'Modular Kitchen Design',
  'living-room-interiors': 'Living Room Interior Design',
  'bedroom-interiors': 'Bedroom Interior Design',
  'bathroom-interiors': 'Bathroom Interior Design',
  'dining-room-interiors': 'Dining Room Interior Design',
  'home-office-interiors': 'Home Office Interior Design',
  'wardrobe-design': 'Wardrobe Design',
  'false-ceiling-design': 'False Ceiling Design',
  '1bhk-interior-design': '1BHK Interior Design',
  '2bhk-interior-design': '2BHK Interior Design',
  '3bhk-interior-design': '3BHK Interior Design',
  '4bhk-interior-design': '4BHK Interior Design',
  'villa-interior-design': 'Villa Interior Design',
  'commercial-office-interiors': 'Office Interior Designers',
  'retail-store-interiors': 'Retail Shop Interior Design',
  'restaurant-cafe-interiors': 'Restaurant & Café Interiors',
  'kids-room-interiors': 'Kids’ Room Interior Design',
  'pooja-room-design': 'Pooja Room Design',
  'luxury-interior-design': 'Luxury Interior Designers',
  'renovation-remodeling': 'Home Renovation',
};

export function searchPhrase(service: Pick<ServiceData, 'slug' | 'shortName'>) {
  return PHRASES[service.slug] ?? service.shortName;
}
