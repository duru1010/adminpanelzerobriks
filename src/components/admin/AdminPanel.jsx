// import React, { useState, useMemo } from 'react';
// import {
//   LayoutDashboard,
//   ShieldCheck,
//   History,
//   FileSpreadsheet,
//   CheckCircle2,
//   FileCheck2,
//   Building2,
// } from 'lucide-react';
// import { RBAC_MATRIX } from '../../constants/rbacMatrix';
// import { exportListingsToCsv } from '../../utils/formatters';
// import { usePropertyFilters } from '../../hooks/usePropertyFilters';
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
//   onDeleteListing,
//   onGoToForm,
//   showToast,
// }) {
//   const [adminTab, setAdminTab] = useState('directory');
//   const [selectedRecordId, setSelectedRecordId] = useState(null);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);

//   const permissions = RBAC_MATRIX[activeRole] || RBAC_MATRIX.Executive;
//   const isSuperAdminAccount = adminSession?.role === 'Super Admin';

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
//     const verified = listings.filter((i) => i.verificationStatus === 'Verified').length;
//     return { total, live, pending, verified };
//   }, [listings]);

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

//   return (
//     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//       {/* Top Admin Header & Role Info */}
//       <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <span className="text-[11px] font-bold uppercase tracking-wider text-[#A57F38]">
//             ZEROBRIKS Property Management System
//           </span>
//           <h1 className="text-2xl font-extrabold text-[#760517]">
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
//                 className="bg-transparent font-extrabold text-[#760517] outline-none"
//               >
//                 {Object.keys(RBAC_MATRIX).map((role) => (
//                   <option key={role} value={role}>
//                     {role}
//                   </option>
//                 ))}
//               </select>
//             ) : (
//               <span className="font-extrabold text-[#760517]">{activeRole}</span>
//             )}
//           </div>

//           <button
//             type="button"
//             onClick={handleExportCsv}
//             className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#760517] shadow-sm hover:border-[#A57F38]"
//           >
//             <FileSpreadsheet className="h-4 w-4 text-[#A57F38]" />
//             <span>Export CSV</span>
//           </button>
//         </div>
//       </div>

//       {/* KPI Cards */}
//       <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">Total Collected</span>
//             <Building2 className="h-4 w-4 text-[#760517]" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-[#760517]">{kpis.total}</p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">Live Listings</span>
//             <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-emerald-700">{kpis.live}</p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">Pending Review</span>
//             <FileCheck2 className="h-4 w-4 text-amber-600" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-amber-700">{kpis.pending}</p>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-semibold text-[#595957]">Verified</span>
//             <ShieldCheck className="h-4 w-4 text-[#A57F38]" />
//           </div>
//           <p className="mt-2 text-2xl font-extrabold text-[#2B2B2A]">{kpis.verified}</p>
//         </div>
//       </div>

//       {/* Admin Tabs */}
//       <div className="mb-5 flex flex-wrap gap-2 border-b border-[#E8DFD1] pb-3">
//         <button
//           type="button"
//           onClick={() => setAdminTab('directory')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'directory'
//               ? 'bg-[#760517] text-white'
//               : 'bg-white text-[#595957] hover:text-[#760517]'
//           }`}
//         >
//           <LayoutDashboard className="h-4 w-4" />
//           <span>Collected Listings ({listings.length})</span>
//         </button>

//         <button
//           type="button"
//           onClick={() => setAdminTab('rbac')}
//           className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
//             adminTab === 'rbac'
//               ? 'bg-[#760517] text-white'
//               : 'bg-white text-[#595957] hover:text-[#760517]'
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
//               ? 'bg-[#760517] text-white'
//               : 'bg-white text-[#595957] hover:text-[#760517]'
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
//           onInspect={(id) => setSelectedRecordId(id)}
//           onRequestDelete={(id) => setConfirmDeleteId(id)}
//           onGoToForm={onGoToForm}
//           canDelete={permissions.deleteProperty === 'Yes'}
//         />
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

//       {/* Inspector Modal */}
//       <PropertyInspectorModal
//         record={selectedRecord}
//         permissions={permissions}
//         onClose={() => setSelectedRecordId(null)}
//         onUpdateStatus={onUpdateListingStatus}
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
//           if (selectedRecordId === confirmDeleteId) setSelectedRecordId(null);
//           setConfirmDeleteId(null);
//         }}
//       />
//     </main>
//   );
// }



import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  History,
  FileSpreadsheet,
  CheckCircle2,
  FileCheck2,
  Building2,
} from 'lucide-react';
import { RBAC_MATRIX } from '../../constants/rbacMatrix';
import { exportListingsToCsv } from '../../utils/formatters';
import { usePropertyFilters } from '../../hooks/usePropertyFilters';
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

  const permissions = RBAC_MATRIX[activeRole] || RBAC_MATRIX.Executive;
  const isSuperAdminAccount = adminSession?.role === 'Super Admin';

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
    const verified = listings.filter((i) => i.verificationStatus === 'Verified').length;
    return { total, live, pending, verified };
  }, [listings]);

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
    if (permissions.editProperty !== 'Yes' && permissions.editProperty !== 'Limited') {
      showToast('Edit permission is restricted for the current role.', 'error');
      return;
    }
    setModalInitialEdit(true);
    setSelectedRecordId(id);
  };

  const handleSaveEditedRecord = (recordId, updates, actionLabel = 'Edited Property Details') => {
    if (typeof onUpdateListingRecord === 'function') {
      onUpdateListingRecord(recordId, updates, actionLabel);
    } else if (typeof onUpdateListingStatus === 'function') {
      onUpdateListingStatus(recordId, updates, actionLabel);
    }
    if (typeof showToast === 'function') {
      showToast(`Updated property ${recordId} successfully.`);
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
            <span className="text-xs font-semibold text-[#595957]">Total Collected</span>
            <Building2 className="h-4 w-4 text-[#731A15]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#731A15]">{kpis.total}</p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">Live Listings</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">{kpis.live}</p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">Pending Review</span>
            <FileCheck2 className="h-4 w-4 text-[#9B7B34]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#9B7B34]">{kpis.pending}</p>
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#595957]">Verified</span>
            <ShieldCheck className="h-4 w-4 text-[#9B7B34]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#2B2B2A]">{kpis.verified}</p>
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
          canEdit={permissions.editProperty === 'Yes' || permissions.editProperty === 'Limited'}
          canDelete={permissions.deleteProperty === 'Yes'}
        />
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

      {/* Inspector & Edit Modal */}
      <PropertyInspectorModal
        record={selectedRecord}
        permissions={permissions}
        initialEditMode={modalInitialEdit}
        onClose={() => {
          setSelectedRecordId(null);
          setModalInitialEdit(false);
        }}
        onUpdateStatus={onUpdateListingStatus}
        onSaveEdit={handleSaveEditedRecord}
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