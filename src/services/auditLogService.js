// import { STORAGE_KEY_LOGS } from '../constants/storageKeys';

// export const createAuditLogEntry = (role, action, targetId, details) => {
//   const now = new Date();
//   const timestamp = `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString([], {
//     hour: '2-digit',
//     minute: '2-digit',
//   })}`;

//   return {
//     id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
//     timestamp,
//     role,
//     action,
//     targetId,
//     details,
//   };
// };

// export const loadStoredAuditLogs = () => {
//   try {
//     const raw = window.localStorage.getItem(STORAGE_KEY_LOGS);
//     return raw ? JSON.parse(raw) : [];
//   } catch {
//     return [];
//   }
// };


import { STORAGE_KEY_LOGS } from '../constants/storageKeys';

const detectDeviceInfo = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      deviceName: 'Server / Unknown',
      deviceType: 'Unknown',
      os: 'Unknown',
      browser: 'Unknown',
      platform: 'Unknown',
      userAgent: '',
      viewport: '',
      language: '',
    };
  }

  const ua = navigator.userAgent || '';
  const uaData = navigator.userAgentData;
  const platform =
    uaData?.platform || navigator.platform || 'Unknown Platform';

  // OS detection
  let os = 'Unknown OS';
  if (/windows nt 10|windows nt 11/i.test(ua)) os = 'Windows 10/11';
  else if (/windows/i.test(ua)) os = 'Windows';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  // Device type detection
  let deviceType = 'Desktop';
  if (uaData?.mobile || /mobi|android.+mobile|iphone|ipod/i.test(ua)) {
    deviceType = 'Mobile';
  } else if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    deviceType = 'Tablet';
  }

  // Browser detection
  let browser = 'Unknown Browser';
  if (/edg\//i.test(ua)) browser = 'Microsoft Edge';
  else if (/opr\/|opera/i.test(ua)) browser = 'Opera';
  else if (/chrome|crios/i.test(ua) && !/edg\//i.test(ua)) browser = 'Google Chrome';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) browser = 'Safari';

  // Specific model hint if available
  let modelHint = '';
  if (/iphone/i.test(ua)) modelHint = 'iPhone';
  else if (/ipad/i.test(ua)) modelHint = 'iPad';
  else if (/sm-|galaxy|pixel|oneplus|redmi|realme|vivo|oppo/i.test(ua)) {
    const match = ua.match(/(SM-[A-Z0-9]+|Pixel [0-9a-zA-Z ]+|CPH[0-9]+|RMX[0-9]+|V[0-9]{4})/i);
    modelHint = match ? match[0].trim() : 'Android Device';
  }

  const deviceName = [modelHint || deviceType, os, browser]
    .filter(Boolean)
    .join(' • ');

  const viewport = `${window.innerWidth}x${window.innerHeight}`;
  const language = navigator.language || 'en-IN';

  return {
    deviceName,
    deviceType,
    os,
    browser,
    platform,
    userAgent: ua,
    viewport,
    language,
  };
};

const getSessionId = () => {
  if (typeof window === 'undefined') return 'SSR';
  try {
    const key = 'zerobriks_audit_session_id';
    let id = window.sessionStorage.getItem(key);
    if (!id) {
      id = `SES-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      window.sessionStorage.setItem(key, id);
    }
    return id;
  } catch {
    return 'SESSION-UNAVAILABLE';
  }
};

export const createAuditLogEntry = (role, action, targetId, details, meta = {}) => {
  const now = new Date();
  const timestamp = `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })}`;

  const device = detectDeviceInfo();
  const sessionId = getSessionId();

  const normalizedDetails =
    typeof details === 'string'
      ? details
      : JSON.stringify(details ?? {});

  const trackingSummary = [
    normalizedDetails,
    `[Device: ${device.deviceName}]`,
    meta.userEmail ? `[User: ${meta.userEmail}]` : null,
    meta.loginMethod ? `[Login: ${meta.loginMethod}]` : null,
    meta.formStep ? `[5-Step Form: Step ${meta.formStep}]` : null,
  ]
    .filter(Boolean)
    .join(' ');

  return {
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp,
    isoTimestamp: now.toISOString(),
    sessionId,
    role,
    action,
    targetId,
    details: trackingSummary,
    rawDetails: details,
    tracking: {
      deviceName: device.deviceName,
      deviceType: device.deviceType,
      os: device.os,
      browser: device.browser,
      platform: device.platform,
      viewport: device.viewport,
      language: device.language,
      userAgent: device.userAgent,
      userId: meta.userId || null,
      userEmail: meta.userEmail || null,
      loginMethod: meta.loginMethod || null, // e.g. 'password', 'otp', 'sso', 'demo'
      formName: meta.formName || '5-Step Property Listing Form',
      formStep: meta.formStep ?? null, // 1..5
      formEvent: meta.formEvent || null, // e.g. 'step_viewed', 'step_saved', 'submitted'
      route:
        typeof window !== 'undefined' ? window.location.pathname : meta.route || '',
    },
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

export const appendAuditLog = (entry, maxLogs = 500) => {
  const existing = loadStoredAuditLogs();
  const next = [entry, ...existing].slice(0, maxLogs);
  try {
    window.localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(next));
    window.dispatchEvent(
      new CustomEvent('zerobriks:audit-logs-updated', { detail: next })
    );
  } catch {
    // Ignore storage quota/restriction errors
  }
  return next;
};

// Helper 1: Track login method & device
export const logLoginAudit = ({
  role,
  userId,
  userEmail,
  loginMethod = 'password',
  status = 'success',
}) => {
  const entry = createAuditLogEntry(
    role,
    status === 'success' ? 'LOGIN_SUCCESS' : 'LOGIN_FAILED',
    userEmail || userId || 'AUTH',
    `Logged in via ${loginMethod} (${status})`,
    { userId, userEmail, loginMethod }
  );
  appendAuditLog(entry);
  return entry;
};

// Helper 2: Track 5-step form progress & submission
export const logFiveStepFormAudit = ({
  role,
  userId,
  userEmail,
  loginMethod,
  step,
  event = 'step_change',
  listingId = 'DRAFT',
  extraDetails = '',
}) => {
  const entry = createAuditLogEntry(
    role,
    `FORM_5STEP_${String(event).toUpperCase()}`,
    listingId,
    extraDetails || `5-Step form event: ${event} at Step ${step}`,
    {
      userId,
      userEmail,
      loginMethod,
      formName: '5-Step Property Listing Form',
      formStep: step,
      formEvent: event,
    }
  );
  appendAuditLog(entry);
  return entry;
};