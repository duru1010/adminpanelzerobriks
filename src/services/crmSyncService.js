/**
 * Future CRM & Duplicate-Check API integration adapter.
 * Uses environment variables from .env when backend endpoints are connected.
 */

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || '';
const CRM_SYNC_ENABLED = import.meta.env?.VITE_CRM_SYNC_ENABLED === 'true';

export const checkDuplicateProperty = async ({ projectName, locality, city, wingName, floorNumber }) => {
  if (!CRM_SYNC_ENABLED || !API_BASE_URL) {
    return { isDuplicate: false, matchedId: null, mode: 'local' };
  }

  const response = await fetch(`${API_BASE_URL}/properties/check-duplicate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectName, locality, city, wingName, floorNumber }),
  });

  if (!response.ok) {
    throw new Error(`Duplicate check failed (${response.status})`);
  }

  return response.json();
};

export const syncListingToCrm = async (propertyRecord) => {
  if (!CRM_SYNC_ENABLED || !API_BASE_URL) {
    return { synced: false, mode: 'local', id: propertyRecord.id };
  }

  const response = await fetch(`${API_BASE_URL}/properties`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(propertyRecord),
  });

  if (!response.ok) {
    throw new Error(`CRM sync failed (${response.status})`);
  }

  return response.json();
};
