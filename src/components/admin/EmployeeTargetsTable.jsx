import React, { useState, useEffect, useMemo } from 'react';
import { Save, Target, TrendingUp, Hourglass } from 'lucide-react';
import {
  STORAGE_KEY_EMPLOYEE_TARGETS,
  DEFAULT_EMPLOYEE_TARGET,
  getAssignedTargetForEmployee,
  setAssignedTargetForEmployee,
  countAchievedListingsForEmployee,
} from '../../services/employeeTargetService';

export default function EmployeeTargetsTable({
  employees = [],
  listings = [],
  adminSession,
  showToast,
}) {
  const [draftTargets, setDraftTargets] = useState({});
  const [version, setVersion] = useState(0);

  const canAssignTarget =
    adminSession?.role === 'Super Admin' ||
    adminSession?.role === 'Admin' ||
    adminSession?.role === 'Team Leader' ||
    adminSession?.role === 'TL';

  useEffect(() => {
    const sync = () => setVersion((v) => v + 1);
    window.addEventListener('zerobriks:targets-updated', sync);
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY_EMPLOYEE_TARGETS) sync();
    });
    return () => {
      window.removeEventListener('zerobriks:targets-updated', sync);
    };
  }, []);

  const rows = useMemo(() => {
    void version;
    return employees.map((emp) => {
      const savedTarget = getAssignedTargetForEmployee(emp, DEFAULT_EMPLOYEE_TARGET);
      const achieved = countAchievedListingsForEmployee(emp, listings);
      const draftValue = draftTargets[emp.id] ?? String(savedTarget);
      const numericTarget = Math.max(0, Number(draftValue) || 0);
      const remaining = Math.max(0, numericTarget - achieved);
      const attainment =
        numericTarget > 0 ? Math.min(100, Math.round((achieved / numericTarget) * 100)) : 0;

      return {
        emp,
        savedTarget,
        draftValue,
        achieved,
        remaining,
        attainment,
      };
    });
  }, [employees, listings, draftTargets, version]);

  const handleSaveTarget = (emp, draftValue) => {
    if (!canAssignTarget) {
      showToast?.('Only Team Leaders or Super Admins can assign targets.', 'error');
      return;
    }
    const saved = setAssignedTargetForEmployee(emp, draftValue, adminSession);
    setDraftTargets((prev) => ({ ...prev, [emp.id]: String(saved) }));
    showToast?.(`Assigned target ${saved} to ${emp.name || emp.email}.`);
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9]">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-[#E8DFD1] bg-[#FAF7F2] text-[11px] font-bold uppercase tracking-wider text-[#595957]">
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Assigned TL</th>
            <th className="px-4 py-3">
              <span className="inline-flex items-center gap-1">
                <Target className="h-3.5 w-3.5 text-[#731A15]" />
                TL Target
              </span>
            </th>
            <th className="px-4 py-3">
              <span className="inline-flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />
                Achieved
              </span>
            </th>
            <th className="px-4 py-3">
              <span className="inline-flex items-center gap-1">
                <Hourglass className="h-3.5 w-3.5 text-[#9B7B34]" />
                Remaining
              </span>
            </th>
            <th className="px-4 py-3">Attainment</th>
            <th className="px-4 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8DFD1]">
          {rows.map(({ emp, savedTarget, draftValue, achieved, remaining, attainment }) => (
            <tr key={emp.id || emp.email} className="hover:bg-[#FAF7F2]/60">
              <td className="px-4 py-3 font-mono font-bold text-[#731A15]">{emp.id}</td>
              <td className="px-4 py-3">
                <div className="font-bold text-[#1E1E1D]">{emp.name}</div>
                <div className="text-[11px] text-[#595957]">{emp.email}</div>
              </td>
              <td className="px-4 py-3 font-medium text-[#2B2B2A]">
                {emp.assignedTlName || 'Unassigned TL'}
              </td>
              <td className="px-4 py-3">
                <input
                  type="number"
                  min={0}
                  disabled={!canAssignTarget}
                  value={draftValue}
                  onChange={(e) =>
                    setDraftTargets((prev) => ({ ...prev, [emp.id]: e.target.value }))
                  }
                  className="w-20 rounded-lg border border-[#D9CFC1] bg-white px-2.5 py-1.5 font-bold text-[#1E1E1D] outline-none focus:border-[#731A15] disabled:bg-[#FAF7F2]"
                />
              </td>
              <td className="px-4 py-3 font-extrabold text-emerald-700">{achieved}</td>
              <td className="px-4 py-3 font-extrabold text-[#731A15]">{remaining}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-20 overflow-hidden rounded-full bg-[#E8DFD1]">
                    <div
                      className="h-full rounded-full bg-[#731A15]"
                      style={{ width: `${attainment}%` }}
                    />
                  </div>
                  <span className="font-bold text-[#2B2B2A]">{attainment}%</span>
                </div>
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  disabled={!canAssignTarget || Number(draftValue) === savedTarget}
                  onClick={() => handleSaveTarget(emp, draftValue)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#5A0311] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
                  <span>Save Target</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}