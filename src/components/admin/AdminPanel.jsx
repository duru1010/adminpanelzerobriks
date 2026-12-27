

// // import React, { useState, useMemo, useEffect } from 'react';
// // import {
// //   LayoutDashboard,
// //   ShieldCheck,
// //   History,
// //   FileSpreadsheet,
// //   CheckCircle2,
// //   FileCheck2,
// //   Building2,
// //   Users,
// //   UserPlus,
// //   Eye,
// //   EyeOff,
// //   X,
// //   Save,
// // } from 'lucide-react';
// // import { RBAC_MATRIX } from '../../constants/rbacMatrix';
// // import { exportListingsToCsv } from '../../utils/formatters';
// // import { usePropertyFilters } from '../../hooks/usePropertyFilters';
// // import {
// //   TEAM_LEADERS,
// //   getEmployees,
// //   createEmployee,
// //   updateEmployeeTL,
// //   toggleEmployeeStatus,
// // } from '../../services/authService';
// // import {
// //   STORAGE_KEY_EMPLOYEE_TARGETS,
// //   DEFAULT_EMPLOYEE_TARGET,
// //   getAssignedTargetForEmployee,
// //   setAssignedTargetForEmployee,
// //   countAchievedListingsForEmployee,
// // } from '../../services/employeeTargetService';
// // import CollectedListingsTable from './CollectedListingsTable';
// // import PropertyInspectorModal from './PropertyInspectorModal';
// // import RbacMatrixView from './RbacMatrixView';
// // import AuditLogsView from './AuditLogsView';
// // import ConfirmModal from '../common/ConfirmModal';

// // export default function AdminPanel({
// //   listings,
// //   auditLogs,
// //   activeRole,
// //   setActiveRole,
// //   adminSession,
// //   onUpdateListingStatus,
// //   onUpdateListingRecord,
// //   onDeleteListing,
// //   onGoToForm,
// //   showToast,
// // }) {
// //   const [adminTab, setAdminTab] = useState('directory');
// //   const [selectedRecordId, setSelectedRecordId] = useState(null);
// //   const [modalInitialEdit, setModalInitialEdit] = useState(false);
// //   const [confirmDeleteId, setConfirmDeleteId] = useState(null);

// //   // Employee creation & TL assignment state
// //   const [employees, setEmployees] = useState(() => getEmployees());
// //   const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
// //   const [empName, setEmpName] = useState('');
// //   const [empEmail, setEmpEmail] = useState('');
// //   const [empPassword, setEmpPassword] = useState('');
// //   const [showEmpPassword, setShowEmpPassword] = useState(false);
// //   const [empTlEmail, setEmpTlEmail] = useState(TEAM_LEADERS[0]?.email || '');
// //   const [empTarget, setEmpTarget] = useState(String(DEFAULT_EMPLOYEE_TARGET));
// //   const [empError, setEmpError] = useState('');

// //   // TL Target drafts & reactive sync
// //   const [targetDrafts, setTargetDrafts] = useState({});
// //   const [targetsVersion, setTargetsVersion] = useState(0);

// //   useEffect(() => {
// //     setEmployees(getEmployees());
// //   }, []);

// //   useEffect(() => {
// //     const syncTargets = () => setTargetsVersion((v) => v + 1);
// //     const onStorage = (e) => {
// //       if (!e.key || e.key === STORAGE_KEY_EMPLOYEE_TARGETS) syncTargets();
// //     };
// //     window.addEventListener('zerobriks:targets-updated', syncTargets);
// //     window.addEventListener('storage', onStorage);
// //     return () => {
// //       window.removeEventListener('zerobriks:targets-updated', syncTargets);
// //       window.removeEventListener('storage', onStorage);
// //     };
// //   }, []);

// //   const permissions = RBAC_MATRIX[activeRole] || RBAC_MATRIX.Executive;
// //   const isSuperAdminAccount = adminSession?.role === 'Super Admin';
// //   const canAssignTarget =
// //     isSuperAdminAccount ||
// //     activeRole === 'Super Admin' ||
// //     activeRole === 'Team Leader' ||
// //     adminSession?.role === 'Team Leader';

// //   const {
// //     searchQuery,
// //     setSearchQuery,
// //     statusFilter,
// //     setStatusFilter,
// //     listingTypeFilter,
// //     setListingTypeFilter,
// //     sortConfig,
// //     handleSort,
// //     filteredAndSortedListings,
// //   } = usePropertyFilters(listings);

// //   const selectedRecord = useMemo(
// //     () => listings.find((item) => item.id === selectedRecordId) || null,
// //     [listings, selectedRecordId]
// //   );

// //   const kpis = useMemo(() => {
// //     const total = listings.length;
// //     const live = listings.filter((i) => i.listingStatus === 'Live').length;
// //     const pending = listings.filter((i) => i.listingStatus === 'Pending').length;
// //     const verified = listings.filter((i) => i.verificationStatus === 'Verified').length;
// //     return { total, live, pending, verified };
// //   }, [listings]);

// //   const employeeRows = useMemo(() => {
// //     void targetsVersion;
// //     return employees.map((emp) => {
// //       const savedTarget = getAssignedTargetForEmployee(emp, DEFAULT_EMPLOYEE_TARGET);
// //       const achieved = countAchievedListingsForEmployee(emp, listings);
// //       const draftValue = targetDrafts[emp.id] ?? String(savedTarget);
// //       const numericTarget = Math.max(0, Number(draftValue) || 0);
// //       const remaining = Math.max(0, numericTarget - achieved);
// //       const attainment =
// //         numericTarget > 0 ? Math.min(100, Math.round((achieved / numericTarget) * 100)) : 0;

// //       return {
// //         emp,
// //         savedTarget,
// //         draftValue,
// //         achieved,
// //         remaining,
// //         attainment,
// //       };
// //     });
// //   }, [employees, listings, targetDrafts, targetsVersion]);

// //   const handleExportCsv = () => {
// //     if (permissions.exportData === 'No') {
// //       showToast('Export permission denied for Executive role.', 'error');
// //       return;
// //     }
// //     if (filteredAndSortedListings.length === 0) {
// //       showToast('No collected records available to export.', 'error');
// //       return;
// //     }
// //     exportListingsToCsv(filteredAndSortedListings);
// //     showToast(`Exported ${filteredAndSortedListings.length} records to CSV.`);
// //   };

// //   const handleOpenInspect = (id) => {
// //     setModalInitialEdit(false);
// //     setSelectedRecordId(id);
// //   };

// //   const handleOpenEdit = (id) => {
// //     if (permissions.editProperty !== 'Yes' && permissions.editProperty !== 'Limited') {
// //       showToast('Edit permission is restricted for the current role.', 'error');
// //       return;
// //     }
// //     setModalInitialEdit(true);
// //     setSelectedRecordId(id);
// //   };

// //   const handleSaveEditedRecord = (recordId, updates, actionLabel = 'Edited Property Details') => {
// //     if (typeof onUpdateListingRecord === 'function') {
// //       onUpdateListingRecord(recordId, updates, actionLabel);
// //     } else if (typeof onUpdateListingStatus === 'function') {
// //       onUpdateListingStatus(recordId, updates, actionLabel);
// //     }
// //     if (typeof showToast === 'function') {
// //       showToast(`Updated property ${recordId} successfully.`);
// //     }
// //   };

// //   const handleCreateEmployeeSubmit = (e) => {
// //     e.preventDefault();
// //     setEmpError('');

// //     const result = createEmployee({
// //       name: empName,
// //       email: empEmail,
// //       password: empPassword,
// //       assignedTlEmail: empTlEmail,
// //     });

// //     if (!result.success) {
// //       setEmpError(result.error);
// //       return;
// //     }

// //     const assignedTargetValue = setAssignedTargetForEmployee(
// //       result.employee,
// //       empTarget,
// //       adminSession
// //     );

// //     const updatedEmployees = getEmployees();
// //     setEmployees(updatedEmployees);
// //     setTargetDrafts((prev) => ({
// //       ...prev,
// //       [result.employee.id]: String(assignedTargetValue),
// //     }));
// //     setEmpName('');
// //     setEmpEmail('');
// //     setEmpPassword('');
// //     setEmpTlEmail(TEAM_LEADERS[0]?.email || '');
// //     setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
// //     setShowAddEmployeeModal(false);
// //     if (typeof showToast === 'function') {
// //       showToast(
// //         `Employee ${result.employee.email} created (Target: ${assignedTargetValue}) & assigned to ${result.employee.assignedTlName}.`
// //       );
// //     }
// //   };

// //   const handleAssignTlChange = (employeeId, newTlEmail) => {
// //     const updated = updateEmployeeTL(employeeId, newTlEmail);
// //     setEmployees(updated);
// //     if (typeof showToast === 'function') {
// //       showToast('Updated assigned TL for employee.');
// //     }
// //   };

// //   const handleSaveEmployeeTarget = (emp, draftValue) => {
// //     if (!canAssignTarget) {
// //       showToast?.('Only Team Leaders or Super Admins can assign targets.', 'error');
// //       return;
// //     }
// //     const saved = setAssignedTargetForEmployee(emp, draftValue, adminSession);
// //     setTargetDrafts((prev) => ({ ...prev, [emp.id]: String(saved) }));
// //     if (typeof showToast === 'function') {
// //       showToast(`Assigned target ${saved} to ${emp.name || emp.email}.`);
// //     }
// //   };

// //   const handleToggleEmployee = (employeeId) => {
// //     const updated = toggleEmployeeStatus(employeeId);
// //     setEmployees(updated);
// //     if (typeof showToast === 'function') {
// //       showToast('Updated employee login status.');
// //     }
// //   };

