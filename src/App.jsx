// // import React, { useState, useEffect, useMemo } from 'react';
// // import {
// //   STORAGE_KEY_LISTINGS,
// //   STORAGE_KEY_LOGS,
// //   STORAGE_KEY_PORTAL_SESSION,
// // } from './constants/storageKeys';
// // import { useLocalStorage } from './hooks/useLocalStorage';
// // import { buildCollectedPropertyRecord } from './services/propertyService';
// // import { createAuditLogEntry } from './services/auditLogService';
// // import { getStoredAdminSession, clearAdminSession } from './services/authService';
// // import Header from './components/common/Header';
// // import Toast from './components/common/Toast';
// // import PropertyListingPortal from './components/portal/PropertyListingPortal';
// // import AdminPanel from './components/admin/AdminPanel';
// // import AdminLogin from './components/admin/AdminLogin';

// // const isAdminPath = () => window.location.pathname.replace(/\/+$/, '') === '/admin';
// // const PORTAL_AUTH_FALLBACK_KEY = 'zerobriks_portal_auth_v1';

// // const readPortalSession = () => {
// //   try {
// //     const raw =
// //       sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
// //       sessionStorage.getItem(PORTAL_AUTH_FALLBACK_KEY);
// //     return raw ? JSON.parse(raw) : null;
// //   } catch {
// //     return null;
// //   }
// // };

// // export default function App() {
// //   const [viewMode, setViewMode] = useState(() => (isAdminPath() ? 'admin' : 'portal'));
// //   const [adminSession, setAdminSession] = useState(() => getStoredAdminSession());
// //   const [activeRole, setActiveRole] = useState(() => getStoredAdminSession()?.role || 'Executive');
// //   const [portalSession, setPortalSession] = useState(() => readPortalSession());

// //   const isPortalAuthenticated = Boolean(portalSession);

// //   const [collectedListings, setCollectedListings] = useLocalStorage(STORAGE_KEY_LISTINGS, []);
// //   const [auditLogs, setAuditLogs] = useLocalStorage(STORAGE_KEY_LOGS, []);
// //   const [showPreview, setShowPreview] = useState(false);
// //   const [lastSaved, setLastSaved] = useState('Just now');
// //   const [toast, setToast] = useState(null);

// //   useEffect(() => {
// //     const handlePopState = () => {
// //       setViewMode(isAdminPath() ? 'admin' : 'portal');
// //       setPortalSession(readPortalSession());
// //     };
// //     window.addEventListener('popstate', handlePopState);
// //     return () => window.removeEventListener('popstate', handlePopState);
// //   }, []);

// //   const portalAchievedCount = useMemo(() => {
// //     if (!portalSession) return 0;

// //     const email = (portalSession.email || '').trim().toLowerCase();
// //     const id = String(portalSession.id || '').trim().toLowerCase();
// //     const name = (portalSession.name || '').trim().toLowerCase();

// //     return collectedListings.filter((item) => {
// //       const itemEmail = String(
// //         item.createdByEmployeeEmail || item.raw?.createdByEmployeeEmail || ''
// //       )
// //         .trim()
// //         .toLowerCase();
// //       const itemId = String(
// //         item.createdByEmployeeId || item.raw?.createdByEmployeeId || ''
// //       )
// //         .trim()
// //         .toLowerCase();
// //       const itemName = String(
// //         item.createdByEmployeeName || item.raw?.createdByEmployeeName || ''
// //       )
// //         .trim()
// //         .toLowerCase();

// //       return (
// //         (email && itemEmail === email) ||
// //         (id && itemId === id) ||
// //         (name && itemName === name)
// //       );
// //     }).length;
// //   }, [collectedListings, portalSession]);

// //   const navigateTo = (targetMode) => {
// //     const targetPath = targetMode === 'admin' ? '/admin' : '/';
// //     if (window.location.pathname !== targetPath) {
// //       window.history.pushState({}, '', targetPath);
// //     }
// //     setViewMode(targetMode);
// //   };

