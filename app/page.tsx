import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="hero-grid bg-grid mx-auto min-h-[calc(100vh-80px)] max-w-7xl bg-[size:26px_26px] px-6 py-16">
      <section className="grid items-center gap-12 md:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="inline-flex rounded-full border border-yellow/25 bg-yellow/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-yellow">
            Polygon Mainnet MVP
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight text-white md:text-6xl">
            A clean yes / no market board built for real Polygon USDC betting.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Yellow Predict starts simple: connect wallet, approve USDC, place a yes or no bet, and settle after
            manual resolution. Richer Polymarket-style analytics, charts, and depth widgets can layer in next.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/markets"
              className="rounded-2xl bg-yellow px-6 py-4 font-semibold text-black transition hover:-translate-y-0.5"
            >
              Open markets
            </Link>
            <Link
              href="/admin"
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 font-semibold text-white transition hover:border-white/20"
            >
              View admin notes
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-panel p-5">
              <div className="text-sm text-white/40">Currency</div>
              <div className="mt-2 text-xl font-semibold text-white">Polygon USDC</div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-panel p-5">
              <div className="text-sm text-white/40">Gas token</div>
              <div className="mt-2 text-xl font-semibold text-white">POL</div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-panel p-5">
              <div className="text-sm text-white/40">Market flow</div>
              <div className="mt-2 text-xl font-semibold text-white">Approve → Bet → Resolve → Claim</div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-yellow/20 bg-panel p-7 shadow-glow">
          <div className="text-sm uppercase tracking-[0.28em] text-yellow/80">Coming soon</div>
          <div className="mt-6 space-y-4">
            {[
              'Polymarket-style depth panel',
              'Live sentiment and market movement',
              'Oracle-based truth source',
              'Advanced charts and watchlists',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/75">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
