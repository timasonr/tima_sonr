import type { MetadataRoute } from 'next';
import { defaultLocale, locales } from '@/i18n';
import { SITE_URL } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = {
        ...Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}/`])),
        'x-default': `${SITE_URL}/${defaultLocale}/`,
    };
    return locales.map((l) => ({ url: `${SITE_URL}/${l}/`, alternates: { languages } }));
}
