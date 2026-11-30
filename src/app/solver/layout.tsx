import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Star Battle Solver & Two Not Touch Solution Checker (8x8 & 10x10)',
  description:
    'Free instant Star Battle & Two Not Touch puzzle solver. Paint your 8x8 (1-star) or 10x10 (2-star) region layout and compute the exact unique solution in milliseconds.',
  keywords: [
    'star battle solver',
    'two not touch solver',
    'two not touch solution',
    'two no touch solver',
    'star battle solution checker',
    '10x10 star battle solver',
    '8x8 star battle solver',
  ],
  alternates: {
    canonical: 'https://starbattleonline.com/solver',
  },
  openGraph: {
    title: 'Star Battle Solver & Two Not Touch Solution Checker (8x8 & 10x10)',
    description:
      'Free instant Star Battle & Two Not Touch puzzle solver. Paint your 8x8 (1-star) or 10x10 (2-star) region layout and compute the exact unique solution in milliseconds.',
    url: 'https://starbattleonline.com/solver',
    siteName: 'Star Battle Online',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Star Battle & Two Not Touch Online Solver',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Star Battle Solver & Two Not Touch Solution Checker (8x8 & 10x10)',
    description:
      'Free instant Star Battle & Two Not Touch puzzle solver. Paint your 8x8 or 10x10 regions and verify the unique solution in milliseconds.',
    images: ['/og-image.png'],
  },
};

export default function SolverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Star Battle & Two Not Touch Solver',
    url: 'https://starbattleonline.com/solver',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any (web browser)',
    description:
      'Interactive solver for 8x8 (1-star) and 10x10 (2-star) Star Battle / Two Not Touch logic puzzles. Verifies uniqueness and computes exact star placements.',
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
