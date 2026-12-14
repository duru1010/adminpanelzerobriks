import React from 'react';
import { Wifi } from 'lucide-react';
import {
  WATER_SUPPLY_OPTIONS,
  SECURITY_OPTIONS,
  LIFESTYLE_OPTIONS,
  PET_ACCOMMODATION_OPTIONS,
} from '../../../constants/portalOptions';

export default function Step4AmenitiesInsights({
  formData,
  updateField,
  toggleArrayItem,
  wfhScore,
}) {
  return (
    <div className="space-y-6">
      {/* WFH & Livability Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Wifi className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#2B2B2A]">Work-From-Home Readiness Score</p>
            <p className="text-[11px] text-[#595957]">
              Calculated from power backup, study room, noise & ventilation
            </p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-extrabold text-white">
          {wfhScore} / 100
        </span>
      </div>

      {/* Utilities */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Power Backup</label>
          <select
            value={formData.powerBackup}
            onChange={(e) => updateField('powerBackup', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            {['100% Full', 'Partial', 'Common Areas Only', 'None'].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Water Supply</label>
          <select
            value={formData.waterSupply}
            onChange={(e) => updateField('waterSupply', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            {WATER_SUPPLY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
        <input
          type="checkbox"
          checked={formData.pipedGas}
          onChange={(e) => updateField('pipedGas', e.target.checked)}
          className="h-4 w-4 accent-[#760517]"
        />
        Piped Gas Connection Available
      </label>

      {/* Security Features */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">Security Features</label>
        <div className="flex flex-wrap gap-2">
          {SECURITY_OPTIONS.map((item) => {
            const active = formData.securityFeatures.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem('securityFeatures', item)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#760517] bg-[#760517] text-white'
                    : 'border-[#E8DFD1] bg-white text-[#595957]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Society & Lifestyle Amenities */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Society & Lifestyle Amenities
        </label>
        <div className="flex flex-wrap gap-2">
          {LIFESTYLE_OPTIONS.map((item) => {
            const active = formData.lifestyleFeatures.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem('lifestyleFeatures', item)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#A57F38] bg-[#A57F38]/15 text-[#760517]'
                    : 'border-[#E8DFD1] bg-white text-[#595957]'
                }`}
              >
                {active ? '✓ ' : ''}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Livability & Pet Policy */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Cross Ventilation
          </label>
          <select
            value={formData.crossVentilation}
            onChange={(e) => updateField('crossVentilation', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs"
          >
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Standard">Standard</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Ambient Noise</label>
          <select
            value={formData.ambientNoise}
            onChange={(e) => updateField('ambientNoise', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs"
          >
            <option value="Quiet Residential">Quiet Residential</option>
            <option value="Moderate Street">Moderate Street</option>
            <option value="Lively Main Road">Lively Main Road</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Pet Policy</label>
          <select
            value={formData.petPolicy[0] || 'Dogs & Cats Allowed'}
            onChange={(e) => updateField('petPolicy', [e.target.value])}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs"
          >
            {PET_ACCOMMODATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Walking Times */}
      <div>
        <h3 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Neighborhood Walk Times (Minutes)
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { key: 'walkMetroMins', label: 'Metro / Transit' },
            { key: 'walkGroceryMins', label: 'Grocery / Market' },
            { key: 'walkParkMins', label: 'Park / Garden' },
            { key: 'walkHospitalMins', label: 'Hospital / Clinic' },
            { key: 'walkSchoolMins', label: 'School / College' },
            { key: 'walkBankMins', label: 'Bank / ATM' },
          ].map((item) => (
            <div key={item.key}>
              <label className="mb-1 block text-[11px] font-semibold text-[#595957]">
                {item.label}
              </label>
              <input
                type="number"
                value={formData[item.key]}
                onChange={(e) => updateField(item.key, e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Owner Personal Note */}
      <div>
        <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
          Owner’s Highlight Note
        </label>
        <textarea
          rows={3}
          value={formData.ownerPersonalNote}
          onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
          placeholder="Describe what makes this home special..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
        />
      </div>
    </div>
  );
}