// //   const showToast = (msg, type = 'success') => {
// //     setToast({ msg, type });
// //     window.setTimeout(() => setToast(null), 3500);
// //   };

// //   const recordLog = (action, targetId, details, roleOverride) => {
// //     const entry = createAuditLogEntry(roleOverride || activeRole, action, targetId, details);
// //     setAuditLogs((prev) => [entry, ...prev]);
// //   };

// //   const handleSubmitListing = (formData, resolvedConfiguration) => {
// //     const newRecord = buildCollectedPropertyRecord({
// //       formData,
// //       existingCount: collectedListings.length,
// //       resolvedConfiguration,
// //       activeRole: 'Public Submission',
// //     });

// //     const enrichedRecord = {
// //       ...newRecord,
// //       createdByEmployeeId: formData.createdByEmployeeId || '',
// //       createdByEmployeeName: formData.createdByEmployeeName || '',
// //       createdByEmployeeEmail: formData.createdByEmployeeEmail || '',
// //       assignedTlName: formData.assignedTlName || '',
// //       assignedTlEmail: formData.assignedTlEmail || '',
// //       visitingCustomerName: formData.visitingCustomerName || '',
// //     };

// //     setCollectedListings((prev) => [enrichedRecord, ...prev]);
// //     recordLog(
// //       'Submitted 5-Step Listing',
// //       enrichedRecord.id,
// //       `${enrichedRecord.resolvedConfiguration} • ${enrichedRecord.projectName} (${enrichedRecord.locality}, ${enrichedRecord.city})`,
// //       'Public User'
// //     );
// //     showToast(`Property ${enrichedRecord.id} submitted for verification.`);
// //     return enrichedRecord.id;
// //   };

// //   const handleUpdateListingStatus = (id, updates, actionLabel) => {
// //     if (!adminSession) return;
// //     setCollectedListings((prev) =>
// //       prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
// //     );
// //     recordLog(actionLabel, id, JSON.stringify(updates));
// //     showToast(`${id}: ${actionLabel}`);
// //   };

// //   const handleDeleteListing = (id) => {
// //     if (!adminSession) return;
// //     setCollectedListings((prev) => prev.filter((item) => item.id !== id));
// //     recordLog('Deleted Listing', id, 'Removed record from Admin Panel');
// //     showToast(`Deleted listing ${id}`);
// //   };

// //   const handleLoginSuccess = (session) => {
// //     setAdminSession(session);
// //     setActiveRole(session.role);
// //     recordLog('Admin Sign In', session.email, `Authenticated as ${session.role}`, session.role);
// //     showToast(`Welcome, ${session.name} (${session.role})`);
// //   };

// //   const handleLogoutAdmin = () => {
// //     if (adminSession) {
// //       recordLog('Admin Sign Out', adminSession.email, 'Signed out of Admin Panel', adminSession.role);
// //     }
// //     clearAdminSession();
// //     setAdminSession(null);
// //     showToast('Signed out of Admin Panel.');
// //   };

// //   const shouldShowHeader =
// //     (viewMode === 'admin' && Boolean(adminSession)) ||
// //     (viewMode === 'portal' && isPortalAuthenticated);

// //   return (
// //     <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2A]">
// //       {shouldShowHeader && (
// //         <Header
// //           viewMode={viewMode}
// //           adminSession={adminSession}
// //           lastSaved={lastSaved}
// //           onOpenPreview={() => setShowPreview(true)}
// //           onNavigatePortal={() => navigateTo('portal')}
// //           onLogoutAdmin={handleLogoutAdmin}
// //         />
// //       )}

// //       {viewMode === 'portal' ? (
// //         <PropertyListingPortal
// //           showPreview={showPreview}
// //           setShowPreview={setShowPreview}
// //           onLastSavedChange={setLastSaved}
// //           onSubmitListing={handleSubmitListing}
// //           onAuthChange={() => setPortalSession(readPortalSession())}
// //           achievedCount={portalAchievedCount}
// //         />
// //       ) : adminSession ? (
// //         <AdminPanel
// //           listings={collectedListings}
// //           auditLogs={auditLogs}
// //           activeRole={activeRole}
// //           setActiveRole={setActiveRole}
// //           adminSession={adminSession}
// //           onUpdateListingStatus={handleUpdateListingStatus}
// //           onDeleteListing={handleDeleteListing}
// //           onGoToForm={() => navigateTo('portal')}
// //           showToast={showToast}
// //         />
// //       ) : (
// //         <AdminLogin
// //           onLoginSuccess={handleLoginSuccess}
// //           onBackToPortal={() => navigateTo('portal')}
// //         />
// //       )}

