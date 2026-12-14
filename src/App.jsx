import React, { useState, useEffect } from 'react';
import { STORAGE_KEY_LISTINGS, STORAGE_KEY_LOGS } from './constants/storageKeys';
import { useLocalStorage } from './hooks/useLocalStorage';
import { buildCollectedPropertyRecord } from './services/propertyService';
import { createAuditLogEntry } from './services/auditLogService';
import { getStoredAdminSession, clearAdminSession } from './services/authService';
import Header from './components/common/Header';
import Toast from './components/common/Toast';
import PropertyListingPortal from './components/portal/PropertyListingPortal';
import AdminPanel from './components/admin/AdminPanel';
import AdminLogin from './components/admin/AdminLogin';

const isAdminPath = () => window.location.pathname.replace(/\/+$/, '') === '/admin';

export default function App() {
  const [viewMode, setViewMode] = useState(() => (isAdminPath() ? 'admin' : 'portal'));
  const [adminSession, setAdminSession] = useState(() => getStoredAdminSession());
  const [activeRole, setActiveRole] = useState(() => getStoredAdminSession()?.role || 'Executive');

  const [collectedListings, setCollectedListings] = useLocalStorage(STORAGE_KEY_LISTINGS, []);
  const [auditLogs, setAuditLogs] = useLocalStorage(STORAGE_KEY_LOGS, []);
  const [showPreview, setShowPreview] = useState(false);
  const [lastSaved, setLastSaved] = useState('Just now');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setViewMode(isAdminPath() ? 'admin' : 'portal');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (targetMode) => {
    const targetPath = targetMode === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setViewMode(targetMode);
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  const recordLog = (action, targetId, details, roleOverride) => {
    const entry = createAuditLogEntry(roleOverride || activeRole, action, targetId, details);
    setAuditLogs((prev) => [entry, ...prev]);
  };

  const handleSubmitListing = (formData, resolvedConfiguration) => {
    const newRecord = buildCollectedPropertyRecord({
      formData,
      existingCount: collectedListings.length,
      resolvedConfiguration,
      activeRole: 'Public Submission',
    });

    setCollectedListings((prev) => [newRecord, ...prev]);
    recordLog(
      'Submitted 5-Step Listing',
      newRecord.id,
      `${newRecord.resolvedConfiguration} • ${newRecord.projectName} (${newRecord.locality}, ${newRecord.city})`,
      'Public User'
    );
    showToast(`Property ${newRecord.id} submitted for verification.`);
    return newRecord.id;
  };

  const handleUpdateListingStatus = (id, updates, actionLabel) => {
    if (!adminSession) return;
    setCollectedListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
    recordLog(actionLabel, id, JSON.stringify(updates));
    showToast(`${id}: ${actionLabel}`);
  };

  const handleDeleteListing = (id) => {
    if (!adminSession) return;
    setCollectedListings((prev) => prev.filter((item) => item.id !== id));
    recordLog('Deleted Listing', id, 'Removed record from Admin Panel');
    showToast(`Deleted listing ${id}`);
  };

  const handleLoginSuccess = (session) => {
    setAdminSession(session);
    setActiveRole(session.role);
    recordLog('Admin Sign In', session.email, `Authenticated as ${session.role}`, session.role);
    showToast(`Welcome, ${session.name} (${session.role})`);
  };

  const handleLogoutAdmin = () => {
    if (adminSession) {
      recordLog('Admin Sign Out', adminSession.email, 'Signed out of Admin Panel', adminSession.role);
    }
    clearAdminSession();
    setAdminSession(null);
    showToast('Signed out of Admin Panel.');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2A]">
      <Header
        viewMode={viewMode}
        adminSession={adminSession}
        lastSaved={lastSaved}
        onOpenPreview={() => setShowPreview(true)}
        onNavigatePortal={() => navigateTo('portal')}
        onLogoutAdmin={handleLogoutAdmin}
      />

      {viewMode === 'portal' ? (
        <PropertyListingPortal
          showPreview={showPreview}
          setShowPreview={setShowPreview}
          onLastSavedChange={setLastSaved}
          onSubmitListing={handleSubmitListing}
        />
      ) : adminSession ? (
        <AdminPanel
          listings={collectedListings}
          auditLogs={auditLogs}
          activeRole={activeRole}
          setActiveRole={setActiveRole}
          adminSession={adminSession}
          onUpdateListingStatus={handleUpdateListingStatus}
          onDeleteListing={handleDeleteListing}
          onGoToForm={() => navigateTo('portal')}
          showToast={showToast}
        />
      ) : (
        <AdminLogin
          onLoginSuccess={handleLoginSuccess}
          onBackToPortal={() => navigateTo('portal')}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
