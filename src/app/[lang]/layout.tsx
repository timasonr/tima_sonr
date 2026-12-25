import type { Metadata, Viewport } from 'next';
import { Fira_Sans_Extra_Condensed, Golos_Text } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { defaultLocale, getMessages, isLocale, locales, ogLocale } from '@/i18n';
import { SITE_URL } from '@/data/site';

const display = Fira_Sans_Extra_Condensed({
    subsets: ['latin', 'latin-ext', 'cyrillic'],
    weight: ['700', '800', '900'],
    variable: '--font-fira',
    display: 'swap',
});

const body = Golos_Text({
    subsets: ['latin', 'latin-ext', 'cyrillic'],
    variable: '--font-golos',
    display: 'swap',
});

export const viewport: Viewport = {
    themeColor: '#ebe4d2',
};

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const { meta } = getMessages(lang);

    return {
        title: meta.title,
        description: meta.description,
        alternates: {
            canonical: `${SITE_URL}/${lang}/`,
            // Google принимает hreflang только с полным адресом (https://...).
            languages: {
                ...Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}/`])),
                'x-default': `${SITE_URL}/${defaultLocale}/`,
            },
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            type: 'website',
            url: `${SITE_URL}/${lang}/`,
            locale: ogLocale[lang],
        },
    };
}

export default async function LangLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();

    return (
        <html lang={lang} className={`${display.variable} ${body.variable}`}>
            <body>{children}</body>
        </html>
    );
}