// //       <Toast toast={toast} onDismiss={() => setToast(null)} />
// //     </div>
// //   );
// // }




// import React, { useState, useEffect, useMemo } from 'react';
// import {
//   STORAGE_KEY_LISTINGS,
//   STORAGE_KEY_LOGS,
//   STORAGE_KEY_PORTAL_SESSION,
// } from './constants/storageKeys';
// import { useLocalStorage } from './hooks/useLocalStorage';
// import { buildCollectedPropertyRecord } from './services/propertyService';
// import { createAuditLogEntry } from './services/auditLogService';
// import { getStoredAdminSession, clearAdminSession } from './services/authService';
// import Header from './components/common/Header';
// import Toast from './components/common/Toast';
// import PropertyListingPortal from './components/portal/PropertyListingPortal';
// import AdminPanel from './components/admin/AdminPanel';
// import AdminLogin from './components/admin/AdminLogin';

// const isAdminPath = () => window.location.pathname.replace(/\/+$/, '') === '/admin';
// const PORTAL_AUTH_FALLBACK_KEY = 'zerobriks_portal_auth_v1';

// const readPortalSession = () => {
//   try {
//     const raw =
//       sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
//       sessionStorage.getItem(PORTAL_AUTH_FALLBACK_KEY);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// };

// const normalize = (val) => String(val || '').trim().toLowerCase();

// export default function App() {
//   const [viewMode, setViewMode] = useState(() => (isAdminPath() ? 'admin' : 'portal'));
//   const [adminSession, setAdminSession] = useState(() => getStoredAdminSession());
//   const [activeRole, setActiveRole] = useState(() => getStoredAdminSession()?.role || 'Executive');
//   const [portalSession, setPortalSession] = useState(() => readPortalSession());

//   const isPortalAuthenticated = Boolean(portalSession);

//   const [collectedListings, setCollectedListings] = useLocalStorage(STORAGE_KEY_LISTINGS, []);
//   const [auditLogs, setAuditLogs] = useLocalStorage(STORAGE_KEY_LOGS, []);
//   const [showPreview, setShowPreview] = useState(false);
//   const [lastSaved, setLastSaved] = useState('Just now');
//   const [toast, setToast] = useState(null);

//   useEffect(() => {
//     const syncSession = () => setPortalSession(readPortalSession());
//     const handlePopState = () => {
//       setViewMode(isAdminPath() ? 'admin' : 'portal');
//       syncSession();
//     };

//     window.addEventListener('popstate', handlePopState);
//     window.addEventListener('storage', syncSession);
//     return () => {
//       window.removeEventListener('popstate', handlePopState);
//       window.removeEventListener('storage', syncSession);
//     };
//   }, []);

//   const portalAchievedCount = useMemo(() => {
//     if (!portalSession) return 0;

//     const email = normalize(portalSession.email);
//     const id = normalize(portalSession.id || portalSession.employeeId);
//     const name = normalize(portalSession.name || portalSession.employeeName);

//     return collectedListings.filter((item) => {
//       const raw = item?.raw || {};
//       const itemEmail = normalize(
//         item.createdByEmployeeEmail || raw.createdByEmployeeEmail || item.employeeEmail
//       );
//       const itemId = normalize(
//         item.createdByEmployeeId || raw.createdByEmployeeId || item.employeeId
//       );
//       const itemName = normalize(
//         item.createdByEmployeeName || raw.createdByEmployeeName || item.employeeName
//       );

