import { allTokens } from '@/lib/mock/tokens';
import { randBetween, pickOne } from '@/lib/utils/random';

export type LiveUpdate = {
  id: string;
  price: number;
  change24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
};

type Subscriber = (update: LiveUpdate) => void;

class MockTokenSocket {
  private interval?: NodeJS.Timeout;
  private subscribers = new Set<Subscriber>();
  private cache = new Map<string, LiveUpdate>();

  subscribe(callback: Subscriber) {
    this.subscribers.add(callback);
    if (!this.interval) {
      this.start();
    }

    return () => {
      this.subscribers.delete(callback);
      if (this.subscribers.size === 0) {
        this.stop();
      }
    };
  }

  private start() {
    this.interval = setInterval(() => {
      // emit a couple updates per tick to feel busier
      const burst = Math.max(2, Math.round(randBetween(2, 4)));
      for (let i = 0; i < burst; i += 1) {
        const anchor = pickOne(allTokens);
        const last = this.cache.get(anchor.id);
        const base = last ?? {
          price: anchor.price,
          change24h: anchor.change24h,
          volume24h: anchor.volume24h,
          liquidity: anchor.liquidity,
          marketCap: anchor.marketCap,
          id: anchor.id,
        };

        const drift = randBetween(-0.038, 0.045); // more frequent, bigger swings
        const price = Math.max(base.price * (1 + drift), 0.0001);
        const change24h = base.change24h + drift * 60;
        const volumeDrift = randBetween(0.5, 1.6) * drift;
        const liquidityDrift = randBetween(0.4, 1.2) * drift;
        const marketCapDrift = randBetween(0.3, 0.9) * drift;
        const volume24h = Math.max(base.volume24h * (1 + volumeDrift), 40_000);
        const liquidity = Math.max(base.liquidity * (1 + liquidityDrift), 30_000);
        const marketCap = Math.max(base.marketCap * (1 + marketCapDrift), 400_000);

        const payload: LiveUpdate = {
          id: anchor.id,
          price,
          change24h,
          volume24h,
          liquidity,
          marketCap,
        };

        this.cache.set(anchor.id, payload);
        this.subscribers.forEach((subscriber) => subscriber(payload));
      }
    }, 1000);
  }

  private stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = undefined;
    }
  }
}

export const tokenSocket = new MockTokenSocket();
