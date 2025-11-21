import { allTokens } from '@/lib/mock/tokens';
import { randBetween, pickOne } from '@/lib/utils/random';

export type LiveUpdate = {
  id: string;
  price?: number;
  change24h?: number;
  volume24h?: number;
  liquidity?: number;
  marketCap?: number;
};

type Subscriber = (update: LiveUpdate) => void;

class MockTokenSocket {
  private interval?: NodeJS.Timeout;
  private subscribers = new Set<Subscriber>();
  private cache = new Map<string, LiveUpdate>();

  private isComplete(update: LiveUpdate): update is Required<LiveUpdate> {
    return (
      update.price !== undefined &&
      update.change24h !== undefined &&
      update.volume24h !== undefined &&
      update.liquidity !== undefined &&
      update.marketCap !== undefined
    );
  }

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
        const base = last && this.isComplete(last) ? last : ({
          price: anchor.price,
          change24h: anchor.change24h,
          volume24h: anchor.volume24h,
          liquidity: anchor.liquidity,
          marketCap: anchor.marketCap,
          id: anchor.id,
        } satisfies Required<LiveUpdate>);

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

const WS_URL = process.env.NEXT_PUBLIC_TOKEN_SOCKET_URL;
const canUseWebSocket =
  typeof window !== 'undefined' && typeof WebSocket !== 'undefined' && Boolean(WS_URL);

class LiveTokenSocket {
  private subscribers = new Set<Subscriber>();
  private mock = new MockTokenSocket();
  private mockUnsubscribe?: () => void;
  private ws?: WebSocket;
  private reconnectTimer?: ReturnType<typeof setTimeout>;
  private mode: 'websocket' | 'mock' = canUseWebSocket ? 'websocket' : 'mock';

  subscribe(callback: Subscriber) {
    this.subscribers.add(callback);
    this.ensureConnection();

    return () => {
      this.subscribers.delete(callback);
      if (this.subscribers.size === 0) {
        this.teardown();
      }
    };
  }

  private ensureConnection() {
    if (this.mode === 'mock') {
      this.startMock();
      this.scheduleReconnect();
      return;
    }

    this.connectWebSocket();
  }

  private connectWebSocket() {
    if (!WS_URL || this.ws) return;

    try {
      this.ws = new WebSocket(WS_URL);
    } catch {
      this.fallbackToMock();
      return;
    }

    this.ws.onopen = () => {
      this.stopMock();
    };

    this.ws.onmessage = (event: MessageEvent<string>) => {
      this.parseMessage(event.data).forEach((update) => this.broadcast(update));
    };

    this.ws.onerror = () => {
      this.ws?.close();
    };

    this.ws.onclose = () => {
      this.ws = undefined;
      this.fallbackToMock();
    };
  }

  private parseMessage(data: string): LiveUpdate[] {
    try {
      const parsed = JSON.parse(data);
      const updates = Array.isArray(parsed) ? parsed : [parsed];

      return updates
        .map((raw) => this.toLiveUpdate(raw))
        .filter((item): item is LiveUpdate => Boolean(item));
    } catch {
      return [];
    }
  }

  private toLiveUpdate(raw: unknown): LiveUpdate | null {
    if (!raw || typeof raw !== 'object') return null;
    const payload = raw as Record<string, unknown>;
    const id = typeof payload.id === 'string' ? payload.id : undefined;
    if (!id) return null;

    const coerceNumber = (value: unknown) => {
      const parsed = typeof value === 'string' ? Number.parseFloat(value) : Number(value);
      return Number.isFinite(parsed) ? parsed : undefined;
    };

    const price = coerceNumber(payload.price);
    const change24h = coerceNumber(payload.change24h);
    const volume24h = coerceNumber(payload.volume24h);
    const liquidity = coerceNumber(payload.liquidity);
    const marketCap = coerceNumber(payload.marketCap);

    if (
      price === undefined &&
      change24h === undefined &&
      volume24h === undefined &&
      liquidity === undefined &&
      marketCap === undefined
    ) {
      return null;
    }

    const update: LiveUpdate = { id };
    if (price !== undefined) update.price = price;
    if (change24h !== undefined) update.change24h = change24h;
    if (volume24h !== undefined) update.volume24h = volume24h;
    if (liquidity !== undefined) update.liquidity = liquidity;
    if (marketCap !== undefined) update.marketCap = marketCap;

    return Object.keys(update).length > 1 ? update : null;
  }

  private broadcast(update: LiveUpdate) {
    this.subscribers.forEach((subscriber) => subscriber(update));
  }

  private startMock() {
    if (this.mockUnsubscribe) return;
    this.mockUnsubscribe = this.mock.subscribe((update) => this.broadcast(update));
  }

  private stopMock() {
    if (this.mockUnsubscribe) {
      this.mockUnsubscribe();
      this.mockUnsubscribe = undefined;
    }
  }

  private fallbackToMock() {
    if (this.mode !== 'mock') {
      this.mode = 'mock';
    }
    this.startMock();
    this.scheduleReconnect();
  }

  private scheduleReconnect() {
    if (!WS_URL || this.subscribers.size === 0 || this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = undefined;
      if (this.subscribers.size === 0) return;
      this.mode = canUseWebSocket ? 'websocket' : 'mock';
      if (this.mode === 'websocket') {
        this.connectWebSocket();
      }
    }, 4000);
  }

  private teardown() {
    this.stopMock();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = undefined;
    }
  }
}

export const tokenSocket = new LiveTokenSocket();