// //   return (
// //     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
// //       {/* Top Admin Header & Role Info */}
// //       <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
// //         <div>
// //           <span className="text-[11px] font-bold uppercase tracking-wider text-[#9B7B34]">
// //             ZEROBRIKS Property Management System
// //           </span>
// //           <h1 className="text-2xl font-extrabold text-[#731A15]">
// //             Admin Panel • Collected Form Data
// //           </h1>
// //         </div>

// //         <div className="flex flex-wrap items-center gap-2.5">
// //           <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-3 py-2 text-xs">
// //             <span className="font-semibold text-[#595957]">
// //               {isSuperAdminAccount ? 'View as Role:' : 'Signed-in Role:'}
// //             </span>
// //             {isSuperAdminAccount ? (
// //               <select
// //                 value={activeRole}
// //                 onChange={(e) => setActiveRole(e.target.value)}
// //                 className="bg-transparent font-extrabold text-[#731A15] outline-none"
// //               >
// //                 {Object.keys(RBAC_MATRIX).map((role) => (
// //                   <option key={role} value={role}>
// //                     {role}
// //                   </option>
// //                 ))}
// //               </select>
// //             ) : (
// //               <span className="font-extrabold text-[#731A15]">{activeRole}</span>
// //             )}
// //           </div>

// //           <button
// //             type="button"
// //             onClick={handleExportCsv}
// //             className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#731A15] shadow-sm hover:border-[#9B7B34]"
// //           >
// //             <FileSpreadsheet className="h-4 w-4 text-[#9B7B34]" />
// //             <span>Export CSV</span>
// //           </button>
// //         </div>
// //       </div>

// //       {/* KPI Cards */}
// //       <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
// //         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <span className="text-xs font-semibold text-[#595957]">Total Collected</span>
// //             <Building2 className="h-4 w-4 text-[#731A15]" />
// //           </div>
// //           <p className="mt-2 text-2xl font-extrabold text-[#731A15]">{kpis.total}</p>
// //         </div>

// //         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <span className="text-xs font-semibold text-[#595957]">Live Listings</span>
// //             <CheckCircle2 className="h-4 w-4 text-emerald-600" />
// //           </div>
// //           <p className="mt-2 text-2xl font-extrabold text-emerald-700">{kpis.live}</p>
// //         </div>

// //         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <span className="text-xs font-semibold text-[#595957]">Pending Review</span>
// //             <FileCheck2 className="h-4 w-4 text-[#9B7B34]" />
// //           </div>
// //           <p className="mt-2 text-2xl font-extrabold text-[#9B7B34]">{kpis.pending}</p>
// //         </div>

// //         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
// //           <div className="flex items-center justify-between">
// //             <span className="text-xs font-semibold text-[#595957]">Verified</span>
// //             <ShieldCheck className="h-4 w-4 text-[#9B7B34]" />
// //           </div>
// //           <p className="mt-2 text-2xl font-extrabold text-[#2B2B2A]">{kpis.verified}</p>
// //         </div>
// //       </div>

// //       {/* Admin Tabs */}
// //       <div className="mb-5 flex flex-wrap gap-2 border-b border-[#E8DFD1] pb-3">
// //         <button
// //           type="button"
// //           onClick={() => setAdminTab('directory')}
// //           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
// //             adminTab === 'directory'
// //               ? 'bg-[#731A15] text-white'
// //               : 'bg-white text-[#595957] hover:text-[#731A15]'
// //           }`}
// //         >
// //           <LayoutDashboard className="h-4 w-4" />
// //           <span>Collected Listings ({listings.length})</span>
// //         </button>

// //         <button
// //           type="button"
// //           onClick={() => setAdminTab('employees')}
// //           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
// //             adminTab === 'employees'
// //               ? 'bg-[#731A15] text-white'
// //               : 'bg-white text-[#595957] hover:text-[#731A15]'
// //           }`}
// //         >
// //           <Users className="h-4 w-4" />
// //           <span>Employees ({employees.length})</span>
// //         </button>

// //         <button
// //           type="button"
// //           onClick={() => setAdminTab('rbac')}
// //           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
// //             adminTab === 'rbac'
// //               ? 'bg-[#731A15] text-white'
// //               : 'bg-white text-[#595957] hover:text-[#731A15]'
// //           }`}
// //         >
// //           <ShieldCheck className="h-4 w-4" />
// //           <span>RBAC Permissions</span>
// //         </button>

// //         <button
// //           type="button"
// //           onClick={() => setAdminTab('logs')}
// //           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
// //             adminTab === 'logs'
// //               ? 'bg-[#731A15] text-white'
// //               : 'bg-white text-[#595957] hover:text-[#731A15]'
// //           }`}
// //         >
// //           <History className="h-4 w-4" />
// //           <span>Audit Logs ({auditLogs.length})</span>
// //         </button>
// //       </div>

// //       {/* Tab Content */}
// //       {adminTab === 'directory' && (
// //         <CollectedListingsTable
// //           listings={filteredAndSortedListings}
// //           totalCount={listings.length}
// //           searchQuery={searchQuery}
// //           setSearchQuery={setSearchQuery}
// //           statusFilter={statusFilter}
// //           setStatusFilter={setStatusFilter}
// //           listingTypeFilter={listingTypeFilter}
// //           setListingTypeFilter={setListingTypeFilter}
// //           sortConfig={sortConfig}
// //           onSort={handleSort}
// //           onInspect={handleOpenInspect}
// //           onEdit={handleOpenEdit}
// //           onRequestDelete={(id) => setConfirmDeleteId(id)}
// //           onGoToForm={onGoToForm}
// //           canEdit={permissions.editProperty === 'Yes' || permissions.editProperty === 'Limited'}
// //           canDelete={permissions.deleteProperty === 'Yes'}
// //         />
// //       )}

// //       {adminTab === 'employees' && (
// //         <div className="space-y-4">
// //           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
// //             <div>
// //               <h2 className="text-sm font-extrabold text-[#731A15]">
// //                 Employee 5-Step Form Credentials, TL Assignment & Targets
// //               </h2>
// //               <p className="text-xs text-[#595957]">
// //                 Assigned targets sync immediately to each employee&apos;s portal profile.
// //               </p>
// //             </div>
// //             <button
// //               type="button"
// //               onClick={() => {
// //                 setEmpError('');
// //                 setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
// //                 setShowAddEmployeeModal(true);
// //               }}
// //               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
// //             >
// //               <UserPlus className="h-4 w-4" />
// //               <span>Add Employee</span>
// //             </button>
// //           </div>

// //           <div className="overflow-x-auto rounded-2xl border border-[#E8DFD1] bg-white shadow-sm">
// //             <table className="w-full min-w-[1040px] text-left text-xs">
// //               <thead className="border-b border-[#E8DFD1] bg-[#FAF7F2] font-bold uppercase tracking-wider text-[#595957]">
// //                 <tr>
// //                   <th className="px-4 py-3">ID</th>
// //                   <th className="px-4 py-3">Name</th>
// //                   <th className="px-4 py-3">Email ID</th>
// //                   <th className="px-4 py-3">Password</th>
// //                   <th className="px-4 py-3">Assigned TL</th>
// //                   <th className="px-4 py-3">TL Target</th>
// //                   <th className="px-4 py-3">Achieved</th>
// //                   <th className="px-4 py-3">Remaining</th>
// //                   <th className="px-4 py-3">Attainment</th>
// //                   <th className="px-4 py-3">Status</th>
// //                   <th className="px-4 py-3 text-right">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody className="divide-y divide-[#F1EBE2]">
// //                 {employeeRows.length === 0 ? (
// //                   <tr>
// //                     <td colSpan={11} className="px-4 py-8 text-center text-[#595957]">
// //                       No employees added yet. Click <strong>Add Employee</strong> to create login credentials.
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   employeeRows.map(
// //                     ({ emp, savedTarget, draftValue, achieved, remaining, attainment }) => (
// //                       <tr key={emp.id} className="hover:bg-[#FAF7F2]/60">
// //                         <td className="px-4 py-3 font-bold text-[#731A15]">{emp.id}</td>
// //                         <td className="px-4 py-3 font-semibold text-[#2B2B2A]">{emp.name}</td>
// //                         <td className="px-4 py-3 text-[#2B2B2A]">{emp.email}</td>
// //                         <td className="px-4 py-3 font-mono text-[#595957]">{emp.password}</td>
// //                         <td className="px-4 py-3">
// //                           <select
// //                             value={emp.assignedTlEmail}
// //                             onChange={(e) => handleAssignTlChange(emp.id, e.target.value)}
// //                             className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //                           >
// //                             {TEAM_LEADERS.map((tl) => (
// //                               <option key={tl.id} value={tl.email}>
// //                                 {tl.name}
// //                               </option>
// //                             ))}
// //                           </select>
// //                         </td>
// //                         <td className="px-4 py-3">
// //                           <div className="flex items-center gap-1.5">
// //                             <input
// //                               type="number"
// //                               min={0}
// //                               disabled={!canAssignTarget}
// //                               value={draftValue}
// //                               onChange={(e) =>
// //                                 setTargetDrafts((prev) => ({
// //                                   ...prev,
// //                                   [emp.id]: e.target.value,
// //                                 }))
// //                               }
// //                               className="w-16 rounded-lg border border-[#D9CFC1] bg-white px-2 py-1 text-xs font-bold text-[#1E1E1D] outline-none focus:border-[#731A15] disabled:bg-[#FAF7F2]"
// //                             />
// //                             <button
// //                               type="button"
// //                               disabled={!canAssignTarget || Number(draftValue) === savedTarget}
// //                               onClick={() => handleSaveEmployeeTarget(emp, draftValue)}
// //                               title="Save TL Target"
// //                               className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2 py-1 text-[11px] font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
// //                             >
// //                               <Save className="h-3 w-3 text-[#9B7B34]" />
// //                               <span>Save</span>
// //                             </button>
// //                           </div>
// //                         </td>
// //                         <td className="px-4 py-3 font-extrabold text-emerald-700">{achieved}</td>
// //                         <td className="px-4 py-3 font-extrabold text-[#731A15]">{remaining}</td>
// //                         <td className="px-4 py-3 font-bold text-[#2B2B2A]">{attainment}%</td>
// //                         <td className="px-4 py-3">
// //                           <span
// //                             className={`inline-flex rounded-full px-2.5 py-0.5 font-bold ${
// //                               emp.isActive
// //                                 ? 'bg-emerald-50 text-emerald-700'
// //                                 : 'bg-amber-50 text-[#9B7B34]'
// //                             }`}
// //                           >
// //                             {emp.isActive ? 'Active' : 'Disabled'}
// //                           </span>
// //                         </td>
// //                         <td className="px-4 py-3 text-right">
// //                           <button
// //                             type="button"
// //                             onClick={() => handleToggleEmployee(emp.id)}
// //                             className="rounded-lg border border-[#E8DFD1] px-3 py-1 font-bold text-[#731A15] hover:bg-[#FAF7F2]"
// //                           >
// //                             {emp.isActive ? 'Disable' : 'Enable'}
// //                           </button>
// //                         </td>
// //                       </tr>
// //                     )
// //                   )
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       )}