//       return (
//         (email && itemEmail === email) ||
//         (id && itemId === id) ||
//         (name && itemName === name)
//       );
//     }).length;
//   }, [collectedListings, portalSession]);

//   const navigateTo = (targetMode) => {
//     const targetPath = targetMode === 'admin' ? '/admin' : '/';
//     if (window.location.pathname !== targetPath) {
//       window.history.pushState({}, '', targetPath);
//     }
//     setViewMode(targetMode);
//     setPortalSession(readPortalSession());
//   };

//   const showToast = (msg, type = 'success') => {
//     setToast({ msg, type });
//     window.setTimeout(() => setToast(null), 3500);
//   };

//   const recordLog = (action, targetId, details, roleOverride) => {
//     const entry = createAuditLogEntry(roleOverride || activeRole, action, targetId, details);
//     setAuditLogs((prev) => [entry, ...prev]);
//   };

//   const handleSubmitListing = (formData, resolvedConfiguration) => {
//     const activeEmployee = readPortalSession() || portalSession || {};
//     const mergedFormData = {
//       ...formData,
//       createdByEmployeeId:
//         formData.createdByEmployeeId || activeEmployee.id || activeEmployee.employeeId || '',
//       createdByEmployeeName:
//         formData.createdByEmployeeName || activeEmployee.name || activeEmployee.employeeName || '',
//       createdByEmployeeEmail:
//         formData.createdByEmployeeEmail || activeEmployee.email || activeEmployee.employeeEmail || '',
//       assignedTlName:
//         formData.assignedTlName || activeEmployee.assignedTlName || activeEmployee.reportingTl || '',
//       assignedTlEmail: formData.assignedTlEmail || activeEmployee.assignedTlEmail || '',
//     };

//     const newRecord = buildCollectedPropertyRecord({
//       formData: mergedFormData,
//       existingCount: collectedListings.length,
//       resolvedConfiguration,
//       activeRole: 'Public Submission',
//     });

//     const enrichedRecord = {
//       ...newRecord,
//       createdByEmployeeId: mergedFormData.createdByEmployeeId,
//       createdByEmployeeName: mergedFormData.createdByEmployeeName,
//       createdByEmployeeEmail: mergedFormData.createdByEmployeeEmail,
//       assignedTlName: mergedFormData.assignedTlName,
//       assignedTlEmail: mergedFormData.assignedTlEmail,
//       visitingCustomerName: mergedFormData.visitingCustomerName || '',
//     };

//     setCollectedListings((prev) => [enrichedRecord, ...prev]);
//     recordLog(
//       'Submitted 5-Step Listing',
//       enrichedRecord.id,
//       `${enrichedRecord.resolvedConfiguration} • ${enrichedRecord.projectName} (${enrichedRecord.locality}, ${enrichedRecord.city})`,
//       'Public User'
//     );
//     showToast(`Property ${enrichedRecord.id} submitted for verification.`);
//     return enrichedRecord.id;
//   };

//   const handleUpdateListingStatus = (id, updates, actionLabel) => {
//     if (!adminSession) return;
//     setCollectedListings((prev) =>
//       prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
//     );
//     recordLog(actionLabel, id, JSON.stringify(updates));
//     showToast(`${id}: ${actionLabel}`);
//   };

//   const handleDeleteListing = (id) => {
//     if (!adminSession) return;
//     setCollectedListings((prev) => prev.filter((item) => item.id !== id));
//     recordLog('Deleted Listing', id, 'Removed record from Admin Panel');
//     showToast(`Deleted listing ${id}`);
//   };

//   const handleLoginSuccess = (session) => {
//     setAdminSession(session);
//     setActiveRole(session.role);
//     recordLog('Admin Sign In', session.email, `Authenticated as ${session.role}`, session.role);
//     showToast(`Welcome, ${session.name} (${session.role})`);
//   };

//   const handleLogoutAdmin = () => {
//     if (adminSession) {
//       recordLog('Admin Sign Out', adminSession.email, 'Signed out of Admin Panel', adminSession.role);
//     }
//     clearAdminSession();
//     setAdminSession(null);
//     showToast('Signed out of Admin Panel.');
//   };

