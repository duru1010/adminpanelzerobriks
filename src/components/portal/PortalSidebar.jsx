import React from 'react';
import { Building2 } from 'lucide-react';
import { LIST_ON_ZEROBRIKS_BENEFITS, ZEROBRIKS_STATS } from '../../constants/portalOptions';

export default function PortalSidebar() {
  return (
    <aside className="lg:col-span-4">
      <div className="sticky top-24 space-y-5">
        <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
          <div className="bg-gradient-to-br from-[#760517] via-[#760517] to-[#5A0311] p-6 text-white">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]">
              <Building2 className="h-3.5 w-3.5 text-[#A57F38]" />
              <span>ZEROBRIKS</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">List on ZEROBRIKS</h2>
            <p className="mt-1 text-xs text-[#FAF7F2]/85">
              Your digital agent. Zero brokerage.
            </p>
          </div>

          <div className="space-y-3.5 p-5">
            {LIST_ON_ZEROBRIKS_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[#E8DFD1]/70 bg-[#FAF7F2]/60 p-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#760517]/10 text-[#760517]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#2B2B2A]">{item.title}</h3>
                    <p className="mt-0.5 text-[11px] text-[#595957]">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#E8DFD1] border-t border-[#E8DFD1] bg-[#FAF7F2]">
            {ZEROBRIKS_STATS.map((stat) => (
              <div key={stat.label} className="px-2 py-4 text-center">
                <p className="text-base font-extrabold text-[#760517]">{stat.value}</p>
                <p className="mt-0.5 text-[10px] font-medium text-[#595957]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