// //       {adminTab === 'rbac' && (
// //         <RbacMatrixView
// //           activeRole={activeRole}
// //           onSelectRole={(role) => {
// //             if (isSuperAdminAccount) setActiveRole(role);
// //           }}
// //         />
// //       )}

// //       {adminTab === 'logs' && <AuditLogsView auditLogs={auditLogs} />}

// //       {/* Add Employee Modal */}
// //       {showAddEmployeeModal && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
// //           <form
// //             onSubmit={handleCreateEmployeeSubmit}
// //             className="w-full max-w-md space-y-3.5 rounded-2xl border border-[#E8DFD1] bg-white p-6 shadow-xl"
// //           >
// //             <div className="flex items-center justify-between">
// //               <h3 className="text-base font-extrabold text-[#731A15]">
// //                 Add Employee (5-Step Form Access)
// //               </h3>
// //               <button
// //                 type="button"
// //                 onClick={() => setShowAddEmployeeModal(false)}
// //                 className="rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
// //               >
// //                 <X className="h-4 w-4" />
// //               </button>
// //             </div>

// //             <div>
// //               <label className="mb-1 block text-xs font-bold text-[#595957]">
// //                 Employee Name
// //               </label>
// //               <input
// //                 type="text"
// //                 required
// //                 value={empName}
// //                 onChange={(e) => setEmpName(e.target.value)}
// //                 placeholder="Enter employee full name"
// //                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
// //               />
// //             </div>

// //             <div>
// //               <label className="mb-1 block text-xs font-bold text-[#595957]">
// //                 Email ID
// //               </label>
// //               <input
// //                 type="email"
// //                 required
// //                 value={empEmail}
// //                 onChange={(e) => setEmpEmail(e.target.value)}
// //                 placeholder="employee@zerobriks.com"
// //                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
// //               />
// //             </div>

// //             <div>
// //               <label className="mb-1 block text-xs font-bold text-[#595957]">
// //                 Password
// //               </label>
// //               <div className="flex items-center gap-2">
// //                 <input
// //                   type={showEmpPassword ? 'text' : 'password'}
// //                   required
// //                   minLength={6}
// //                   value={empPassword}
// //                   onChange={(e) => setEmpPassword(e.target.value)}
// //                   placeholder="Min 6 characters"
// //                   className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowEmpPassword((v) => !v)}
// //                   className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
// //                 >
// //                   {showEmpPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
// //                 </button>
// //               </div>
// //             </div>

// //             <div>
// //               <label className="mb-1 block text-xs font-bold text-[#595957]">
// //                 Assign TL
// //               </label>
// //               <select
// //                 value={empTlEmail}
// //                 onChange={(e) => setEmpTlEmail(e.target.value)}
// //                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //               >
// //                 {TEAM_LEADERS.map((tl) => (
// //                   <option key={tl.id} value={tl.email}>
// //                     {tl.name} ({tl.email})
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             <div>
// //               <label className="mb-1 block text-xs font-bold text-[#595957]">
// //                 Assigned Target (Listings)
// //               </label>
// //               <input
// //                 type="number"
// //                 min={0}
// //                 required
// //                 value={empTarget}
// //                 onChange={(e) => setEmpTarget(e.target.value)}
// //                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //               />
// //             </div>

// //             {empError && (
// //               <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
// //                 {empError}
// //               </p>
// //             )}

// //             <div className="flex justify-end gap-2 pt-2">
// //               <button
// //                 type="button"
// //                 onClick={() => setShowAddEmployeeModal(false)}
// //                 className="rounded-xl border border-[#E8DFD1] px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 type="submit"
// //                 className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
// //               >
// //                 Create & Assign TL
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       )}

// //       {/* Inspector & Edit Modal */}
// //       <PropertyInspectorModal
// //         record={selectedRecord}
// //         permissions={permissions}
// //         initialEditMode={modalInitialEdit}
// //         onClose={() => {
// //           setSelectedRecordId(null);
// //           setModalInitialEdit(false);
// //         }}
// //         onUpdateStatus={onUpdateListingStatus}
// //         onSaveEdit={handleSaveEditedRecord}
// //       />

// //       {/* Delete Confirmation Modal */}
// //       <ConfirmModal
// //         isOpen={Boolean(confirmDeleteId)}
// //         title="Delete Collected Listing"
// //         message={`Are you sure you want to permanently remove property ${confirmDeleteId}? This action cannot be undone.`}
// //         confirmLabel="Delete Property"
// //         onCancel={() => setConfirmDeleteId(null)}
// //         onConfirm={() => {
// //           onDeleteListing(confirmDeleteId);
// //           if (selectedRecordId === confirmDeleteId) {
// //             setSelectedRecordId(null);
// //             setModalInitialEdit(false);
// //           }
// //           setConfirmDeleteId(null);
// //         }}
// //       />
// //     </main>
// //   );
// // }



// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   LayoutDashboard,
//   ShieldCheck,
//   History,
//   FileSpreadsheet,
//   CheckCircle2,
//   FileCheck2,
//   Building2,
//   Users,
//   UserPlus,
//   Eye,
//   EyeOff,
//   X,
//   Save,
// } from 'lucide-react';
// import { RBAC_MATRIX } from '../../constants/rbacMatrix';
// import { exportListingsToCsv } from '../../utils/formatters';
// import { usePropertyFilters } from '../../hooks/usePropertyFilters';
// import {
//   TEAM_LEADERS,
//   getEmployees,
//   createEmployee,
//   updateEmployeeTL,
//   toggleEmployeeStatus,
// } from '../../services/authService';
// import {
//   STORAGE_KEY_EMPLOYEE_TARGETS,
//   DEFAULT_EMPLOYEE_TARGET,
//   getAssignedTargetForEmployee,
//   setAssignedTargetForEmployee,
//   countAchievedListingsForEmployee,
// } from '../../services/employeeTargetService';
// import {
//   loadReassignedTasks,
//   upsertReassignedTask,
// } from '../../utils/taskReassignment';
// import CollectedListingsTable from './CollectedListingsTable';
// import PropertyInspectorModal from './PropertyInspectorModal';
// import RbacMatrixView from './RbacMatrixView';
// import AuditLogsView from './AuditLogsView';
// import ConfirmModal from '../common/ConfirmModal';

// export default function AdminPanel({
//   listings,
//   auditLogs,
//   activeRole,
//   setActiveRole,
//   adminSession,
//   onUpdateListingStatus,
//   onUpdateListingRecord,
//   onDeleteListing,
//   onGoToForm,
//   showToast,
// }) {
//   const [adminTab, setAdminTab] = useState('directory');
//   const [selectedRecordId, setSelectedRecordId] = useState(null);
//   const [modalInitialEdit, setModalInitialEdit] = useState(false);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);

//   // Employee creation & TL assignment state
//   const [employees, setEmployees] = useState(() => getEmployees());
//   const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
//   const [empName, setEmpName] = useState('');
//   const [empEmail, setEmpEmail] = useState('');
//   const [empPassword, setEmpPassword] = useState('');
//   const [showEmpPassword, setShowEmpPassword] = useState(false);
//   const [empTlEmail, setEmpTlEmail] = useState(TEAM_LEADERS[0]?.email || '');
//   const [empTarget, setEmpTarget] = useState(String(DEFAULT_EMPLOYEE_TARGET));
//   const [empError, setEmpError] = useState('');

//   // TL Target drafts & reactive sync
//   const [targetDrafts, setTargetDrafts] = useState({});
//   const [targetsVersion, setTargetsVersion] = useState(0);

//   // Reassigned tasks sync & employee drawer
//   const [reassignedTasks, setReassignedTasks] = useState(() =>
//     loadReassignedTasks()
//   );
//   const [inspectedEmployeeTasks, setInspectedEmployeeTasks] = useState(null);

//   useEffect(() => {
//     setEmployees(getEmployees());
//   }, []);

//   useEffect(() => {
//     const syncTargets = () => setTargetsVersion((v) => v + 1);
//     const onStorage = (e) => {
//       if (!e.key || e.key === STORAGE_KEY_EMPLOYEE_TARGETS) syncTargets();
//     };
//     window.addEventListener('zerobriks:targets-updated', syncTargets);
//     window.addEventListener('storage', onStorage);
//     return () => {
//       window.removeEventListener('zerobriks:targets-updated', syncTargets);
//       window.removeEventListener('storage', onStorage);
//     };
//   }, []);

