// import React from 'react';
// import { RBAC_MATRIX } from '../../constants/rbacMatrix';

// export default function RbacMatrixView({ activeRole, onSelectRole }) {
//   const rows = [
//     { key: 'viewRecords', label: 'View Records' },
//     { key: 'addProperty', label: 'Add Property' },
//     { key: 'editProperty', label: 'Edit Property' },
//     { key: 'verifyProperty', label: 'Verify Property' },
//     { key: 'approveProperty', label: 'Approve Property' },
//     { key: 'publishProperty', label: 'Publish Property' },
//     { key: 'deleteProperty', label: 'Delete Property' },
//     { key: 'exportData', label: 'Export Data' },
//   ];

//   const roles = Object.keys(RBAC_MATRIX);

//   return (
//     <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
//       <div className="border-b border-[#E8DFD1] bg-[#FAF7F2] px-5 py-4">
//         <h3 className="text-sm font-extrabold text-[#760517]">
//           Role-Based Access Control (RBAC) Matrix
//         </h3>
//         <p className="mt-0.5 text-xs text-[#595957]">
//           Click a role header or use the role selector to test Admin Panel permissions live.
//         </p>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-[#E8DFD1] text-left text-xs">
//           <thead className="bg-[#FAF7F2]">
//             <tr>
//               <th className="px-5 py-3 font-bold uppercase tracking-wider text-[#595957]">
//                 Permission
//               </th>
//               {roles.map((role) => (
//                 <th key={role} className="px-5 py-3">
//                   <button
//                     type="button"
//                     onClick={() => onSelectRole(role)}
//                     className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
//                       activeRole === role
//                         ? 'bg-[#760517] text-white'
//                         : 'bg-white text-[#760517] ring-1 ring-[#E8DFD1]'
//                     }`}
//                   >
//                     {role}
//                   </button>
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-[#E8DFD1]">
//             {rows.map((row) => (
//               <tr key={row.key} className="hover:bg-[#FAF7F2]/60">
//                 <td className="px-5 py-3 font-bold text-[#2B2B2A]">{row.label}</td>
//                 {roles.map((role) => {
//                   const val = RBAC_MATRIX[role][row.key];
//                   const badgeClass =
//                     val === 'Yes'
//                       ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
//                       : val === 'No'
//                       ? 'bg-rose-50 text-[#760517] border-rose-200'
//                       : 'bg-amber-50 text-amber-800 border-amber-200';
//                   return (
//                     <td key={role} className="px-5 py-3">
//                       <span
//                         className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badgeClass}`}
//                       >
//                         {val}
//                       </span>
//                     </td>
//                   );
//                 })}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  RotateCcw,
  Save,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { RBAC_MATRIX } from '../../constants/rbacMatrix';

const STORAGE_KEY = 'zerobriks_custom_rbac_matrix_v1';

const PERMISSION_ROWS = [
  { key: 'viewRecords', label: 'View Records', hint: 'Access property listings & owner details' },
  { key: 'addProperty', label: 'Add Property', hint: 'Create new property listings' },
  { key: 'editProperty', label: 'Edit Property', hint: 'Modify existing listing details' },
  { key: 'verifyProperty', label: 'Verify Property', hint: 'Mark documents & location verified' },
  { key: 'approveProperty', label: 'Approve Property', hint: 'Approve verified listings for release' },
  { key: 'publishProperty', label: 'Publish Property', hint: 'Make listings live on portal' },
  { key: 'deleteProperty', label: 'Delete Property', hint: 'Permanently remove property records' },
  { key: 'exportData', label: 'Export Data', hint: 'Download CSV / audit reports' },
];

const PERMISSION_LEVELS = ['Yes', 'Limited', 'No'];

function cloneDefaultMatrix() {
  return JSON.parse(JSON.stringify(RBAC_MATRIX));
}

export default function RbacMatrixView({
  activeRole,
  onSelectRole,
  rbacMatrix: externalMatrix,
  onUpdateRbacMatrix,
}) {
  const isSuperAdmin = activeRole === 'Super Admin';

  // Load saved custom matrix if parent doesn't pass one directly
  const [matrix, setMatrix] = useState(() => {
    if (externalMatrix) return externalMatrix;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...cloneDefaultMatrix(), ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default matrix
    }
    return cloneDefaultMatrix();
  });

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  useEffect(() => {
    if (externalMatrix) {
      setMatrix(externalMatrix);
    }
  }, [externalMatrix]);

  const roles = Object.keys(matrix);

  const handlePermissionChange = (role, permKey, nextValue) => {
    if (!isSuperAdmin || role === 'Super Admin') return;

    const updated = {
      ...matrix,
      [role]: {
        ...matrix[role],
        [permKey]: nextValue,
      },
    };

    setMatrix(updated);
    setHasUnsavedChanges(true);
    setSaveToast(false);

    if (onUpdateRbacMatrix) {
      onUpdateRbacMatrix(updated);
    }
  };

  const handleCyclePermission = (role, permKey) => {
    if (!isSuperAdmin || role === 'Super Admin') return;
    const currentVal = matrix[role]?.[permKey] || 'No';
    const currentIndex = PERMISSION_LEVELS.indexOf(currentVal);
    const nextVal = PERMISSION_LEVELS[(currentIndex + 1) % PERMISSION_LEVELS.length];
    handlePermissionChange(role, permKey, nextVal);
  };

  const handleSavePermissions = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matrix));
    } catch {
      // Ignore storage quota errors
    }
    if (onUpdateRbacMatrix) {
      onUpdateRbacMatrix(matrix);
    }
    setHasUnsavedChanges(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const handleResetDefaults = () => {
    if (!isSuperAdmin) return;
    const defaults = cloneDefaultMatrix();
    setMatrix(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (onUpdateRbacMatrix) {
      onUpdateRbacMatrix(defaults);
    }
    setHasUnsavedChanges(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const getBadgeStyle = (val) => {
    if (val === 'Yes') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (val === 'Limited') {
      return 'bg-[#FAF7F2] text-[#9B7B34] border-[#9B7B34]/40';
    }
    return 'bg-rose-50 text-[#731A15] border-rose-200';
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E8DFD1] bg-[#FAF7F2] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#731A15]" />
            <h3 className="text-sm font-extrabold text-[#731A15]">
              Role-Based Access Control (RBAC) Matrix
            </h3>
          </div>
          <p className="mt-0.5 text-xs text-[#595957]">
            {isSuperAdmin
              ? 'Super Admin mode active: Click or select permissions below to configure Manager & Executive access.'
              : 'Read-only view. Switch to Super Admin role to edit Manager & Executive permissions.'}
          </p>
        </div>

        {/* Super Admin Controls / Status Pill */}
        <div className="flex flex-wrap items-center gap-2">
          {saveToast && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Permissions Updated</span>
            </span>
          )}

          {isSuperAdmin ? (
            <>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#595957] transition hover:border-[#9B7B34] hover:text-[#731A15]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleSavePermissions}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-white shadow-sm transition ${
                  hasUnsavedChanges
                    ? 'bg-[#731A15] hover:bg-[#5A0311]'
                    : 'bg-[#9B7B34] hover:bg-[#826629]'
                }`}
              >
                <Save className="h-3.5 w-3.5" />
                <span>{hasUnsavedChanges ? 'Save Changes' : 'Saved'}</span>
              </button>
            </>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15]">
              <Lock className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>Managed by Super Admin</span>
            </div>
          )}
        </div>
      </div>

      {/* Super Admin Quick Instruction Strip */}
      {isSuperAdmin && (
        <div className="flex items-center justify-between border-b border-[#E8DFD1] bg-[#731A15] px-5 py-2 text-[11px] font-medium text-white">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#9B7B34]" />
            <span>
              Super Admin Privilege: Use the dropdowns or click any cell under{' '}
              <strong className="text-[#FAF7F2]">Manager</strong> or{' '}
              <strong className="text-[#FAF7F2]">Executive</strong> to grant or restrict permissions.
            </span>
          </div>
          <span className="hidden rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2] sm:inline">
            Editable Matrix
          </span>
        </div>
      )}

      {/* Matrix Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E8DFD1] text-left text-xs">
          <thead className="bg-[#FAF7F2]">
            <tr>
              <th className="px-5 py-3.5 font-bold uppercase tracking-wider text-[#595957]">
                Module / Permission
              </th>
              {roles.map((role) => {
                const isSelected = activeRole === role;
                const isProtectedRole = role === 'Super Admin';
                return (
                  <th key={role} className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectRole && onSelectRole(role)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                          isSelected
                            ? 'bg-[#731A15] text-white shadow-sm'
                            : 'bg-white text-[#731A15] ring-1 ring-[#E8DFD1] hover:border-[#9B7B34]'
                        }`}
                      >
                        <span>{role}</span>
                        {isProtectedRole && (
                          <Lock
                            className={`h-3 w-3 ${
                              isSelected ? 'text-[#9B7B34]' : 'text-[#9B7B34]'
                            }`}
                          />
                        )}
                      </button>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8DFD1]">
            {PERMISSION_ROWS.map((row) => (
              <tr key={row.key} className="transition-colors hover:bg-[#FAF7F2]/60">
                <td className="px-5 py-3.5">
                  <p className="font-bold text-[#2B2B2A]">{row.label}</p>
                  <p className="text-[11px] text-[#7A7267]">{row.hint}</p>
                </td>

                {roles.map((role) => {
                  const val = matrix[role]?.[row.key] || 'No';
                  const isEditableCell = isSuperAdmin && role !== 'Super Admin';

                  return (
                    <td key={role} className="px-5 py-3.5">
                      {isEditableCell ? (
                        <div className="inline-flex items-center gap-1.5">
                          <select
                            aria-label={`${role} ${row.label} permission`}
                            value={val}
                            onChange={(e) =>
                              handlePermissionChange(role, row.key, e.target.value)
                            }
                            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-extrabold outline-none transition focus:ring-2 focus:ring-[#9B7B34]/40 ${getBadgeStyle(
                              val
                            )}`}
                          >
                            {PERMISSION_LEVELS.map((level) => (
                              <option
                                key={level}
                                value={level}
                                className="bg-white font-bold text-[#2B2B2A]"
                              >
                                {level}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => handleCyclePermission(role, row.key)}
                            title="Quick toggle permission"
                            className="rounded-md border border-[#E8DFD1] bg-white px-1.5 py-1 text-[10px] font-bold text-[#595957] transition hover:border-[#9B7B34] hover:text-[#731A15]"
                          >
                            Toggle
                          </button>
                        </div>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getBadgeStyle(
                            val
                          )}`}
                        >
                          <span>{val}</span>
                          {role === 'Super Admin' && (
                            <span className="text-[9px] font-semibold opacity-75">
                              (Full)
                            </span>
                          )}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}