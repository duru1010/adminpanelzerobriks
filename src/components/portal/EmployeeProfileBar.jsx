import React, { useEffect, useState } from 'react';
import { UserCheck, Users, Target, MapPin, Edit3, Check } from 'lucide-react';
import { getStoredPortalSession } from '../../services/authService';

const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

export default function EmployeeProfileBar({
  session: sessionProp,
  targetCount = 15,
  completedCount = 0,
  onVisitCustomerChange,
}) {
  const session = sessionProp || getStoredPortalSession() || {};

  const employeeName =
    session.name ||
    (session.email ? session.email.split('@')[0] : 'Executive');
  const tlName = session.assignedTlName || session.assignedTlEmail || 'Unassigned TL';
  const employeeKey = session.id || session.email || 'default';

  const [customerName, setCustomerName] = useState('');
  const [editingCustomer, setEditingCustomer] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`);
      if (saved) {
        setCustomerName(saved);
        onVisitCustomerChange?.(saved);
      }
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, [employeeKey, onVisitCustomerChange]);

  const saveCustomer = (value) => {
    const clean = value.trim();
    setCustomerName(clean);
    try {
      window.sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
    } catch {
      // Ignore sessionStorage restrictions
    }
    onVisitCustomerChange?.(clean);
  };

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] px-4 py-3 text-xs shadow-xs">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#731A15] text-white">
            <UserCheck className="h-4 w-4 text-[#FAF7F2]" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9B7B34]">
              Employee
            </p>
            <p className="font-extrabold text-[#2B2B2A]">{employeeName}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1.5">
          <Users className="h-3.5 w-3.5 text-[#731A15]" />
          <span className="text-[#595957]">TL:</span>
          <span className="font-bold text-[#2B2B2A]">{tlName}</span>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1.5">
          <Target className="h-3.5 w-3.5 text-[#9B7B34]" />
          <span className="text-[#595957]">Target:</span>
          <span className="font-extrabold text-[#731A15]">
            {completedCount} / {targetCount}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <MapPin className="h-3.5 w-3.5 text-[#731A15]" />
        <span className="font-semibold text-[#595957]">Visiting Customer:</span>

        {editingCustomer || !customerName ? (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  saveCustomer(customerName);
                  setEditingCustomer(false);
                }
              }}
              placeholder="Enter customer name"
              className="w-44 rounded-lg border border-[#D9CFC1] bg-white px-2.5 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
            />
            <button
              type="button"
              onClick={() => {
                saveCustomer(customerName);
                setEditingCustomer(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#5B120F]"
            >
              <Check className="h-3 w-3" />
              <span>Save</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setEditingCustomer(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 font-bold text-[#731A15] hover:border-[#9B7B34]"
          >
            <span>{customerName}</span>
            <Edit3 className="h-3 w-3 text-[#9B7B34]" />
          </button>
        )}
      </div>
    </div>
  );
}