//   useEffect(() => {
//     const syncTasks = () => setReassignedTasks(loadReassignedTasks());
//     window.addEventListener('zerobriks:reassignments-updated', syncTasks);
//     window.addEventListener('storage', syncTasks);
//     return () => {
//       window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
//       window.removeEventListener('storage', syncTasks);
//     };
//   }, []);

//   const permissions = RBAC_MATRIX[activeRole] || RBAC_MATRIX.Executive;
//   const isSuperAdminAccount = adminSession?.role === 'Super Admin';
//   const canAssignTarget =
//     isSuperAdminAccount ||
//     activeRole === 'Super Admin' ||
//     activeRole === 'Team Leader' ||
//     adminSession?.role === 'Team Leader';

//   const {
//     searchQuery,
//     setSearchQuery,
//     statusFilter,
//     setStatusFilter,
//     listingTypeFilter,
//     setListingTypeFilter,
//     sortConfig,
//     handleSort,
//     filteredAndSortedListings,
//   } = usePropertyFilters(listings);

//   const selectedRecord = useMemo(
//     () => listings.find((item) => item.id === selectedRecordId) || null,
//     [listings, selectedRecordId]
//   );

//   const kpis = useMemo(() => {
//     const total = listings.length;
//     const live = listings.filter((i) => i.listingStatus === 'Live').length;
//     const pending = listings.filter((i) => i.listingStatus === 'Pending').length;
//     const verified = listings.filter(
//       (i) => i.verificationStatus === 'Verified'
//     ).length;
//     return { total, live, pending, verified };
//   }, [listings]);

//   const employeeRows = useMemo(() => {
//     void targetsVersion;
//     return employees.map((emp) => {
//       const savedTarget = getAssignedTargetForEmployee(
//         emp,
//         DEFAULT_EMPLOYEE_TARGET
//       );
//       const achieved = countAchievedListingsForEmployee(emp, listings);
//       const draftValue = targetDrafts[emp.id] ?? String(savedTarget);
//       const numericTarget = Math.max(0, Number(draftValue) || 0);
//       const remaining = Math.max(0, numericTarget - achieved);
//       const attainment =
//         numericTarget > 0
//           ? Math.min(100, Math.round((achieved / numericTarget) * 100))
//           : 0;
//       const empReassigned = reassignedTasks.filter(
//         (t) =>
//           t.employeeId === emp.id ||
//           (t.employeeEmail &&
//             emp.email &&
//             t.employeeEmail === emp.email.toLowerCase())
//       );

//       return {
//         emp,
//         savedTarget,
//         draftValue,
//         achieved,
//         remaining,
//         attainment,
//         empReassigned,
//       };
//     });
//   }, [employees, listings, targetDrafts, targetsVersion, reassignedTasks]);

//   const handleExportCsv = () => {
//     if (permissions.exportData === 'No') {
//       showToast('Export permission denied for Executive role.', 'error');
//       return;
//     }
//     if (filteredAndSortedListings.length === 0) {
//       showToast('No collected records available to export.', 'error');
//       return;
//     }
//     exportListingsToCsv(filteredAndSortedListings);
//     showToast(`Exported ${filteredAndSortedListings.length} records to CSV.`);
//   };

//   const handleOpenInspect = (id) => {
//     setModalInitialEdit(false);
//     setSelectedRecordId(id);
//   };

//   const handleOpenEdit = (id) => {
//     if (
//       permissions.editProperty !== 'Yes' &&
//       permissions.editProperty !== 'Limited'
//     ) {
//       showToast('Edit permission is restricted for the current role.', 'error');
//       return;
//     }
//     setModalInitialEdit(true);
//     setSelectedRecordId(id);
//   };

//   const handleSaveEditedRecord = (
//     recordId,
//     updates,
//     actionLabel = 'Edited Property Details'
//   ) => {
//     if (typeof onUpdateListingRecord === 'function') {
//       onUpdateListingRecord(recordId, updates, actionLabel);
//     } else if (typeof onUpdateListingStatus === 'function') {
//       onUpdateListingStatus(recordId, updates, actionLabel);
//     }
//     if (typeof showToast === 'function') {
//       showToast(`Updated property ${recordId} successfully.`);
//     }
//   };

//   const handleReassignListing = (record, employee, note = '') => {
//     const assignedBy =
//       adminSession?.name || adminSession?.email || activeRole || 'Admin';

//     const taskEntry = upsertReassignedTask({
//       listing: record,
//       employee,
//       assignedBy,
//       note,
//     });

//     const updates = {
//       assignedEmployeeId: employee.id,
//       assignedEmployeeName: employee.name,
//       assignedEmployeeEmail: employee.email,
//       reassignedToEmployeeId: employee.id,
//       reassignedToEmployeeName: employee.name,
//       reassignedToEmployeeEmail: employee.email,
//       reassignedBy: assignedBy,
//       reassignedAt: taskEntry.reassignedAt,
//       reassignNote: note,
//       reassignment: taskEntry,
//     };

//     if (typeof onUpdateListingRecord === 'function') {
//       onUpdateListingRecord(
//         record.id,
//         updates,
//         `Reassigned to ${employee.name} (${employee.id})`
//       );
//     } else if (typeof onUpdateListingStatus === 'function') {
//       onUpdateListingStatus(
//         record.id,
//         updates,
//         `Reassigned to ${employee.name} (${employee.id})`
//       );
//     }

//     setReassignedTasks(loadReassignedTasks());
//     showToast?.(`Reassigned ${record.id} to ${employee.name}.`);
//   };

//   const handleCreateEmployeeSubmit = (e) => {
//     e.preventDefault();
//     setEmpError('');

//     const result = createEmployee({
//       name: empName,
//       email: empEmail,
//       password: empPassword,
//       assignedTlEmail: empTlEmail,
//     });

//     if (!result.success) {
//       setEmpError(result.error);
//       return;
//     }

//     const assignedTargetValue = setAssignedTargetForEmployee(
//       result.employee,
//       empTarget,
//       adminSession
//     );

//     const updatedEmployees = getEmployees();
//     setEmployees(updatedEmployees);
//     setTargetDrafts((prev) => ({
//       ...prev,
//       [result.employee.id]: String(assignedTargetValue),
//     }));
//     setEmpName('');
//     setEmpEmail('');
//     setEmpPassword('');
//     setEmpTlEmail(TEAM_LEADERS[0]?.email || '');
//     setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
//     setShowAddEmployeeModal(false);
//     if (typeof showToast === 'function') {
//       showToast(
//         `Employee ${result.employee.email} created (Target: ${assignedTargetValue}) & assigned to ${result.employee.assignedTlName}.`
//       );
//     }
//   };

//   const handleAssignTlChange = (employeeId, newTlEmail) => {
//     const updated = updateEmployeeTL(employeeId, newTlEmail);
//     setEmployees(updated);
//     if (typeof showToast === 'function') {
//       showToast('Updated assigned TL for employee.');
//     }
//   };

//   const handleSaveEmployeeTarget = (emp, draftValue) => {
//     if (!canAssignTarget) {
//       showToast?.(
//         'Only Team Leaders or Super Admins can assign targets.',
//         'error'
//       );
//       return;
//     }
//     const saved = setAssignedTargetForEmployee(emp, draftValue, adminSession);
//     setTargetDrafts((prev) => ({ ...prev, [emp.id]: String(saved) }));
//     if (typeof showToast === 'function') {
//       showToast(`Assigned target ${saved} to ${emp.name || emp.email}.`);
//     }
//   };

//   const handleToggleEmployee = (employeeId) => {
//     const updated = toggleEmployeeStatus(employeeId);
//     setEmployees(updated);
//     if (typeof showToast === 'function') {
//       showToast('Updated employee login status.');
//     }
//   };

//   return (
//     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//       {/* Top Admin Header & Role Info */}
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <span className="text-[11px] font-bold uppercase tracking-wider text-[#9B7B34]">
//             ZEROBRIKS Property Management System
//           </span>
//           <h1 className="text-2xl font-extrabold text-[#731A15]">
//             Admin Panel • Collected Form Data
//           </h1>
//         </div>

//         <div className="flex flex-wrap items-center gap-2.5">
//           <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-3 py-2 text-xs">
//             <span className="font-semibold text-[#595957]">
//               {isSuperAdminAccount ? 'View as Role:' : 'Signed-in Role:'}
//             </span>
//             {isSuperAdminAccount ? (
//               <select
//                 value={activeRole}
//                 onChange={(e) => setActiveRole(e.target.value)}
//                 className="bg-transparent font-extrabold text-[#731A15] outline-none"
//               >
//                 {Object.keys(RBAC_MATRIX).map((role) => (
//                   <option key={role} value={role}>
//                     {role}
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <span className="font-extrabold text-[#731A15]">{activeRole}</span>
//             )}
//           </div>

//           <button
//             type="button"
//             onClick={handleExportCsv}
//             className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#731A15] shadow-sm hover:border-[#9B7B34]"
//           >
//             <FileSpreadsheet className="h-4 w-4 text-[#9B7B34]" />
//             <span>Export CSV</span>
//           </button>
//         </div>
//       </div>

//       {/* KPI Cards */}
//       <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">
//               Total Collected
//             </span>
//             <Building2 className="h-4 w-4 text-[#731A15]" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-[#731A15]">
//             {kpis.total}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">
//               Live Listings
//             </span>
//             <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-emerald-700">
//             {kpis.live}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">
//               Pending Review
//             </span>
//             <FileCheck2 className="h-4 w-4 text-[#9B7B34]" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-[#9B7B34]">
//             {kpis.pending}
//           </p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">
//               Verified
//             </span>
//             <ShieldCheck className="h-4 w-4 text-[#9B7B34]" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-[#2B2B2A]">
//             {kpis.verified}
//           </p>
//         </div>
//       </div>

