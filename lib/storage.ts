// localStorage can throw (private mode, blocked storage) — never let it break the page.
export const store = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = localStorage.getItem('revica:' + key)
      return v === null ? fallback : (JSON.parse(v) as T)
    } catch {
      return fallback
    }
  },
  set(key: string, value: unknown) {
    try {
      localStorage.setItem('revica:' + key, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  },
  remove(key: string) {
    try {
      localStorage.removeItem('revica:' + key)
    } catch {
      /* ignore */
    }
  },
}

export const session = {
  get(key: string) {
    try {
      return sessionStorage.getItem('revica:' + key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem('revica:' + key, value)
    } catch {
      /* ignore */
    }
  },
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
