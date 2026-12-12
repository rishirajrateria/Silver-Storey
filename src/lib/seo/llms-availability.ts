import {
  getCategoriesWithImages,
  getLookbooks,
  getProjectPageSummaries,
  getTestimonials,
} from '@/lib/db/content';
import type { LlmsAvailability } from './llms';

/** Which CMS-backed pages have content, so llms.txt never links an empty page. */
export async function getLlmsAvailability(): Promise<LlmsAvailability> {
  const [testimonials, projects, lookbooks, categories] = await Promise.all([
    getTestimonials(),
    getProjectPageSummaries(),
    getLookbooks(),
    getCategoriesWithImages(),
  ]);
  return {
    reviews: testimonials.length > 0,
    projects: projects.length > 0,
    lookbooks: lookbooks.length > 0,
    gallery: categories.some((c) => c.images.length > 0),
  };
}