//       {/* Admin Tabs */}
//       <div className="mb-5 flex flex-wrap gap-2 border-b border-[#E8DFD1] pb-3">
//         <button
//           type="button"
//           onClick={() => setAdminTab('directory')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'directory'
//               ? 'bg-[#731A15] text-white'
//               : 'bg-white text-[#595957] hover:text-[#731A15]'
//           }`}
//         >
//           <LayoutDashboard className="h-4 w-4" />
//           <span>Collected Listings ({listings.length})</span>
//         </button>

//         <button
//           type="button"
//           onClick={() => setAdminTab('employees')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'employees'
//               ? 'bg-[#731A15] text-white'
//               : 'bg-white text-[#595957] hover:text-[#731A15]'
//           }`}
//         >
//           <Users className="h-4 w-4" />
//           <span>Employees ({employees.length})</span>
//         </button>

//         <button
//           type="button"
//           onClick={() => setAdminTab('rbac')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'rbac'
//               ? 'bg-[#731A15] text-white'
//               : 'bg-white text-[#595957] hover:text-[#731A15]'
//           }`}
//         >
//           <ShieldCheck className="h-4 w-4" />
//           <span>RBAC Permissions</span>
//         </button>

//         <button
//           type="button"
//           onClick={() => setAdminTab('logs')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'logs'
//               ? 'bg-[#731A15] text-white'
//               : 'bg-white text-[#595957] hover:text-[#731A15]'
//           }`}
//         >
//           <History className="h-4 w-4" />
//           <span>Audit Logs ({auditLogs.length})</span>
//         </button>
//       </div>

//       {/* Tab Content */}
//       {adminTab === 'directory' && (
//         <CollectedListingsTable
//           listings={filteredAndSortedListings}
//           totalCount={listings.length}
//           searchQuery={searchQuery}
//           setSearchQuery={setSearchQuery}
//           statusFilter={statusFilter}
//           setStatusFilter={setStatusFilter}
//           listingTypeFilter={listingTypeFilter}
//           setListingTypeFilter={setListingTypeFilter}
//           sortConfig={sortConfig}
//           onSort={handleSort}
//           onInspect={handleOpenInspect}
//           onEdit={handleOpenEdit}
//           onRequestDelete={(id) => setConfirmDeleteId(id)}
//           onGoToForm={onGoToForm}
//           canEdit={
//             permissions.editProperty === 'Yes' ||
//             permissions.editProperty === 'Limited'
//           }
//           canDelete={permissions.deleteProperty === 'Yes'}
//         />
//       )}

//       {adminTab === 'employees' && (
//         <div className="space-y-4">
//           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//             <div>
//               <h2 className="text-sm font-extrabold text-[#731A15]">
//                 Employee 5-Step Form Credentials, TL Assignment & Targets
//               </h2>
//               <p className="text-xs text-[#595957]">
//                 Assigned targets and reassigned tasks sync immediately to each
//                 employee&apos;s portal profile.
//               </p>
//             </div>
//             <button
//               type="button"
//               onClick={() => {
//                 setEmpError('');
//                 setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
//                 setShowAddEmployeeModal(true);
//               }}
//               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//             >
//               <UserPlus className="h-4 w-4" />
//               <span>Add Employee</span>
//             </button>
//           </div>

//           <div className="overflow-x-auto rounded-2xl border border-[#E8DFD1] bg-white shadow-sm">
//             <table className="w-full min-w-[1140px] text-left text-xs">
//               <thead className="border-b border-[#E8DFD1] bg-[#FAF7F2] font-bold uppercase tracking-wider text-[#595957]">
//                 <tr>
//                   <th className="px-4 py-3">ID</th>
//                   <th className="px-4 py-3">Name</th>
//                   <th className="px-4 py-3">Email ID</th>
//                   <th className="px-4 py-3">Password</th>
//                   <th className="px-4 py-3">Assigned TL</th>
//                   <th className="px-4 py-3">TL Target</th>
//                   <th className="px-4 py-3">Achieved</th>
//                   <th className="px-4 py-3">Remaining</th>
//                   <th className="px-4 py-3">Attainment</th>
//                   <th className="px-4 py-3">Reassigned Tasks</th>
//                   <th className="px-4 py-3">Status</th>
//                   <th className="px-4 py-3 text-right">Action</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[#F1EBE2]">
//                 {employeeRows.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={12}
//                       className="px-4 py-8 text-center text-[#595957]"
//                     >
//                       No employees added yet. Click <strong>Add Employee</strong>{' '}
//                       to create login credentials.
//                     </td>
//                   </tr>
//                 ) : (
//                   employeeRows.map(
//                     ({
//                       emp,
//                       savedTarget,
//                       draftValue,
//                       achieved,
//                       remaining,
//                       attainment,
//                       empReassigned,
//                     }) => (
//                       <tr key={emp.id} className="hover:bg-[#FAF7F2]/60">
//                         <td className="px-4 py-3 font-bold text-[#731A15]">
//                           {emp.id}
//                         </td>
//                         <td className="px-4 py-3 font-semibold text-[#2B2B2A]">
//                           {emp.name}
//                         </td>
//                         <td className="px-4 py-3 text-[#2B2B2A]">
//                           {emp.email}
//                         </td>
//                         <td className="px-4 py-3 font-mono text-[#595957]">
//                           {emp.password}
//                         </td>
//                         <td className="px-4 py-3">
//                           <select
//                             value={emp.assignedTlEmail}
//                             onChange={(e) =>
//                               handleAssignTlChange(emp.id, e.target.value)
//                             }
//                             className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                           >
//                             {TEAM_LEADERS.map((tl) => (
//                               <option key={tl.id} value={tl.email}>
//                                 {tl.name}
//                               </option>
//                             ))}
//                           </select>
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center gap-1.5">
//                             <input
//                               type="number"
//                               min={0}
//                               disabled={!canAssignTarget}
//                               value={draftValue}
//                               onChange={(e) =>
//                                 setTargetDrafts((prev) => ({
//                                   ...prev,
//                                   [emp.id]: e.target.value,
//                                 }))
//                               }
//                               className="w-16 rounded-lg border border-[#D9CFC1] bg-white px-2 py-1 text-xs font-bold text-[#1E1E1D] outline-none focus:border-[#731A15] disabled:bg-[#FAF7F2]"
//                             />
//                             <button
//                               type="button"
//                               disabled={
//                                 !canAssignTarget ||
//                                 Number(draftValue) === savedTarget
//                               }
//                               onClick={() =>
//                                 handleSaveEmployeeTarget(emp, draftValue)
//                               }
//                               title="Save TL Target"
//                               className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2 py-1 text-[11px] font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
//                             >
//                               <Save className="h-3 w-3 text-[#9B7B34]" />
//                               <span>Save</span>
//                             </button>
//                           </div>
//                         </td>
//                         <td className="px-4 py-3 font-extrabold text-emerald-700">
//                           {achieved}
//                         </td>
//                         <td className="px-4 py-3 font-extrabold text-[#731A15]">
//                           {remaining}
//                         </td>
//                         <td className="px-4 py-3 font-bold text-[#2B2B2A]">
//                           {attainment}%
//                         </td>
//                         <td className="px-4 py-3">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               setInspectedEmployeeTasks({
//                                 emp,
//                                 tasks: empReassigned,
//                               })
//                             }
//                             className="rounded-full border border-[#9B7B34] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#731A15] hover:bg-[#9B7B34]/15"
//                           >
//                             {empReassigned.length} Tasks
//                           </button>
//                         </td>
//                         <td className="px-4 py-3">
//                           <span
//                             className={`inline-flex rounded-full px-2.5 py-0.5 font-bold ${
//                               emp.isActive
//                                 ? 'bg-emerald-50 text-emerald-700'
//                                 : 'bg-amber-50 text-[#9B7B34]'
//                             }`}
//                           >
//                             {emp.isActive ? 'Active' : 'Disabled'}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3 text-right">
//                           <button
//                             type="button"
//                             onClick={() => handleToggleEmployee(emp.id)}
//                             className="rounded-lg border border-[#E8DFD1] px-3 py-1 font-bold text-[#731A15] hover:bg-[#FAF7F2]"
//                           >
//                             {emp.isActive ? 'Disable' : 'Enable'}
//                           </button>
//                         </td>
//                       </tr>
//                     )
//                   )
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {adminTab === 'rbac' && (
//         <RbacMatrixView
//           activeRole={activeRole}
//           onSelectRole={(role) => {
//             if (isSuperAdminAccount) setActiveRole(role);
//           }}
//         />
//       )}

//       {adminTab === 'logs' && <AuditLogsView auditLogs={auditLogs} />}

//       {/* Add Employee Modal */}
//       {showAddEmployeeModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
//           <form
//             onSubmit={handleCreateEmployeeSubmit}
//             className="w-full max-w-md space-y-3.5 rounded-2xl border border-[#E8DFD1] bg-white p-6 shadow-xl"
//           >
//             <div className="flex items-center justify-between">
//               <h3 className="text-base font-extrabold text-[#731A15]">
//                 Add Employee (5-Step Form Access)
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowAddEmployeeModal(false)}
//                 className="rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#595957]">
//                 Employee Name
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={empName}
//                 onChange={(e) => setEmpName(e.target.value)}
//                 placeholder="Enter employee full name"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
//               />
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#595957]">
//                 Email ID
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={empEmail}
//                 onChange={(e) => setEmpEmail(e.target.value)}
//                 placeholder="employee@zerobriks.com"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
//               />
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#595957]">
//                 Password
//               </label>
//               <div className="flex items-center gap-2">
//                 <input
//                   type={showEmpPassword ? 'text' : 'password'}
//                   required
//                   minLength={6}
//                   value={empPassword}
//                   onChange={(e) => setEmpPassword(e.target.value)}
//                   placeholder="Min 6 characters"
//                   className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowEmpPassword((v) => !v)}
//                   className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
//                 >
//                   {showEmpPassword ? (
//                     <EyeOff className="h-4 w-4" />
//                   ) : (
//                     <Eye className="h-4 w-4" />
//                   )}
//                 </button>
//               </div>
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#595957]">
//                 Assign TL
//               </label>
//               <select
//                 value={empTlEmail}
//                 onChange={(e) => setEmpTlEmail(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//               >
//                 {TEAM_LEADERS.map((tl) => (
//                   <option key={tl.id} value={tl.email}>
//                     {tl.name} ({tl.email})
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#595957]">
//                 Assigned Target (Listings)
//               </label>
//               <input
//                 type="number"
//                 min={0}
//                 required
//                 value={empTarget}
//                 onChange={(e) => setEmpTarget(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//               />
//             </div>

//             {empError && (
//               <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
//                 {empError}
//               </p>
//             )}

//             <div className="flex justify-end gap-2 pt-2">
//               <button
//                 type="button"
//                 onClick={() => setShowAddEmployeeModal(false)}
//                 className="rounded-xl border border-[#E8DFD1] px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//               >
//                 Create & Assign TL
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Employee Reassigned Tasks Modal */}
//       {inspectedEmployeeTasks && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
//           <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-white p-6 shadow-xl">
//             <div className="mb-4 flex items-center justify-between">
//               <div>
//                 <h3 className="text-base font-extrabold text-[#731A15]">
//                   Reassigned Tasks • {inspectedEmployeeTasks.emp.name}
//                 </h3>
//                 <p className="text-xs text-[#595957]">
//                   {inspectedEmployeeTasks.emp.id} •{' '}
//                   {inspectedEmployeeTasks.emp.email}
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setInspectedEmployeeTasks(null)}
//                 className="rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>

