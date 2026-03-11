import '@rainbow-me/rainbowkit/styles.css';

import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { http } from 'wagmi';
import { polygon } from 'wagmi/chains';

const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ||
  process.env.NEXT_PUBLIC_WC_PROJECT_ID ||
  'demo-project-id';

const polygonRpcUrl = process.env.NEXT_PUBLIC_POLYGON_RPC_URL || 'https://polygon-rpc.com';

export const config = getDefaultConfig({
  appName: 'Yellow Predict',
  projectId: walletConnectProjectId,
  chains: [polygon],
  transports: {
    [polygon.id]: http(polygonRpcUrl),
  },
  ssr: true,
});
