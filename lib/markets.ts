import { MARKET_1_ADDRESS, MARKET_2_ADDRESS } from '@/lib/contracts';

export const demoMarkets = [
  {
    id: 'btc-150k-2026',
    slug: 'btc-150k-2026',
    category: 'Crypto',
    status: 'Live',
    title: 'Will BTC hit $150,000 before Dec 31, 2026?',
    description:
      'Approve Polygon USDC, place a simple yes or no bet, and wait for manual resolution. This is the fast MVP for the mainnet demo.',
    volume: '$2,140',
    liquidity: '$8,500',
    resolutionSource: 'Admin resolution',
    yesPrice: 0.62,
    noPrice: 0.38,
    marketAddress: MARKET_1_ADDRESS,
  },
  {
    id: 'yellow-one-dollar',
    slug: 'yellow-one-dollar',
    category: 'Token',
    status: 'Live',
    title: 'Will Yellow hit $1?',
    description:
      'A Yellow-focused market for the demo. The app keeps the UX simple: connect wallet, approve USDC, then place a yes or no position.',
    volume: '$980',
    liquidity: '$4,200',
    resolutionSource: 'Admin resolution',
    yesPrice: 0.41,
    noPrice: 0.59,
    marketAddress: MARKET_2_ADDRESS,
  },
] as const;
