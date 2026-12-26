'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { ThemeItem } from '@/lib/themes';

export interface ReservationRecord {
  id: string;
  type: 'theme' | 'custom';
  title: string;
  niche: string;
  priceLabel: string;
  email: string;
  storeName: string;
  notes?: string;
  createdAt: string;
}

interface ShopDeckContextValue {
  isDark: boolean;
  toggleTheme: () => void;
  openCustomBuildModal: (presetNiche?: string) => void;
  openReserveModal: (theme: ThemeItem) => void;
  openLiveDemoModal: (theme: ThemeItem) => void;
  reservations: ReservationRecord[];
  addReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
  customBuildOpen: boolean;
  customBuildPresetNiche: string;
  customBuildSessionId: number;
  closeCustomBuildModal: () => void;
  reserveTheme: ThemeItem | null;
  closeReserveModal: () => void;
  demoTheme: ThemeItem | null;
  closeLiveDemoModal: () => void;
}

const ShopDeckContext = createContext<ShopDeckContextValue | null>(null);

const STORAGE_THEME_KEY = 'shopdeck_color_theme';
const STORAGE_ORDERS_KEY = 'shopdeck_reservations';

const themeListeners = new Set<() => void>();
let cachedThemeSnapshot: boolean | null = null;

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);

  let mediaQuery: MediaQueryList | null = null;
  const onMediaChange = () => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (!saved) {
        cachedThemeSnapshot = null;
        callback();
      }
    } catch {
      cachedThemeSnapshot = null;
      callback();
    }
  };
  const onStorageChange = (e: StorageEvent) => {
    if (e.key === STORAGE_THEME_KEY) {
      cachedThemeSnapshot = null;
      callback();
    }
  };

  if (typeof window !== 'undefined') {
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorageChange);
  }

  return () => {
    themeListeners.delete(callback);
    if (mediaQuery) {
      mediaQuery.removeEventListener('change', onMediaChange);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorageChange);
    }
  };
}

function getThemeSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light') {
      cachedThemeSnapshot = false;
      return false;
    }
    if (saved === 'dark') {
      cachedThemeSnapshot = true;
      return true;
    }
  } catch {
    // Ignore storage read errors
  }

  if (cachedThemeSnapshot !== null) {
    return cachedThemeSnapshot;
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark;
}

function getServerThemeSnapshot(): boolean {
  return false;
}

function notifyThemeListeners() {
  themeListeners.forEach((cb) => cb());
}

const orderListeners = new Set<() => void>();
let cachedOrdersRaw: string | null = null;
let cachedOrders: ReservationRecord[] = [];
const EMPTY_ORDERS: ReservationRecord[] = [];

function subscribeOrders(callback: () => void) {
  orderListeners.add(callback);
  return () => {
    orderListeners.delete(callback);
  };
}

function getOrdersSnapshot(): ReservationRecord[] {
  if (typeof window === 'undefined') return EMPTY_ORDERS;
  try {
    const raw = window.localStorage.getItem(STORAGE_ORDERS_KEY);
    if (raw !== cachedOrdersRaw) {
      cachedOrdersRaw = raw;
      const parsed = raw ? JSON.parse(raw) : [];
      cachedOrders = Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    return EMPTY_ORDERS;
  }
  return cachedOrders;
}

function getServerOrdersSnapshot(): ReservationRecord[] {
  return EMPTY_ORDERS;
}

function notifyOrderListeners() {
  orderListeners.forEach((cb) => cb());
}

export function ShopDeckProvider({ children }: { children: React.ReactNode }) {
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const reservations = useSyncExternalStore(
    subscribeOrders,
    getOrdersSnapshot,
    getServerOrdersSnapshot
  );

  const [customBuildOpen, setCustomBuildOpen] = useState(false);
  const [customBuildPresetNiche, setCustomBuildPresetNiche] = useState('');
  const [customBuildSessionId, setCustomBuildSessionId] = useState(0);
  const [reserveTheme, setReserveTheme] = useState<ThemeItem | null>(null);
  const [demoTheme, setDemoTheme] = useState<ThemeItem | null>(null);

  // Sync external DOM class with current theme preference
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    const next = !getThemeSnapshot();
    cachedThemeSnapshot = next;
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, next ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
    notifyThemeListeners();
  }, []);

  const openCustomBuildModal = useCallback((presetNiche = '') => {
    setCustomBuildPresetNiche(presetNiche);
    setCustomBuildSessionId((n) => n + 1);
    setCustomBuildOpen(true);
  }, []);

  const closeCustomBuildModal = useCallback(() => {
    setCustomBuildOpen(false);
  }, []);

  const openReserveModal = useCallback((theme: ThemeItem) => {
    setDemoTheme(null);
    setReserveTheme(theme);
  }, []);

  const closeReserveModal = useCallback(() => {
    setReserveTheme(null);
  }, []);

  const openLiveDemoModal = useCallback((theme: ThemeItem) => {
    setDemoTheme(theme);
  }, []);

  const closeLiveDemoModal = useCallback(() => {
    setDemoTheme(null);
  }, []);

  const addReservation = useCallback(
    (input: Omit<ReservationRecord, 'id' | 'createdAt'>): ReservationRecord => {
      const newRecord: ReservationRecord = {
        ...input,
        id: `SD-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
      };
      const updated = [newRecord, ...getOrdersSnapshot()];
      const serialized = JSON.stringify(updated);
      cachedOrdersRaw = serialized;
      cachedOrders = updated;
      try {
        window.localStorage.setItem(STORAGE_ORDERS_KEY, serialized);
      } catch {
        // Ignore storage write errors
      }
      notifyOrderListeners();
      return newRecord;
    },
    []
  );

  return (
    <ShopDeckContext.Provider
      value={{
        isDark,
        toggleTheme,
        openCustomBuildModal,
        openReserveModal,
        openLiveDemoModal,
        reservations,
        addReservation,
        customBuildOpen,
        customBuildPresetNiche,
        customBuildSessionId,
        closeCustomBuildModal,
        reserveTheme,
        closeReserveModal,
        demoTheme,
        closeLiveDemoModal,
      }}
    >
      {children}
    </ShopDeckContext.Provider>
  );
}

export function useShopDeck() {
  const ctx = useContext(ShopDeckContext);
  if (!ctx) {
    throw new Error('useShopDeck must be used inside ShopDeckProvider');
  }
  return ctx;
}
