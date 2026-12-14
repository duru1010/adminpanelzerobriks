import React from 'react';
import { History } from 'lucide-react';

export default function AuditLogsView({ auditLogs }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E8DFD1] bg-[#FAF7F2] px-5 py-4">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[#760517]" />
          <h3 className="text-sm font-extrabold text-[#760517]">
            Chronological Admin & Submission Audit Log
          </h3>
        </div>
        <span className="rounded-full bg-[#760517]/10 px-2.5 py-0.5 text-xs font-bold text-[#760517]">
          {auditLogs.length} Events
        </span>
      </div>

      {auditLogs.length === 0 ? (
        <div className="p-10 text-center text-xs text-[#595957]">
          No activity recorded yet. Submit a listing or perform an admin action to generate logs.
        </div>
      ) : (
        <div className="divide-y divide-[#E8DFD1]">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs"
            >
              <div>
                <span className="font-mono text-[11px] font-bold text-[#760517]">
                  {log.targetId}
                </span>
                <span className="mx-2 text-[#E8DFD1]">•</span>
                <span className="font-bold text-[#2B2B2A]">{log.action}</span>
                <p className="mt-0.5 text-[11px] text-[#595957]">{log.details}</p>
              </div>
              <div className="text-right text-[11px] text-[#595957]">
                <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 font-semibold text-[#A57F38]">
                  {log.role}
                </span>
                <p className="mt-1">{log.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
