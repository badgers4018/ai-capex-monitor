import liveSnapshot from "@/data/liveSnapshot.json";

export interface LiveQuote {
  symbol: string;
  price: number;
  previousClose: number | null;
  changePct: number | null;
  high52: number | null;
  low52: number | null;
  marketTime: number | null;
  currency: string;
  name: string;
}

/**
 * Provides verified market quotes from the captured local snapshot so the
 * monitor operates 100% standalone on Vercel without external API or DB dependencies.
 */
export function useLiveQuotes() {
  const quoteMap: Record<string, LiveQuote> = {};
  const quotes = (liveSnapshot.market?.quotes ?? []) as LiveQuote[];
  for (const q of quotes) {
    if (q.price && q.price > 0) {
      quoteMap[q.symbol] = q;
    }
  }

  const isLive = Object.keys(quoteMap).length > 0;
  const fetchedAt = liveSnapshot.market?.fetchedAt ?? null;

  return { quoteMap, isLive, isLoading: false, fetchedAt };
}
