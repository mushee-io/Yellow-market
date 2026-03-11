import { RESOLVER_ADDRESS } from '@/lib/contracts';

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8 max-w-2xl">
        <div className="text-sm uppercase tracking-[0.28em] text-yellow/80">Admin</div>
        <h1 className="mt-3 text-4xl font-semibold text-white">Manual market resolution for the MVP.</h1>
        <p className="mt-4 text-white/62">
          This page is intentionally simple. For the first live demo, resolution is handled by the resolver wallet on
          the contract, with richer admin tooling coming next.
        </p>
      </div>



      <div className="mb-5 rounded-[1.5rem] border border-yellow/20 bg-black/40 p-5 text-sm text-white/70">
        <div className="text-white/45">Resolver wallet</div>
        <div className="mt-2 break-all font-mono text-yellow">{RESOLVER_ADDRESS}</div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-panel p-7">
          <h2 className="text-xl font-semibold text-white">Current admin flow</h2>
          <ol className="mt-4 space-y-3 text-sm leading-7 text-white/65">
            <li>1. Deploy factory and market contracts on Polygon mainnet.</li>
            <li>2. Add the market addresses to Vercel env vars.</li>
            <li>3. Users approve USDC and place bets on YES or NO.</li>
            <li>4. After expiry, resolver closes and resolves the market.</li>
            <li>5. Winners call claim on the market contract.</li>
          </ol>
        </div>

        <div className="rounded-[2rem] border border-yellow/20 bg-black/40 p-7 shadow-glow">
          <h2 className="text-xl font-semibold text-white">Coming soon</h2>
          <div className="mt-4 space-y-3 text-sm text-white/65">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Resolver dashboard with close/resolve actions</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Position history and claim status</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Oracle proof links and audit trail</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Watchlists and richer market analytics</div>
          </div>
        </div>
      </div>
    </main>
  );
}
