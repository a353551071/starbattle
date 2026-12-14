import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Queens Solver & LinkedIn Queens Solution Checker (7x7–10x10)',
  description:
    'Free instant Queens puzzle solver for 7x7, 8x8, 9x9, and 10x10 boards. Paint colored regions and compute the exact unique queen placement in milliseconds.',
  keywords: [
    'queens solver',
    'queens puzzle solver',
    'queens logic game solver',
    'linkedin queens solver',
    'queens game solution checker',
    'one queen per region solver',
  ],
  alternates: {
    canonical: 'https://starbattleonline.com/queens-solver',
  },
  openGraph: {
    title: 'Queens Solver & LinkedIn Queens Solution Checker (7x7–10x10)',
    description:
      'Free instant Queens puzzle solver for 7x7, 8x8, 9x9, and 10x10 boards. Paint colored regions and compute the exact unique queen placement in milliseconds.',
    url: 'https://starbattleonline.com/queens-solver',
    siteName: 'Star Battle Online',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Queens Puzzle Online Solver',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Queens Solver & LinkedIn Queens Solution Checker (7x7–10x10)',
    description:
      'Paint colored regions on a 7x7–10x10 grid and compute the exact unique Queens solution in milliseconds.',
    images: ['/og-image.png'],
  },
};

export default function QueensSolverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Queens Puzzle & Logic Game Solver',
    url: 'https://starbattleonline.com/queens-solver',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any (web browser)',
    description:
      'Interactive solver for 7x7, 8x8, 9x9, and 10x10 Queens logic game boards. Places one queen per row, column, and colored region with no touching.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
