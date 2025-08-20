export type CacheEntry<T> = {
  createdAt: number;
  val: T;
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  add<T>(key: string, val: T) {
    const entry = { createdAt: Date.now(), val: val };
    this.#cache.set(key, entry);
  }

  get<T>(key: string): CacheEntry<T> | undefined {
    if (this.#cache.has(key)) {
      return this.#cache.get(key);
    }
    return undefined;
  }

  #reap() {
    const reapTime = Date.now() - this.#interval;
    for (let [key, value] of this.#cache) {
      if (value.createdAt < reapTime) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap();
    }, this.#interval);
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
