import { STORAGE_KEY_PORTAL_SESSION } from '../constants/storageKeys';

export const STORAGE_KEY_EMPLOYEE_TARGETS = 'zerobriks_employee_targets_v1';
export const DEFAULT_EMPLOYEE_TARGET = 15;

export const normalizeKey = (val) => String(val || '').trim().toLowerCase();

export const readEmployeeTargetsMap = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_EMPLOYEE_TARGETS);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

export const writeEmployeeTargetsMap = (map) => {
  try {
    window.localStorage.setItem(STORAGE_KEY_EMPLOYEE_TARGETS, JSON.stringify(map));
    window.dispatchEvent(new Event('zerobriks:targets-updated'));
  } catch {
    // Ignore storage quota or sandbox errors
  }
};

export const getAssignedTargetForEmployee = (employee, fallback = DEFAULT_EMPLOYEE_TARGET) => {
  if (!employee) return fallback;
  const map = readEmployeeTargetsMap();

  const candidates = [
    normalizeKey(employee.id || employee.employeeId),
    normalizeKey(employee.email || employee.employeeEmail),
    normalizeKey(employee.name || employee.employeeName),
  ].filter(Boolean);

  for (const key of candidates) {
    const entry = map[key];
    if (entry && Number.isFinite(Number(entry.target)) && Number(entry.target) >= 0) {
      return Number(entry.target);
    }
  }

  const inlineTarget = Number(employee.target ?? employee.assignedTarget);
  if (Number.isFinite(inlineTarget) && inlineTarget >= 0) {
    return inlineTarget;
  }

  return fallback;
};

export const setAssignedTargetForEmployee = (employee, targetValue, assignedBy = {}) => {
  const cleanTarget = Math.max(0, Math.floor(Number(targetValue) || 0));
  const map = readEmployeeTargetsMap();

  const record = {
    target: cleanTarget,
    employeeId: employee.id || '',
    employeeEmail: normalizeKey(employee.email),
    employeeName: employee.name || '',
    assignedTlName: employee.assignedTlName || assignedBy.name || '',
    assignedTlEmail: normalizeKey(employee.assignedTlEmail || assignedBy.email || ''),
    updatedAt: new Date().toISOString(),
  };

  const keys = [
    normalizeKey(employee.id),
    normalizeKey(employee.email),
    normalizeKey(employee.name),
  ].filter(Boolean);

  for (const key of keys) {
    map[key] = record;
  }

  writeEmployeeTargetsMap(map);
  return cleanTarget;
};

export const countAchievedListingsForEmployee = (employee, listings = []) => {
  if (!employee || !Array.isArray(listings)) return 0;

  const empEmail = normalizeKey(employee.email || employee.employeeEmail);
  const empId = normalizeKey(employee.id || employee.employeeId);
  const empName = normalizeKey(employee.name || employee.employeeName);

  return listings.filter((item) => {
    const raw = item?.raw || {};
    const itemEmail = normalizeKey(
      item.createdByEmployeeEmail || raw.createdByEmployeeEmail || item.employeeEmail
    );
    const itemId = normalizeKey(
      item.createdByEmployeeId || raw.createdByEmployeeId || item.employeeId
    );
    const itemName = normalizeKey(
      item.createdByEmployeeName || raw.createdByEmployeeName || item.employeeName
    );

    return (
      (empEmail && itemEmail === empEmail) ||
      (empId && itemId === empId) ||
      (empName && itemName === empName)
    );
  }).length;
};

export const syncPortalSessionTarget = (targetValue) => {
  try {
    const raw =
      window.sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
      window.sessionStorage.getItem('zerobriks_portal_auth_v1');
    if (!raw) return;
    const session = JSON.parse(raw);
    const updated = { ...session, target: targetValue };
    window.sessionStorage.setItem(STORAGE_KEY_PORTAL_SESSION, JSON.stringify(updated));
  } catch {
    // Ignore sessionStorage restrictions
  }
};