'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatUnits, parseUnits } from 'viem';
import {
  useAccount,
  useChainId,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';
import { polygon } from 'wagmi/chains';

import {
  ERC20_ABI,
  PREDICTION_MARKET_ABI,
  USDC_ADDRESS,
  ZERO_ADDRESS,
} from '@/lib/contracts';
import { cn } from '@/lib/utils';

function getErrorMessage(error: unknown): string | null {
  if (!error) return null;

  if (typeof error === 'object' && error !== null) {
    const maybeError = error as {
      shortMessage?: string;
      message?: string;
      cause?: unknown;
    };

    if (typeof maybeError.shortMessage === 'string') return maybeError.shortMessage;
    if (typeof maybeError.message === 'string') return maybeError.message;

    if (
      typeof maybeError.cause === 'object' &&
      maybeError.cause !== null &&
      'message' in maybeError.cause &&
      typeof (maybeError.cause as { message?: string }).message === 'string'
    ) {
      return (maybeError.cause as { message?: string }).message || null;
    }
  }

  return 'Transaction failed';
}

export function TradePanel({ marketAddress }: { marketAddress: `0x${string}` }) {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [amount, setAmount] = useState('0.1');
  const [side, setSide] = useState<'yes' | 'no'>('yes');
  const [message, setMessage] = useState('');

  const parsedAmount = useMemo(() => {
    try {
      return parseUnits(amount || '0', 6);
    } catch {
      return 0n;
    }
  }, [amount]);

  const disabledMarket = marketAddress === ZERO_ADDRESS;
  const wrongNetwork = isConnected && chainId !== polygon.id;

  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    abi: ERC20_ABI,
    address: USDC_ADDRESS,
    functionName: 'allowance',
    args: address ? [address, marketAddress] : undefined,
    query: { enabled: !!address && !disabledMarket },
  });

  const { data: balance } = useReadContract({
    abi: ERC20_ABI,
    address: USDC_ADDRESS,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  const { data: yesStake } = useReadContract({
    abi: PREDICTION_MARKET_ABI,
    address: marketAddress,
    functionName: 'yesStake',
    args: address ? [address] : undefined,
    query: { enabled: !!address && !disabledMarket },
  });

  const { data: noStake } = useReadContract({
    abi: PREDICTION_MARKET_ABI,
    address: marketAddress,
    functionName: 'noStake',
    args: address ? [address] : undefined,
    query: { enabled: !!address && !disabledMarket },
  });

  const { data: resolved } = useReadContract({
    abi: PREDICTION_MARKET_ABI,
    address: marketAddress,
    functionName: 'resolved',
    query: { enabled: !disabledMarket },
  });

  const { data: outcome } = useReadContract({
    abi: PREDICTION_MARKET_ABI,
    address: marketAddress,
    functionName: 'outcome',
    query: { enabled: !disabledMarket && !!resolved },
  });

  const needsApproval = !allowance || allowance < parsedAmount;

  const {
    data: approveHash,
    writeContract: writeApprove,
    isPending: approvePending,
    error: approveError,
  } = useWriteContract();

  const {
    data: betHash,
    writeContract: writeBet,
    isPending: betPending,
    error: betError,
  } = useWriteContract();

  const {
    data: claimHash,
    writeContract: writeClaim,
    isPending: claimPending,
    error: claimError,
  } = useWriteContract();

  const { isLoading: approveConfirming, isSuccess: approveSuccess } = useWaitForTransactionReceipt({
    hash: approveHash,
  });

  const { isLoading: betConfirming, isSuccess: betSuccess } = useWaitForTransactionReceipt({
    hash: betHash,
  });

  const { isLoading: claimConfirming, isSuccess: claimSuccess } = useWaitForTransactionReceipt({
    hash: claimHash,
  });

  useEffect(() => {
    if (approveSuccess) {
      setMessage('Approval confirmed. You can place the bet now.');
      refetchAllowance();
    }
  }, [approveSuccess, refetchAllowance]);

  useEffect(() => {
    if (betSuccess) {
      setMessage('Bet confirmed on Polygon.');
      refetchAllowance();
    }
  }, [betSuccess, refetchAllowance]);

  useEffect(() => {
    if (claimSuccess) {
      setMessage('Claim confirmed on Polygon.');
    }
  }, [claimSuccess]);

  const onApprove = () => {
    if (disabledMarket) {
      setMessage('This market address is not configured yet.');
      return;
    }
    if (wrongNetwork) {
      setMessage('Switch wallet to Polygon mainnet first.');
      return;
    }
    if (!parsedAmount || parsedAmount <= 0n) {
      setMessage('Enter a valid amount.');
      return;
    }

    setMessage('Submitting USDC approval...');
    writeApprove({
      abi: ERC20_ABI,
      address: USDC_ADDRESS,
      functionName: 'approve',
      args: [marketAddress, parsedAmount],
    });
  };

  const onBet = () => {
    if (disabledMarket) {
      setMessage('This market address is not configured yet.');
      return;
    }
    if (wrongNetwork) {
      setMessage('Switch wallet to Polygon mainnet first.');
      return;
    }
    if (!parsedAmount || parsedAmount <= 0n) {
      setMessage('Enter a valid amount.');
      return;
    }

    setMessage(`Submitting ${side.toUpperCase()} bet...`);
    writeBet({
      abi: PREDICTION_MARKET_ABI,
      address: marketAddress,
      functionName: side === 'yes' ? 'buyYes' : 'buyNo',
      args: [parsedAmount],
    });
  };

  const onClaim = () => {
    if (disabledMarket) {
      setMessage('This market address is not configured yet.');
      return;
    }
    if (wrongNetwork) {
      setMessage('Switch wallet to Polygon mainnet first.');
      return;
    }

    setMessage('Submitting claim transaction...');
    writeClaim({
      abi: PREDICTION_MARKET_ABI,
      address: marketAddress,
      functionName: 'claim',
      args: [],
    });
  };

  const statusMessage =
    getErrorMessage(approveError) ||
    getErrorMessage(betError) ||
    getErrorMessage(claimError) ||
    (wrongNetwork
      ? 'Switch your wallet to Polygon mainnet to trade this market.'
      : message);

  const yesStakeFormatted = yesStake ? Number(formatUnits(yesStake, 6)).toFixed(4) : '0.0000';
  const noStakeFormatted = noStake ? Number(formatUnits(noStake, 6)).toFixed(4) : '0.0000';

  return (
    <div className="rounded-[1.75rem] border border-yellow/20 bg-black/40 p-5 shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-white/45">Trade ticket</div>
        <div className="text-xs text-white/35">USDC on Polygon</div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setSide('yes')}
          className={cn(
            'rounded-2xl px-4 py-5 text-left transition',
            side === 'yes'
              ? 'bg-yellow text-black'
              : 'border border-white/10 bg-white/5 text-white'
          )}
        >
          <div className="text-xs uppercase tracking-[0.18em]">Buy yes</div>
          <div className="mt-2 text-3xl font-semibold">YES</div>
        </button>

        <button
          type="button"
          onClick={() => setSide('no')}
          className={cn(
            'rounded-2xl px-4 py-5 text-left transition',
            side === 'no'
              ? 'bg-yellow text-black'
              : 'border border-white/10 bg-white/5 text-white'
          )}
        >
          <div className="text-xs uppercase tracking-[0.18em]">Buy no</div>
          <div className="mt-2 text-3xl font-semibold">NO</div>
        </button>
      </div>

      <label className="mb-2 block text-sm text-white/60">Amount</label>
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/25"
        placeholder="0.1"
      />

      <div className="mt-3 flex items-center justify-between text-sm text-white/50">
        <span>Recommended min</span>
        <span>0.1 USDC</span>
      </div>

      <div className="mt-1 flex items-center justify-between text-sm text-white/50">
        <span>Your balance</span>
        <span>{balance ? Number(formatUnits(balance, 6)).toFixed(4) : '—'} USDC</span>
      </div>

      <div className="mt-1 flex items-center justify-between text-sm text-white/50">
        <span>Your YES stake</span>
        <span>{yesStakeFormatted} USDC</span>
      </div>

      <div className="mt-1 flex items-center justify-between text-sm text-white/50">
        <span>Your NO stake</span>
        <span>{noStakeFormatted} USDC</span>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/62">
        Polygon USDC only for MVP. Manual/admin resolution first, oracle upgrade next.
      </div>

      {!isConnected ? (
        <div className="mt-4 rounded-2xl border border-white/10 px-4 py-3 text-sm text-white/70">
          Connect wallet to approve USDC and place a bet.
        </div>
      ) : resolved ? (
        <button
          type="button"
          onClick={onClaim}
          disabled={claimPending || claimConfirming || wrongNetwork}
          className="mt-4 w-full rounded-2xl bg-yellow px-4 py-3 font-semibold text-black disabled:opacity-60"
        >
          {claimPending || claimConfirming
            ? 'Claiming...'
            : `Claim ${outcome ? 'YES' : 'NO'} winnings`}
        </button>
      ) : needsApproval ? (
        <button
          type="button"
          onClick={onApprove}
          disabled={approvePending || approveConfirming || wrongNetwork}
          className="mt-4 w-full rounded-2xl bg-yellow px-4 py-3 font-semibold text-black disabled:opacity-60"
        >
          {approvePending || approveConfirming ? 'Approving...' : 'Approve USDC'}
        </button>
      ) : (
        <button
          type="button"
          onClick={onBet}
          disabled={betPending || betConfirming || wrongNetwork}
          className="mt-4 w-full rounded-2xl bg-yellow px-4 py-3 font-semibold text-black disabled:opacity-60"
        >
          {betPending || betConfirming ? 'Placing bet...' : `Place ${side.toUpperCase()} Bet`}
        </button>
      )}

      {statusMessage ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
          {statusMessage}
        </div>
      ) : null}
    </div>
  );
}