//             {inspectedEmployeeTasks.tasks.length === 0 ? (
//               <p className="rounded-xl bg-[#FAF7F2] p-4 text-xs text-[#595957]">
//                 No reassigned tasks for this employee yet.
//               </p>
//             ) : (
//               <div className="space-y-3">
//                 {inspectedEmployeeTasks.tasks.map((task) => (
//                   <div
//                     key={task.id}
//                     className="rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] p-3.5 text-xs"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="font-extrabold text-[#731A15]">
//                         {task.listingCode}
//                       </span>
//                       <span className="text-[11px] text-[#595957]">
//                         {new Date(task.reassignedAt).toLocaleString()}
//                       </span>
//                     </div>
//                     <p className="mt-1 font-bold text-[#2B2B2A]">
//                       {task.listingTitle}
//                     </p>
//                     <p className="text-[11px] text-[#595957]">
//                       {task.listingType} •{' '}
//                       {[task.locality, task.city].filter(Boolean).join(', ')}
//                     </p>
//                     <div className="mt-2 border-t border-[#E8DFD1] pt-2 text-[11px] text-[#2B2B2A]">
//                       <span className="font-semibold">Client:</span>{' '}
//                       {task.clientInfo.ownerName} •{' '}
//                       <span className="font-semibold">Phone:</span>{' '}
//                       {task.clientInfo.ownerPhone} •{' '}
//                       <span className="font-semibold">Customer:</span>{' '}
//                       {task.clientInfo.visitingCustomer}
//                     </div>
//                     {task.note && (
//                       <p className="mt-1 text-[11px] text-[#731A15]">
//                         <span className="font-semibold">Note:</span> {task.note}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Inspector & Edit Modal */}
//       <PropertyInspectorModal
//         record={selectedRecord}
//         employees={employees}
//         permissions={permissions}
//         initialEditMode={modalInitialEdit}
//         onClose={() => {
//           setSelectedRecordId(null);
//           setModalInitialEdit(false);
//         }}
//         onUpdateStatus={onUpdateListingStatus}
//         onSaveEdit={handleSaveEditedRecord}
//         onReassignListing={handleReassignListing}
//       />

//       {/* Delete Confirmation Modal */}
//       <ConfirmModal
//         isOpen={Boolean(confirmDeleteId)}
//         title="Delete Collected Listing"
//         message={`Are you sure you want to permanently remove property ${confirmDeleteId}? This action cannot be undone.`}
//         confirmLabel="Delete Property"
//         onCancel={() => setConfirmDeleteId(null)}
//         onConfirm={() => {
//           onDeleteListing(confirmDeleteId);
//           if (selectedRecordId === confirmDeleteId) {
//             setSelectedRecordId(null);
//             setModalInitialEdit(false);
//           }
//           setConfirmDeleteId(null);
//         }}
//       />
//     </main>
//   );
// }



import React, { useState, useMemo, useEffect } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  History,
  FileSpreadsheet,
  CheckCircle2,
  FileCheck2,
  Building2,
  Users,
  UserPlus,
  Eye,
  EyeOff,
  X,
  Save,
} from 'lucide-react';
import { RBAC_MATRIX } from '../../constants/rbacMatrix';
import { exportListingsToCsv } from '../../utils/formatters';
import { usePropertyFilters } from '../../hooks/usePropertyFilters';
import {
  TEAM_LEADERS,
  getEmployees,
  createEmployee,
  updateEmployeeTL,
  toggleEmployeeStatus,
} from '../../services/authService';
import {
  STORAGE_KEY_EMPLOYEE_TARGETS,
  DEFAULT_EMPLOYEE_TARGET,
  getAssignedTargetForEmployee,
  setAssignedTargetForEmployee,
  countAchievedListingsForEmployee,
} from '../../services/employeeTargetService';
import {
  loadReassignedTasks,
  upsertReassignedTask,
  markReassignedTaskCompleted,
} from '../../utils/taskReassignment';
import CollectedListingsTable from './CollectedListingsTable';
import PropertyInspectorModal from './PropertyInspectorModal';
import RbacMatrixView from './RbacMatrixView';
import AuditLogsView from './AuditLogsView';
import ConfirmModal from '../common/ConfirmModal';

