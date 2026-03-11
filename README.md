# Yellow Predict Mainnet MVP

Polygon mainnet prediction market MVP wired to two live USDC markets.

## Live market contracts

- BTC market: `0x654baA6C041EdedECAEb47b00BEA2e86bcE39EA2`
- Yellow market: `0xbCAed6522e0FFA132E2Aac0E0DBd190c9d1824cb`
- Polygon native USDC: `0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359`
- Resolver: `0xD39De9c7A852252863F5f9C1FA32E97472230fd4`

## What works

- Wallet connect with RainbowKit / wagmi
- Polygon mainnet only
- USDC approve flow
- Buy YES
- Buy NO
- Claim button after a market is resolved

## Environment variables

Set at least one of these for WalletConnect:

- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- `NEXT_PUBLIC_WC_PROJECT_ID`

Optional overrides are listed in `.env.example`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Import the project.
2. Add your WalletConnect project ID in Vercel env vars.
3. Deploy.
4. Connect wallet on Polygon mainnet and trade with USDC.
