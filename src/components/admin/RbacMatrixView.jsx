import React from 'react';
import { RBAC_MATRIX } from '../../constants/rbacMatrix';

export default function RbacMatrixView({ activeRole, onSelectRole }) {
  const rows = [
    { key: 'viewRecords', label: 'View Records' },
    { key: 'addProperty', label: 'Add Property' },
    { key: 'editProperty', label: 'Edit Property' },
    { key: 'verifyProperty', label: 'Verify Property' },
    { key: 'approveProperty', label: 'Approve Property' },
    { key: 'publishProperty', label: 'Publish Property' },
    { key: 'deleteProperty', label: 'Delete Property' },
    { key: 'exportData', label: 'Export Data' },
  ];

  const roles = Object.keys(RBAC_MATRIX);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
      <div className="border-b border-[#E8DFD1] bg-[#FAF7F2] px-5 py-4">
        <h3 className="text-sm font-extrabold text-[#760517]">
          Role-Based Access Control (RBAC) Matrix
        </h3>
        <p className="mt-0.5 text-xs text-[#595957]">
          Click a role header or use the role selector to test Admin Panel permissions live.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E8DFD1] text-left text-xs">
          <thead className="bg-[#FAF7F2]">
            <tr>
              <th className="px-5 py-3 font-bold uppercase tracking-wider text-[#595957]">
                Permission
              </th>
              {roles.map((role) => (
                <th key={role} className="px-5 py-3">
                  <button
                    type="button"
                    onClick={() => onSelectRole(role)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                      activeRole === role
                        ? 'bg-[#760517] text-white'
                        : 'bg-white text-[#760517] ring-1 ring-[#E8DFD1]'
                    }`}
                  >
                    {role}
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8DFD1]">
            {rows.map((row) => (
              <tr key={row.key} className="hover:bg-[#FAF7F2]/60">
                <td className="px-5 py-3 font-bold text-[#2B2B2A]">{row.label}</td>
                {roles.map((role) => {
                  const val = RBAC_MATRIX[role][row.key];
                  const badgeClass =
                    val === 'Yes'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : val === 'No'
                      ? 'bg-rose-50 text-[#760517] border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200';
                  return (
                    <td key={role} className="px-5 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badgeClass}`}
                      >
                        {val}
                      </span>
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
