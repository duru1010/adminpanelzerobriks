import React from 'react';
import { Building2, CheckCircle2, Eye, ArrowLeft, LogOut, ShieldCheck } from 'lucide-react';

export default function Header({
  viewMode,
  adminSession,
  lastSaved,
  onOpenPreview,
  onNavigatePortal,
  onLogoutAdmin,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DFD1] bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div
          onClick={onNavigatePortal}
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#760517] text-white shadow-sm">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-[#760517]">
                ZEROBRIKS
              </span>
              <span className="hidden rounded-full bg-[#A57F38]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A57F38] sm:inline-block">
                Zero Brokerage
              </span>
            </div>
            <p className="text-xs text-[#595957]">
              {viewMode === 'admin'
                ? 'Admin Panel • Protected Management Console'
                : 'Your digital agent. Zero brokerage.'}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {viewMode === 'portal' && (
            <>
              <div className="hidden items-center gap-1.5 rounded-full border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#595957] md:flex">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>Saved {lastSaved}</span>
              </div>

              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs font-semibold text-[#595957] shadow-sm transition hover:border-[#A57F38] hover:text-[#760517]"
              >
                <Eye className="h-4 w-4 text-[#A57F38]" />
                <span>Live Preview</span>
              </button>
            </>
          )}

          {viewMode === 'admin' && (
            <>
              {adminSession && (
                <div className="hidden items-center gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-1.5 text-xs sm:flex">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#760517]" />
                  <span className="font-bold text-[#2B2B2A]">{adminSession.name}</span>
                  <span className="rounded-full bg-[#760517] px-2 py-0.5 text-[10px] font-bold text-white">
                    {adminSession.role}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={onNavigatePortal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs font-bold text-[#595957] shadow-sm transition hover:border-[#760517] hover:text-[#760517]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Public Portal</span>
              </button>

              {adminSession && (
                <button
                  type="button"
                  onClick={onLogoutAdmin}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#760517] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
