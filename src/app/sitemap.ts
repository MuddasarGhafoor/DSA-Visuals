import type { MetadataRoute } from 'next';
import { allTopics, guideHref, simulatorHref } from '@/lib/catalog';
import { guideDocs } from '@/content/guide';
import { siteUrl } from '@/lib/site-url';

/** Every page worth finding: the home and topics pages, each topic's guide and simulator, and the help guide. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(['/', '/topics', '/expressions']);
  for (const topic of allTopics) {
    paths.add(guideHref(topic));
    paths.add(simulatorHref(topic).split(/[?#]/)[0]);
  }
  for (const doc of guideDocs) paths.add(`/guide/${doc.slug}`);

  return [...paths].map(path => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : path.startsWith('/topics') || path.startsWith('/simulate') ? 0.8 : 0.5,
  }));
}
