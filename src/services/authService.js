import { STORAGE_KEY_ADMIN_SESSION } from '../constants/storageKeys';

export const ADMIN_ACCOUNTS = [
  {
    email: import.meta.env?.VITE_ADMIN_EMAIL || 'admin@zerobriks.com',
    password: import.meta.env?.VITE_ADMIN_PASSWORD || 'Admin@123',
    name: 'Aarav Kulkarni',
    role: 'Super Admin',
  },
  {
    email: 'manager@zerobriks.com',
    password: 'Manager@123',
    name: 'Priya Deshmukh',
    role: 'Manager',
  },
  {
    email: 'exec@zerobriks.com',
    password: 'Exec@123',
    name: 'Rohan Joshi',
    role: 'Executive',
  },
];

export const authenticateAdmin = (email, password) => {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  const matched = ADMIN_ACCOUNTS.find(
    (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === rawPassword
  );

  if (!matched) {
    return { success: false, error: 'Invalid email or password. Please try again.' };
  }

  const session = {
    email: matched.email,
    name: matched.name,
    role: matched.role,
    loggedInAt: new Date().toISOString(),
  };

  saveAdminSession(session);
  return { success: true, session };
};

export const getStoredAdminSession = () => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY_ADMIN_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveAdminSession = (session) => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY_ADMIN_SESSION, JSON.stringify(session));
  } catch {
    // Ignore storage quota or sandbox security errors
  }
};

export const clearAdminSession = () => {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY_ADMIN_SESSION);
  } catch {
    // Ignore storage errors
  }
};
