import { STORAGE_KEY_LOGS } from '../constants/storageKeys';

export const createAuditLogEntry = (role, action, targetId, details) => {
  const now = new Date();
  const timestamp = `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  return {
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp,
    role,
    action,
    targetId,
    details,
  };
};

export const loadStoredAuditLogs = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LOGS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};
