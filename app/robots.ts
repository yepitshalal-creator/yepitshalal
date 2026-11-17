import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Private or per-visitor pages. Search results are noindexed as well;
        // the area pages are the indexable version of "halal near X".
        disallow: ['/admin', '/api/', '/account', '/manage/', '/sign-in', '/search', '/restaurant/*/verify', '/restaurant/*/claim'],
      },
      {
        // SEO tools and bulk scrapers: they bring no visitors and cost server
        // time (server CPU paused the site, 5 Nov to 5 Dec 2026). vercel.json
        // turns the same names away at the firewall; this tells the polite ones
        // not to try. Search engines and the AI search assistants stay allowed.
        userAgent: [
          'AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'BLEXBot', 'DataForSeoBot', 'PetalBot',
          'Barkrowler', 'serpstatbot', 'SeekportBot', 'MegaIndex', 'AwarioBot', 'Bytespider', 'CCBot',
          'meta-externalagent', 'ImagesiftBot', 'Timpibot', 'Amazonbot', 'magpie-crawler',
        ],
        disallow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