export default function AdminPanel({
  listings,
  auditLogs,
  activeRole,
  setActiveRole,
  adminSession,
  onUpdateListingStatus,
  onUpdateListingRecord,
  onDeleteListing,
  onGoToForm,
  showToast,
}) {
  const [adminTab, setAdminTab] = useState('directory');
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const [modalInitialEdit, setModalInitialEdit] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Employee creation & TL assignment state
  const [employees, setEmployees] = useState(() => getEmployees());
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empPassword, setEmpPassword] = useState('');
  const [showEmpPassword, setShowEmpPassword] = useState(false);
  const [empTlEmail, setEmpTlEmail] = useState(TEAM_LEADERS[0]?.email || '');
  const [empTarget, setEmpTarget] = useState(String(DEFAULT_EMPLOYEE_TARGET));
  const [empError, setEmpError] = useState('');

  // TL Target drafts & reactive sync
  const [targetDrafts, setTargetDrafts] = useState({});
  const [targetsVersion, setTargetsVersion] = useState(0);

  // Reassigned tasks sync & employee drawer
  const [reassignedTasks, setReassignedTasks] = useState(() =>
    loadReassignedTasks()
  );
  const [inspectedEmployeeTasks, setInspectedEmployeeTasks] = useState(null);

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  useEffect(() => {
    const syncTargets = () => setTargetsVersion((v) => v + 1);
    const onStorage = (e) => {
      if (!e.key || e.key === STORAGE_KEY_EMPLOYEE_TARGETS) syncTargets();
    };
    window.addEventListener('zerobriks:targets-updated', syncTargets);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('zerobriks:targets-updated', syncTargets);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  useEffect(() => {
    const syncTasks = () => setReassignedTasks(loadReassignedTasks());
    window.addEventListener('zerobriks:reassignments-updated', syncTasks);
    window.addEventListener('storage', syncTasks);
    return () => {
      window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
      window.removeEventListener('storage', syncTasks);
    };
  }, []);

  const permissions = RBAC_MATRIX[activeRole] || RBAC_MATRIX.Executive;
  const isSuperAdminAccount = adminSession?.role === 'Super Admin';
  const canAssignTarget =
    isSuperAdminAccount ||
    activeRole === 'Super Admin' ||
    activeRole === 'Team Leader' ||
    adminSession?.role === 'Team Leader';

  const {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    listingTypeFilter,
    setListingTypeFilter,
    sortConfig,
    handleSort,
    filteredAndSortedListings,
  } = usePropertyFilters(listings);

  const selectedRecord = useMemo(
    () => listings.find((item) => item.id === selectedRecordId) || null,
    [listings, selectedRecordId]
  );

  const kpis = useMemo(() => {
    const total = listings.length;
    const live = listings.filter((i) => i.listingStatus === 'Live').length;
    const pending = listings.filter((i) => i.listingStatus === 'Pending').length;
    const verified = listings.filter(
      (i) => i.verificationStatus === 'Verified'
    ).length;
    return { total, live, pending, verified };
  }, [listings]);

  const employeeRows = useMemo(() => {
    void targetsVersion;
    return employees.map((emp) => {
      const savedTarget = getAssignedTargetForEmployee(
        emp,
        DEFAULT_EMPLOYEE_TARGET
      );
      const achieved = countAchievedListingsForEmployee(emp, listings);
      const draftValue = targetDrafts[emp.id] ?? String(savedTarget);
      const numericTarget = Math.max(0, Number(draftValue) || 0);
      const remaining = Math.max(0, numericTarget - achieved);
      const attainment =
        numericTarget > 0
          ? Math.min(100, Math.round((achieved / numericTarget) * 100))
          : 0;
      const empReassigned = reassignedTasks.filter(
        (t) =>
          t.employeeId === emp.id ||
          (t.employeeEmail &&
            emp.email &&
            t.employeeEmail === emp.email.toLowerCase())
      );

      return {
        emp,
        savedTarget,
        draftValue,
        achieved,
        remaining,
        attainment,
        empReassigned,
      };
    });
  }, [employees, listings, targetDrafts, targetsVersion, reassignedTasks]);

  const handleExportCsv = () => {
    if (permissions.exportData === 'No') {
      showToast('Export permission denied for Executive role.', 'error');
      return;
    }
    if (filteredAndSortedListings.length === 0) {
      showToast('No collected records available to export.', 'error');
      return;
    }
    exportListingsToCsv(filteredAndSortedListings);
    showToast(`Exported ${filteredAndSortedListings.length} records to CSV.`);
  };

  const handleOpenInspect = (id) => {
    setModalInitialEdit(false);
    setSelectedRecordId(id);
  };

  const handleOpenEdit = (id) => {
    if (
      permissions.editProperty !== 'Yes' &&
      permissions.editProperty !== 'Limited'
    ) {
      showToast('Edit permission is restricted for the current role.', 'error');
      return;
    }
    setModalInitialEdit(true);
    setSelectedRecordId(id);
  };

  const handleSaveEditedRecord = (
    recordId,
    updates,
    actionLabel = 'Edited Property Details'
  ) => {
    if (typeof onUpdateListingRecord === 'function') {
      onUpdateListingRecord(recordId, updates, actionLabel);
    } else if (typeof onUpdateListingStatus === 'function') {
      onUpdateListingStatus(recordId, updates, actionLabel);
    }
    if (typeof showToast === 'function') {
      showToast(`Updated property ${recordId} successfully.`);
    }
  };

  const handleReassignListing = (record, employee, note = '') => {
    const assignedBy =
      adminSession?.name || adminSession?.email || activeRole || 'Admin';

    const taskEntry = upsertReassignedTask({
      listing: record,
      employee,
      assignedBy,
      note,
    });

    const updates = {
      assignedEmployeeId: employee.id,
      assignedEmployeeName: employee.name,
      assignedEmployeeEmail: employee.email,
      reassignmentId: taskEntry.id,
      reassignedToEmployeeId: employee.id,
      reassignedToEmployeeName: employee.name,
      reassignedToEmployeeEmail: employee.email,
      reassignedBy: assignedBy,
      reassignedAt: taskEntry.reassignedAt,
      reassignmentStatus: 'Reassigned',
      reassignNote: note,
      reassignment: taskEntry,
    };

    if (typeof onUpdateListingRecord === 'function') {
      onUpdateListingRecord(
        record.id,
        updates,
        `Reassigned to ${employee.name} (${employee.id})`
      );
    } else if (typeof onUpdateListingStatus === 'function') {
      onUpdateListingStatus(
        record.id,
        updates,
        `Reassigned to ${employee.name} (${employee.id})`
      );
    }

    setReassignedTasks(loadReassignedTasks());
    showToast?.(`Reassigned ${record.id} to ${employee.name}.`);
  };

  const handleMarkReassignedTaskCompleted = (task, emp = null) => {
    const completedBy =
      adminSession?.name || adminSession?.email || activeRole || 'Admin';

    const updatedTask = markReassignedTaskCompleted({
      taskId: task.id,
      listingId: task.listingId,
      completedBy,
    });

    if (!updatedTask) return;

    const listingExists = listings.some((item) => item.id === task.listingId);
    if (listingExists) {
      const updates = {
        reassignment: updatedTask,
        reassignmentStatus: 'Completed',
        reassignedCompletedAt: updatedTask.completedAt,
        reassignedCompletedBy: completedBy,
      };

      if (typeof onUpdateListingRecord === 'function') {
        onUpdateListingRecord(
          task.listingId,
          updates,
          `Completed Reassigned Task (${task.listingCode})`
        );
      } else if (typeof onUpdateListingStatus === 'function') {
        onUpdateListingStatus(
          task.listingId,
          updates,
          `Completed Reassigned Task (${task.listingCode})`
        );
      }
    }

    const latestTasks = loadReassignedTasks();
    setReassignedTasks(latestTasks);

    if (emp) {
      const empTasks = latestTasks.filter(
        (t) =>
          t.employeeId === emp.id ||
          (t.employeeEmail &&
            emp.email &&
            t.employeeEmail === emp.email.toLowerCase())
      );
      setInspectedEmployeeTasks({ emp, tasks: empTasks });
    }

    showToast?.(`Marked ${task.listingCode} as Completed.`);
  };

  const handleCreateEmployeeSubmit = (e) => {
    e.preventDefault();
    setEmpError('');

    const result = createEmployee({
      name: empName,
      email: empEmail,
      password: empPassword,
      assignedTlEmail: empTlEmail,
    });

    if (!result.success) {
      setEmpError(result.error);
      return;
    }

    const assignedTargetValue = setAssignedTargetForEmployee(
      result.employee,
      empTarget,
      adminSession
    );

    const updatedEmployees = getEmployees();
    setEmployees(updatedEmployees);
    setTargetDrafts((prev) => ({
      ...prev,
      [result.employee.id]: String(assignedTargetValue),
    }));
    setEmpName('');
    setEmpEmail('');
    setEmpPassword('');
    setEmpTlEmail(TEAM_LEADERS[0]?.email || '');
    setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
    setShowAddEmployeeModal(false);
    if (typeof showToast === 'function') {
      showToast(
        `Employee ${result.employee.email} created (Target: ${assignedTargetValue}) & assigned to ${result.employee.assignedTlName}.`
      );
    }
  };

  const handleAssignTlChange = (employeeId, newTlEmail) => {
    const updated = updateEmployeeTL(employeeId, newTlEmail);
    setEmployees(updated);
    if (typeof showToast === 'function') {
      showToast('Updated assigned TL for employee.');
    }
  };

  const handleSaveEmployeeTarget = (emp, draftValue) => {
    if (!canAssignTarget) {
      showToast?.(
        'Only Team Leaders or Super Admins can assign targets.',
        'error'
      );
      return;
    }
    const saved = setAssignedTargetForEmployee(emp, draftValue, adminSession);
    setTargetDrafts((prev) => ({ ...prev, [emp.id]: String(saved) }));
    if (typeof showToast === 'function') {
      showToast(`Assigned target ${saved} to ${emp.name || emp.email}.`);
    }
  };

  const handleToggleEmployee = (employeeId) => {
    const updated = toggleEmployeeStatus(employeeId);
    setEmployees(updated);
    if (typeof showToast === 'function') {
      showToast('Updated employee login status.');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
      {/* Top Admin Header & Role Info */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#9B7B34]">
            ZEROBRIKS Property Management System
          </span>
          <h1 className="text-2xl font-extrabold text-[#731A15]">
            Admin Panel • Collected Form Data
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-3 py-2 text-xs">
            <span className="font-semibold text-[#595957]">
              {isSuperAdminAccount ? 'View as Role:' : 'Signed-in Role:'}
            </span>
            {isSuperAdminAccount ? (
              <select
                value={activeRole}
                onChange={(e) => setActiveRole(e.target.value)}
                className="bg-transparent font-extrabold text-[#731A15] outline-none"
              >
                {Object.keys(RBAC_MATRIX).map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            ) : (
              <span className="font-extrabold text-[#731A15]">{activeRole}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#731A15] shadow-sm hover:border-[#9B7B34]"
          >
            <FileSpreadsheet className="h-4 w-4 text-[#9B7B34]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">
              Total Collected
            </span>
            <Building2 className="h-4 w-4 text-[#731A15]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#731A15]">
            {kpis.total}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">
              Live Listings
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {kpis.live}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">
              Pending Review
            </span>
            <FileCheck2 className="h-4 w-4 text-[#9B7B34]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#9B7B34]">
            {kpis.pending}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">
              Verified
            </span>
            <ShieldCheck className="h-4 w-4 text-[#9B7B34]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#2B2B2A]">
            {kpis.verified}
          </p>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="mb-5 flex flex-wrap gap-2 border-b border-[#E8DFD1] pb-3">
        <button
          type="button"
          onClick={() => setAdminTab('directory')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            adminTab === 'directory'
              ? 'bg-[#731A15] text-white'
              : 'bg-white text-[#595957] hover:text-[#731A15]'
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Collected Listings ({listings.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('employees')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            adminTab === 'employees'
              ? 'bg-[#731A15] text-white'
              : 'bg-white text-[#595957] hover:text-[#731A15]'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Employees ({employees.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('rbac')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            adminTab === 'rbac'
              ? 'bg-[#731A15] text-white'
              : 'bg-white text-[#595957] hover:text-[#731A15]'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span>RBAC Permissions</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminTab('logs')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            adminTab === 'logs'
              ? 'bg-[#731A15] text-white'
              : 'bg-white text-[#595957] hover:text-[#731A15]'
          }`}
        >
          <History className="h-4 w-4" />
          <span>Audit Logs ({auditLogs.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {adminTab === 'directory' && (
        <CollectedListingsTable
          listings={filteredAndSortedListings}
          totalCount={listings.length}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          listingTypeFilter={listingTypeFilter}
          setListingTypeFilter={setListingTypeFilter}
          sortConfig={sortConfig}
          onSort={handleSort}
          onInspect={handleOpenInspect}
          onEdit={handleOpenEdit}
          onRequestDelete={(id) => setConfirmDeleteId(id)}
          onGoToForm={onGoToForm}
          canEdit={
            permissions.editProperty === 'Yes' ||
            permissions.editProperty === 'Limited'
          }
          canDelete={permissions.deleteProperty === 'Yes'}
        />
      )}

      {adminTab === 'employees' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
            <div>
              <h2 className="text-sm font-extrabold text-[#731A15]">
                Employee 5-Step Form Credentials, TL Assignment & Targets
              </h2>
              <p className="text-xs text-[#595957]">
                Assigned targets and reassigned tasks sync immediately to each
                employee&apos;s portal profile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmpError('');
                setEmpTarget(String(DEFAULT_EMPLOYEE_TARGET));
                setShowAddEmployeeModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
            >
              <UserPlus className="h-4 w-4" />
              <span>Add Employee</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E8DFD1] bg-white shadow-sm">
            <table className="w-full min-w-[1140px] text-left text-xs">
              <thead className="border-b border-[#E8DFD1] bg-[#FAF7F2] font-bold uppercase tracking-wider text-[#595957]">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email ID</th>
                  <th className="px-4 py-3">Password</th>
                  <th className="px-4 py-3">Assigned TL</th>
                  <th className="px-4 py-3">TL Target</th>
                  <th className="px-4 py-3">Achieved</th>
                  <th className="px-4 py-3">Remaining</th>
                  <th className="px-4 py-3">Attainment</th>
                  <th className="px-4 py-3">Reassigned Tasks</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EBE2]">
                {employeeRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={12}
                      className="px-4 py-8 text-center text-[#595957]"
                    >
                      No employees added yet. Click <strong>Add Employee</strong>{' '}
                      to create login credentials.
                    </td>
                  </tr>
                ) : (
                  employeeRows.map(
                    ({
                      emp,
                      savedTarget,
                      draftValue,
                      achieved,
                      remaining,
                      attainment,
                      empReassigned,
                    }) => (
                      <tr key={emp.id} className="hover:bg-[#FAF7F2]/60">
                        <td className="px-4 py-3 font-bold text-[#731A15]">
                          {emp.id}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#2B2B2A]">
                          {emp.name}
                        </td>
                        <td className="px-4 py-3 text-[#2B2B2A]">
                          {emp.email}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#595957]">
                          {emp.password}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={emp.assignedTlEmail}
                            onChange={(e) =>
                              handleAssignTlChange(emp.id, e.target.value)
                            }
                            className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
                          >
                            {TEAM_LEADERS.map((tl) => (
                              <option key={tl.id} value={tl.email}>
                                {tl.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min={0}
                              disabled={!canAssignTarget}
                              value={draftValue}
                              onChange={(e) =>
                                setTargetDrafts((prev) => ({
                                  ...prev,
                                  [emp.id]: e.target.value,
                                }))
                              }
                              className="w-16 rounded-lg border border-[#D9CFC1] bg-white px-2 py-1 text-xs font-bold text-[#1E1E1D] outline-none focus:border-[#731A15] disabled:bg-[#FAF7F2]"
                            />
                            <button
                              type="button"
                              disabled={
                                !canAssignTarget ||
                                Number(draftValue) === savedTarget
                              }
                              onClick={() =>
                                handleSaveEmployeeTarget(emp, draftValue)
                              }
                              title="Save TL Target"
                              className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2 py-1 text-[11px] font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Save className="h-3 w-3 text-[#9B7B34]" />
                              <span>Save</span>
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-extrabold text-emerald-700">
                          {achieved}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-[#731A15]">
                          {remaining}
                        </td>
                        <td className="px-4 py-3 font-bold text-[#2B2B2A]">
                          {attainment}%
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() =>
                              setInspectedEmployeeTasks({
                                emp,
                                tasks: empReassigned,
                              })
                            }
                            className="rounded-full border border-[#9B7B34] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-bold text-[#731A15] hover:bg-[#9B7B34]/15"
                          >
                            {empReassigned.length} Tasks
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 font-bold ${
                              emp.isActive
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-[#9B7B34]'
                            }`}
                          >
                            {emp.isActive ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleEmployee(emp.id)}
                            className="rounded-lg border border-[#E8DFD1] px-3 py-1 font-bold text-[#731A15] hover:bg-[#FAF7F2]"
                          >
                            {emp.isActive ? 'Disable' : 'Enable'}
                          </button>
                        </td>
                      </tr>
                    )
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {adminTab === 'rbac' && (
        <RbacMatrixView
          activeRole={activeRole}
          onSelectRole={(role) => {
            if (isSuperAdminAccount) setActiveRole(role);
          }}
        />
      )}

      {adminTab === 'logs' && <AuditLogsView auditLogs={auditLogs} />}

      {/* Add Employee Modal */}
      {showAddEmployeeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCreateEmployeeSubmit}
            className="w-full max-w-md space-y-3.5 rounded-2xl border border-[#E8DFD1] bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#731A15]">
                Add Employee (5-Step Form Access)
              </h3>
              <button
                type="button"
                onClick={() => setShowAddEmployeeModal(false)}
                className="rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#595957]">
                Employee Name
              </label>
              <input
                type="text"
                required
                value={empName}
                onChange={(e) => setEmpName(e.target.value)}
                placeholder="Enter employee full name"
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#595957]">
                Email ID
              </label>
              <input
                type="email"
                required
                value={empEmail}
                onChange={(e) => setEmpEmail(e.target.value)}
                placeholder="employee@zerobriks.com"
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#595957]">
                Password
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showEmpPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={empPassword}
                  onChange={(e) => setEmpPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs outline-none focus:border-[#731A15]"
                />
                <button
                  type="button"
                  onClick={() => setShowEmpPassword((v) => !v)}
                  className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
                >
                  {showEmpPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#595957]">
                Assign TL
              </label>
              <select
                value={empTlEmail}
                onChange={(e) => setEmpTlEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
              >
                {TEAM_LEADERS.map((tl) => (
                  <option key={tl.id} value={tl.email}>
                    {tl.name} ({tl.email})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#595957]">
                Assigned Target (Listings)
              </label>
              <input
                type="number"
                min={0}
                required
                value={empTarget}
                onChange={(e) => setEmpTarget(e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
              />
            </div>

            {empError && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {empError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddEmployeeModal(false)}
                className="rounded-xl border border-[#E8DFD1] px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
              >
                Create & Assign TL
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employee Reassigned Tasks Modal */}
      {inspectedEmployeeTasks && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-[#731A15]">
                  Reassigned Tasks • {inspectedEmployeeTasks.emp.name}
                </h3>
                <p className="text-xs text-[#595957]">
                  {inspectedEmployeeTasks.emp.id} •{' '}
                  {inspectedEmployeeTasks.emp.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedEmployeeTasks(null)}
                className="rounded-lg p-1 text-[#595957] hover:bg-[#FAF7F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {inspectedEmployeeTasks.tasks.length === 0 ? (
              <p className="rounded-xl bg-[#FAF7F2] p-4 text-xs text-[#595957]">
                No reassigned tasks for this employee yet.
              </p>
            ) : (
              <div className="space-y-3">
                {inspectedEmployeeTasks.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-[#731A15]">
                          {task.listingCode}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            task.status === 'Completed'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#9B7B34]'
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#595957]">
                          {new Date(task.reassignedAt).toLocaleString()}
                        </span>
                        {task.status !== 'Completed' && (
                          <button
                            type="button"
                            onClick={() =>
                              handleMarkReassignedTaskCompleted(
                                task,
                                inspectedEmployeeTasks.emp
                              )
                            }
                            className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800"
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>
                    </div>

                    {task.status === 'Completed' && task.completedAt && (
                      <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                        Completed by {task.completedBy || 'Admin'} on{' '}
                        {new Date(task.completedAt).toLocaleString()}
                      </p>
                    )}

                    <p className="mt-1 font-bold text-[#2B2B2A]">
                      {task.listingTitle}
                    </p>
                    <p className="text-[11px] text-[#595957]">
                      {task.listingType} •{' '}
                      {[task.locality, task.city].filter(Boolean).join(', ')}
                    </p>
                    <div className="mt-2 border-t border-[#E8DFD1] pt-2 text-[11px] text-[#2B2B2A]">
                      <span className="font-semibold">Client:</span>{' '}
                      {task.clientInfo.ownerName} •{' '}
                      <span className="font-semibold">Phone:</span>{' '}
                      {task.clientInfo.ownerPhone} •{' '}
                      <span className="font-semibold">Customer:</span>{' '}
                      {task.clientInfo.visitingCustomer}
                    </div>
                    {task.note && (
                      <p className="mt-1 text-[11px] text-[#731A15]">
                        <span className="font-semibold">Note:</span> {task.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Inspector & Edit Modal */}
      <PropertyInspectorModal
        record={selectedRecord}
        employees={employees}
        permissions={permissions}
        initialEditMode={modalInitialEdit}
        onClose={() => {
          setSelectedRecordId(null);
          setModalInitialEdit(false);
        }}
        onUpdateStatus={onUpdateListingStatus}
        onSaveEdit={handleSaveEditedRecord}
        onReassignListing={handleReassignListing}
        onMarkReassignedCompleted={(task) =>
          handleMarkReassignedTaskCompleted(task)
        }
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(confirmDeleteId)}
        title="Delete Collected Listing"
        message={`Are you sure you want to permanently remove property ${confirmDeleteId}? This action cannot be undone.`}
        confirmLabel="Delete Property"
        onCancel={() => setConfirmDeleteId(null)}
        onConfirm={() => {
          onDeleteListing(confirmDeleteId);
          if (selectedRecordId === confirmDeleteId) {
            setSelectedRecordId(null);
            setModalInitialEdit(false);
          }
          setConfirmDeleteId(null);
        }}
      />
    </main>
  );
}