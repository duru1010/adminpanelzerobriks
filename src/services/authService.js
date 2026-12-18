// import { STORAGE_KEY_ADMIN_SESSION } from '../constants/storageKeys';

// export const ADMIN_ACCOUNTS = [
//   {
//     email: import.meta.env?.VITE_ADMIN_EMAIL || 'admin@zerobriks.com',
//     password: import.meta.env?.VITE_ADMIN_PASSWORD || 'Admin@123',
//     name: 'Aarav Kulkarni',
//     role: 'Super Admin',
//   },
//   {
//     email: 'manager@zerobriks.com',
//     password: 'Manager@123',
//     name: 'Priya Deshmukh',
//     role: 'Manager',
//   },
//   {
//     email: 'exec@zerobriks.com',
//     password: 'Exec@123',
//     name: 'Rohan Joshi',
//     role: 'Executive',
//   },
// ];

// export const authenticateAdmin = (email, password) => {
//   const normalizedEmail = String(email || '').trim().toLowerCase();
//   const rawPassword = String(password || '');

//   const matched = ADMIN_ACCOUNTS.find(
//     (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === rawPassword
//   );

//   if (!matched) {
//     return { success: false, error: 'Invalid email or password. Please try again.' };
//   }

//   const session = {
//     email: matched.email,
//     name: matched.name,
//     role: matched.role,
//     loggedInAt: new Date().toISOString(),
//   };

//   saveAdminSession(session);
//   return { success: true, session };
// };

// export const getStoredAdminSession = () => {
//   try {
//     const raw = window.sessionStorage.getItem(STORAGE_KEY_ADMIN_SESSION);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// };

// export const saveAdminSession = (session) => {
//   try {
//     window.sessionStorage.setItem(STORAGE_KEY_ADMIN_SESSION, JSON.stringify(session));
//   } catch {
//     // Ignore storage quota or sandbox security errors
//   }
// };

// export const clearAdminSession = () => {
//   try {
//     window.sessionStorage.removeItem(STORAGE_KEY_ADMIN_SESSION);
//   } catch {
//     // Ignore storage errors
//   }
// };




import { STORAGE_KEY_ADMIN_SESSION } from '../constants/storageKeys';

const STORAGE_KEY_EMPLOYEES = 'zerobriks_employees';
const STORAGE_KEY_PORTAL_SESSION = 'zerobriks_portal_session';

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

// Team Leaders list used for the "Assign TL" dropdown
export const TEAM_LEADERS = [
  { id: 'tl-1', name: 'Priya Deshmukh', email: 'manager@zerobriks.com' },
  { id: 'tl-2', name: 'Rohan Joshi', email: 'exec@zerobriks.com' },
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

/* ---------- Employee & 5-Step Portal Auth Additions ---------- */

export const getEmployees = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_EMPLOYEES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveEmployees = (employees) => {
  try {
    window.localStorage.setItem(STORAGE_KEY_EMPLOYEES, JSON.stringify(employees));
  } catch {
    // Ignore storage quota or sandbox security errors
  }
};

export const createEmployee = ({ name, email, password, assignedTlEmail }) => {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (!cleanName) {
    return { success: false, error: 'Employee name is required.' };
  }
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { success: false, error: 'Valid email ID is required.' };
  }
  if (!rawPassword || rawPassword.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters.' };
  }
  if (!assignedTlEmail) {
    return { success: false, error: 'Please assign a Team Leader (TL).' };
  }

  const existing = getEmployees();
  if (
    existing.some((emp) => emp.email.toLowerCase() === cleanEmail) ||
    ADMIN_ACCOUNTS.some((acc) => acc.email.toLowerCase() === cleanEmail)
  ) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const tl = TEAM_LEADERS.find((t) => t.email === assignedTlEmail);
  const newEmployee = {
    id: `EMP-${String(existing.length + 1).padStart(4, '0')}`,
    name: cleanName,
    email: cleanEmail,
    password: rawPassword,
    role: 'Employee',
    assignedTlEmail,
    assignedTlName: tl?.name || assignedTlEmail,
    isActive: true,
    createdAt: new Date().toISOString(),
  };

  saveEmployees([newEmployee, ...existing]);
  return { success: true, employee: newEmployee };
};

export const updateEmployeeTL = (employeeId, assignedTlEmail) => {
  const tl = TEAM_LEADERS.find((t) => t.email === assignedTlEmail);
  const updated = getEmployees().map((emp) =>
    emp.id === employeeId
      ? { ...emp, assignedTlEmail, assignedTlName: tl?.name || assignedTlEmail }
      : emp
  );
  saveEmployees(updated);
  return updated;
};

export const toggleEmployeeStatus = (employeeId) => {
  const updated = getEmployees().map((emp) =>
    emp.id === employeeId ? { ...emp, isActive: !emp.isActive } : emp
  );
  saveEmployees(updated);
  return updated;
};

export const authenticateEmployee = (email, password) => {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  const matched = getEmployees().find(
    (emp) => emp.email.toLowerCase() === normalizedEmail && emp.password === rawPassword
  );

  if (!matched) {
    return { success: false, error: 'Invalid employee email or password.' };
  }
  if (!matched.isActive) {
    return { success: false, error: 'Your account is disabled. Contact Admin.' };
  }

  const session = {
    id: matched.id,
    email: matched.email,
    name: matched.name,
    role: matched.role,
    assignedTlEmail: matched.assignedTlEmail,
    assignedTlName: matched.assignedTlName,
    loggedInAt: new Date().toISOString(),
  };

  savePortalSession(session);
  return { success: true, session };
};

export const getStoredPortalSession = () => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const savePortalSession = (session) => {
  try {
    window.sessionStorage.setItem(STORAGE_KEY_PORTAL_SESSION, JSON.stringify(session));
  } catch {
    // Ignore storage quota or sandbox security errors
  }
};

export const clearPortalSession = () => {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY_PORTAL_SESSION);
  } catch {
    // Ignore storage errors
  }
};