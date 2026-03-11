'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <Link href="/" className="text-lg font-semibold text-white">
            Yellow <span className="text-yellow">Predict</span>
          </Link>
          <p className="mt-1 text-xs text-white/45">Polygon mainnet USDC prediction markets</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/markets" className="text-sm text-white/70 transition hover:text-white">
            Markets
          </Link>
          <Link href="/admin" className="text-sm text-white/70 transition hover:text-white">
            Admin
          </Link>
          <ConnectButton chainStatus="icon" showBalance={false} accountStatus="avatar" />
        </div>
      </div>
    </header>
  );
}