//   const shouldShowHeader =
//     (viewMode === 'admin' && Boolean(adminSession)) ||
//     (viewMode === 'portal' && isPortalAuthenticated);

//   return (
//     <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2A]">
//       {shouldShowHeader && (
//         <Header
//           viewMode={viewMode}
//           adminSession={adminSession}
//           lastSaved={lastSaved}
//           onOpenPreview={() => setShowPreview(true)}
//           onNavigatePortal={() => navigateTo('portal')}
//           onLogoutAdmin={handleLogoutAdmin}
//         />
//       )}

//       {viewMode === 'portal' ? (
//         <PropertyListingPortal
//           showPreview={showPreview}
//           setShowPreview={setShowPreview}
//           onLastSavedChange={setLastSaved}
//           onSubmitListing={handleSubmitListing}
//           onAuthChange={() => setPortalSession(readPortalSession())}
//           achievedCount={portalAchievedCount}
//         />
//       ) : adminSession ? (
//         <AdminPanel
//           listings={collectedListings}
//           auditLogs={auditLogs}
//           activeRole={activeRole}
//           setActiveRole={setActiveRole}
//           adminSession={adminSession}
//           onUpdateListingStatus={handleUpdateListingStatus}
//           onDeleteListing={handleDeleteListing}
//           onGoToForm={() => navigateTo('portal')}
//           showToast={showToast}
//         />
//       ) : (
//         <AdminLogin
//           onLoginSuccess={handleLoginSuccess}
//           onBackToPortal={() => navigateTo('portal')}
//         />
//       )}

//       <Toast toast={toast} onDismiss={() => setToast(null)} />
//     </div>
//   );
// }




import React, { useState, useEffect, useMemo } from 'react';
import {
  STORAGE_KEY_LISTINGS,
  STORAGE_KEY_LOGS,
  STORAGE_KEY_PORTAL_SESSION,
} from './constants/storageKeys';
import { useLocalStorage } from './hooks/useLocalStorage';
import { buildCollectedPropertyRecord } from './services/propertyService';
import { createAuditLogEntry } from './services/auditLogService';
import { getStoredAdminSession, clearAdminSession } from './services/authService';
import {
  STORAGE_KEY_EMPLOYEE_TARGETS,
  DEFAULT_EMPLOYEE_TARGET,
  getAssignedTargetForEmployee,
  countAchievedListingsForEmployee,
  syncPortalSessionTarget,
} from './services/employeeTargetService';
import Header from './components/common/Header';
import Toast from './components/common/Toast';
import PropertyListingPortal from './components/portal/PropertyListingPortal';
import AdminPanel from './components/admin/AdminPanel';
import AdminLogin from './components/admin/AdminLogin';

const isAdminPath = () => window.location.pathname.replace(/\/+$/, '') === '/admin';
const PORTAL_AUTH_FALLBACK_KEY = 'zerobriks_portal_auth_v1';

