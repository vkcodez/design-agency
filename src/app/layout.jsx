import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

// ─── Fonts ────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['normal', 'italic'],
  weight: ['400', '600'],
  display: 'swap',
});

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  title: 'Vkcodez Agency — Award-Winning Digital Agency',
  description:
    'Award-winning digital agency crafting elegant digital experiences. We transform bold ideas into impactful digital products that blur the line between design and engineering.',
  keywords: [
    'digital agency',
    'web design',
    'web development',
    'UI/UX',
    'branding',
    'digital products',
  ],
  authors: [{ name: 'Vkcodez Agency' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: 'Vkcodez Agency — Award-Winning Digital Agency',
    description:
      'Transform bold ideas into elegant, impactful digital products. We blur the line between design and engineering.',
    url: 'https://vkcodez.agency',
    siteName: 'Vkcodez Agency',
    images: [
      {
        url: 'https://play-lh.googleusercontent.com/3nQz-tCMJykHHA5-ChnJOCk983NjkLsOnvi7jgYNZE4TCmEjJ9_L_EwbA0Cutymk-Zk',
        width: 1200,
        height: 630,
        alt: 'Vkcodez Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vkcodez Agency — Award-Winning Digital Agency',
    description:
      'Transform bold ideas into elegant, impactful digital products.',
    images: [
      'https://play-lh.googleusercontent.com/3nQz-tCMJykHHA5-ChnJOCk983NjkLsOnvi7jgYNZE4TCmEjJ9_L_EwbA0Cutymk-Zk',
    ],
  },
  alternates: {
    canonical: 'https://vkcodez.agency',
  },
  icons: {
    icon: 'https://play-lh.googleusercontent.com/3nQz-tCMJykHHA5-ChnJOCk983NjkLsOnvi7jgYNZE4TCmEjJ9_L_EwbA0Cutymk-Zk',
  },
};

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
        <meta name="theme-color" content="#09090b" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/*
          Anti-flash script: runs synchronously before React hydrates.
          Reads localStorage / system preference and adds 'dark' to <html>
          so CSS dark-mode classes apply immediately — no FOUC.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(t===null&&p)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
