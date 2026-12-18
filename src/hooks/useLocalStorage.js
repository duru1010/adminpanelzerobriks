import { useState, useEffect } from 'react';

const stripPhotoUrls = (value) => {
  if (!Array.isArray(value)) return value;
  return value.map((item) => {
    if (!item || typeof item !== 'object') return item;
    const cleanPhotos = {};
    if (item.photos && typeof item.photos === 'object') {
      for (const [k, v] of Object.entries(item.photos)) {
        cleanPhotos[k] = v && typeof v === 'object' ? { name: v.name || k, url: '' } : v;
      }
    }
    const next = { ...item, photos: cleanPhotos };
    if (next.raw && typeof next.raw === 'object') {
      next.raw = { ...next.raw, photos: cleanPhotos };
    }
    return next;
  });
};

export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      if (key === 'zerobriks_collected_listings_v1') {
        try {
          window.localStorage.setItem(key, JSON.stringify(stripPhotoUrls(value)));
          console.warn('localStorage quota hit: saved listings without base64 photo previews.');
          return;
        } catch (retryErr) {
          console.error('Failed to persist listings even after stripping photos:', retryErr);
        }
      } else {
        console.warn(`localStorage write failed for "${key}":`, err);
      }
    }
  }, [key, value]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        setValue(e.newValue ? JSON.parse(e.newValue) : defaultValue);
      } catch {
        // Ignore malformed storage updates
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, defaultValue]);

  return [value, setValue];
}