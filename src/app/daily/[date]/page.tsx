import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import StarBattleBoard from '@/components/StarBattleBoard';
import puzzleData from '@/data/puzzles.json';

interface PageProps {
  params: Promise<{
    date: string;
  }>;
}

// 未来日期页绝不预上线:构建时只预渲染已过去(含今天)的日期,
// 未来日期请求走运行时门禁返回 404;revalidate 保证跨天后 404 自动翻转为 200
export const revalidate = 3600;

// 站点既有口径:与 sitemap.ts 一致,按 UTC 日期判定"今天"
function getServerToday(): string {
  return new Date().toISOString().split('T')[0];
}

export async function generateStaticParams() {
  const daily = (puzzleData as any).daily || {};
  const today = getServerToday();
  return Object.keys(daily)
    .filter((date) => date <= today)
    .map((date) => ({
      date,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { date } = await params;
  return {
    title: `Daily Star Battle - ${date} | Two Not Touch Logic Puzzle`,
    description: `Play the daily Star Battle logic puzzle for ${date}. 10x10 grid with 2 stars per row, column, and region. Free online play, verified unique solution.`,
    alternates: {
      canonical: `https://starbattleonline.com/daily/${date}`,
    },
  };
}

export default async function DailyDatePage({ params }: PageProps) {
  const { date } = await params;
  const daily = (puzzleData as any).daily || {};
  const puzzle = daily[date];

  // 路由级日期门禁:无此日期的谜题、或日期晚于今天(UTC 口径,今天本身放行)一律 404,
  // 数据可预生成但页面绝不预上线(与 sitemap 2ab978d 只列过去日期同口径)
  if (!puzzle || date > getServerToday()) {
    notFound();
  }

  // Calculate previous and next dates (guard against future dates)
  const serverToday = getServerToday();
  const allDates = Object.keys(daily).sort();
  const currentIdx = allDates.indexOf(date);
  const prevDate = currentIdx > 0 ? allDates[currentIdx - 1] : null;
  const nextDate =
    currentIdx < allDates.length - 1 && allDates[currentIdx + 1] <= serverToday
      ? allDates[currentIdx + 1]
      : null;

  return (
    <div className="flex flex-col items-center">
      {/* Breadcrumb & Navigation */}
      <div className="w-full max-w-xl flex items-center justify-between mb-4 text-xs font-semibold text-zinc-500">
        <div className="flex items-center gap-1.5">
          <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/daily/archive" className="hover:text-amber-500 transition-colors">Daily Archive</Link>
          <span>/</span>
          <span className="text-zinc-800 dark:text-zinc-200">{date}</span>
        </div>

        <div className="flex items-center gap-2">
          {prevDate && (
            <Link
              href={`/daily/${prevDate}`}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 transition-colors"
            >
              ← Prev
            </Link>
          )}
          {nextDate && (
            <Link
              href={`/daily/${nextDate}`}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 transition-colors"
            >
              Next →
            </Link>
          )}
        </div>
      </div>

      {/* Date Header */}
      <div className="text-center mb-6">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 mb-2 inline-block">
          Daily Challenge
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          Star Battle &bull; {date}
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Classic 10x10 Grid &bull; 2 Stars per Row, Col, and Region
        </p>
      </div>

      {/* Board */}
      <StarBattleBoard
        key={puzzle.date}
        size={puzzle.size}
        starsRequired={puzzle.stars}
        regions={puzzle.regions}
        solution={puzzle.solution}
        puzzleDate={puzzle.date}
        puzzleId={puzzle.date}
      />

      {/* Puzzle Guide & Rules Summary (prevents thin content on daily archive pages) */}
      <section className="w-full max-w-xl mt-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-5 text-sm text-zinc-600 dark:text-zinc-300 space-y-3">
        <h2 className="text-base font-bold text-zinc-900 dark:text-white">
          How to Solve Star Battle ({date})
        </h2>
        <p className="leading-relaxed">
          This daily challenge uses a <strong>{puzzle.size}×{puzzle.size}</strong> grid divided into{' '}
          <strong>{puzzle.size}</strong> irregular regions. Place exactly{' '}
          <strong>{puzzle.stars} stars</strong> in every row, every column, and every outlined region.
          Stars may never touch each other—not horizontally, vertically, or diagonally.
        </p>
        <p className="leading-relaxed">
          Start with the smallest regions and pairs of adjacent rows or columns that must contain{' '}
          {puzzle.stars * 2} stars, then mark impossible cells with crosses (X) to narrow down forced placements.
          Every daily puzzle is mathematically verified to have a single unique solution.
        </p>
        <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
          <Link href="/how-to-play" className="text-amber-600 dark:text-amber-400 hover:underline">
            Full Rules →
          </Link>
          <Link href="/tips" className="text-amber-600 dark:text-amber-400 hover:underline">
            Solving Strategies →
          </Link>
          <Link href="/solver" className="text-amber-600 dark:text-amber-400 hover:underline">
            Interactive Solver →
          </Link>
          <Link href="/daily/archive" className="text-amber-600 dark:text-amber-400 hover:underline">
            Daily Archive →
          </Link>
        </div>
      </section>
    </div>
  );
}
