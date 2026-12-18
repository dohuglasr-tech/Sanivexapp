'use client';

import { useEffect } from 'react';

const STORAGE_KEY = 'sanivex_attribution';
const ATTRIBUTION_KEYS = [
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AttributionParams = Partial<Record<AttributionKey, string>>;

export function getAttributionParams(): AttributionParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const result: AttributionParams = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = parsed[key];
      if (typeof value === 'string' && value.trim() !== '') {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function AttributionTracker() {
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const captured: AttributionParams = {};
      for (const key of ATTRIBUTION_KEYS) {
        const value = searchParams.get(key);
        if (value && value.trim() !== '') {
          captured[key] = value.trim();
        }
      }
      if (Object.keys(captured).length > 0) {
        const existing = getAttributionParams();
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...existing, ...captured }));
      }
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, []);

  return null;
}