const readPortalSession = () => {
  try {
    const raw =
      sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
      sessionStorage.getItem(PORTAL_AUTH_FALLBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function App() {
  const [viewMode, setViewMode] = useState(() => (isAdminPath() ? 'admin' : 'portal'));
  const [adminSession, setAdminSession] = useState(() => getStoredAdminSession());
  const [activeRole, setActiveRole] = useState(() => getStoredAdminSession()?.role || 'Executive');
  const [portalSession, setPortalSession] = useState(() => readPortalSession());
  const [targetsVersion, setTargetsVersion] = useState(0);

  const isPortalAuthenticated = Boolean(portalSession);

  const [collectedListings, setCollectedListings] = useLocalStorage(STORAGE_KEY_LISTINGS, []);
  const [auditLogs, setAuditLogs] = useLocalStorage(STORAGE_KEY_LOGS, []);
  const [showPreview, setShowPreview] = useState(false);
  const [lastSaved, setLastSaved] = useState('Just now');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const syncSession = () => setPortalSession(readPortalSession());
    const syncTargets = () => setTargetsVersion((v) => v + 1);
    const handlePopState = () => {
      setViewMode(isAdminPath() ? 'admin' : 'portal');
      syncSession();
    };
    const handleStorage = (e) => {
      if (!e.key || e.key === STORAGE_KEY_PORTAL_SESSION || e.key === PORTAL_AUTH_FALLBACK_KEY) {
        syncSession();
      }
      if (!e.key || e.key === STORAGE_KEY_EMPLOYEE_TARGETS) {
        syncTargets();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('zerobriks:targets-updated', syncTargets);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('zerobriks:targets-updated', syncTargets);
    };
  }, []);

  const portalAssignedTarget = useMemo(() => {
    void targetsVersion;
    if (!portalSession) return DEFAULT_EMPLOYEE_TARGET;
    const target = getAssignedTargetForEmployee(portalSession, DEFAULT_EMPLOYEE_TARGET);
    syncPortalSessionTarget(target);
    return target;
  }, [portalSession, targetsVersion]);

  const portalAchievedCount = useMemo(
    () => countAchievedListingsForEmployee(portalSession, collectedListings),
    [collectedListings, portalSession]
  );

  const navigateTo = (targetMode) => {
    const targetPath = targetMode === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setViewMode(targetMode);
    setPortalSession(readPortalSession());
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
    const activeEmployee = readPortalSession() || portalSession || {};
    const mergedFormData = {
      ...formData,
      createdByEmployeeId:
        formData.createdByEmployeeId || activeEmployee.id || activeEmployee.employeeId || '',
      createdByEmployeeName:
        formData.createdByEmployeeName || activeEmployee.name || activeEmployee.employeeName || '',
      createdByEmployeeEmail:
        formData.createdByEmployeeEmail || activeEmployee.email || activeEmployee.employeeEmail || '',
      assignedTlName:
        formData.assignedTlName || activeEmployee.assignedTlName || activeEmployee.reportingTl || '',
      assignedTlEmail: formData.assignedTlEmail || activeEmployee.assignedTlEmail || '',
    };

    const newRecord = buildCollectedPropertyRecord({
      formData: mergedFormData,
      existingCount: collectedListings.length,
      resolvedConfiguration,
      activeRole: 'Public Submission',
    });

    const enrichedRecord = {
      ...newRecord,
      createdByEmployeeId: mergedFormData.createdByEmployeeId,
      createdByEmployeeName: mergedFormData.createdByEmployeeName,
      createdByEmployeeEmail: mergedFormData.createdByEmployeeEmail,
      assignedTlName: mergedFormData.assignedTlName,
      assignedTlEmail: mergedFormData.assignedTlEmail,
      visitingCustomerName: mergedFormData.visitingCustomerName || '',
    };

    setCollectedListings((prev) => [enrichedRecord, ...prev]);
    recordLog(
      'Submitted 5-Step Listing',
      enrichedRecord.id,
      `${enrichedRecord.resolvedConfiguration} • ${enrichedRecord.projectName} (${enrichedRecord.locality}, ${enrichedRecord.city})`,
      'Public User'
    );
    showToast(`Property ${enrichedRecord.id} submitted for verification.`);
    return enrichedRecord.id;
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

  const shouldShowHeader =
    (viewMode === 'admin' && Boolean(adminSession)) ||
    (viewMode === 'portal' && isPortalAuthenticated);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2A]">
      {shouldShowHeader && (
        <Header
          viewMode={viewMode}
          adminSession={adminSession}
          lastSaved={lastSaved}
          onOpenPreview={() => setShowPreview(true)}
          onNavigatePortal={() => navigateTo('portal')}
          onLogoutAdmin={handleLogoutAdmin}
        />
      )}

      {viewMode === 'portal' ? (
        <PropertyListingPortal
          showPreview={showPreview}
          setShowPreview={setShowPreview}
          onLastSavedChange={setLastSaved}
          onSubmitListing={handleSubmitListing}
          onAuthChange={() => setPortalSession(readPortalSession())}
          achievedCount={portalAchievedCount}
          assignedTarget={portalAssignedTarget}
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