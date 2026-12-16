import React from 'react';
import { Wifi } from 'lucide-react';

import {
  WATER_SUPPLY_OPTIONS,
  SECURITY_OPTIONS,
  LIFESTYLE_OPTIONS,
  PET_ACCOMMODATION_OPTIONS,
} from '../../../constants/portalOptions';

const OVERLOOKING_OPTIONS = [
  'Park / Garden',
  'Swimming Pool',
  'Main Road',
  'Clubhouse',
  'City Skyline',
];

const WALKING_LOCATIONS = [
  { key: 'walkMetroKm', label: 'Metro / Transit' },
  { key: 'walkGroceryKm', label: 'Grocery / Market' },
  { key: 'walkParkKm', label: 'Park / Garden' },
  { key: 'walkHospitalKm', label: 'Hospital / Clinic' },
  { key: 'walkSchoolKm', label: 'School / College' },
  { key: 'walkBankKm', label: 'Bank / ATM' },
];

/* Format walking distance in km */
function getWalkingDistanceText(value) {
  if (value === '' || value === null || value === undefined) {
    return '';
  }

  const km = Number(value);

  if (!Number.isFinite(km) || km < 0) {
    return '';
  }

  if (km === 0) {
    return 'At the property';
  }

  return `${km} km walking distance`;
}

export default function Step4AmenitiesInsights({
  formData = {},
  updateField,
  toggleArrayItem,
  wfhScore = 0,
}) {
  // Safe array defaults
  const securityFeatures = Array.isArray(formData.securityFeatures)
    ? formData.securityFeatures
    : [];

  const lifestyleFeatures = Array.isArray(formData.lifestyleFeatures)
    ? formData.lifestyleFeatures
    : [];

  const overlooking = Array.isArray(formData.overlooking)
    ? formData.overlooking
    : [];

  const petPolicy = Array.isArray(formData.petPolicy)
    ? formData.petPolicy
    : [];

  const safeWfhScore = Math.min(
    100,
    Math.max(0, Number(wfhScore) || 0)
  );

  return (
    <div className="space-y-6">

      {/* WFH & LIVABILITY BANNER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Wifi className="h-4 w-4" />
          </div>

          <div>
            <p className="text-xs font-bold text-[#2B2B2A]">
              Work-From-Home Readiness Score
            </p>

            <p className="text-[11px] text-[#595957]">
              Calculated from power backup, study room, noise & ventilation
            </p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-extrabold text-white">
          {safeWfhScore} / 100
        </span>

      </div>

      {/* UTILITIES */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {/* Power Backup */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Power Backup
          </label>

          <select
            value={formData.powerBackup || ''}
            onChange={(e) =>
              updateField('powerBackup', e.target.value)
            }
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            <option value="">Select Power Backup</option>

            {[
              '100% Full',
              'Partial',
              'Common Areas Only',
              'None',
            ].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Water Supply */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Water Supply
          </label>

          <select
            value={formData.waterSupply || ''}
            onChange={(e) =>
              updateField('waterSupply', e.target.value)
            }
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            <option value="">Select Water Supply</option>

            {WATER_SUPPLY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* PIPED GAS */}
      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
        <input
          type="checkbox"
          checked={!!formData.pipedGas}
          onChange={(e) =>
            updateField('pipedGas', e.target.checked)
          }
          className="h-4 w-4 accent-[#760517]"
        />

        Piped Gas Connection Available
      </label>

      {/* OVERLOOKING */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Overlooking
        </label>

        <div className="flex flex-wrap gap-2">
          {OVERLOOKING_OPTIONS.map((view) => {
            const active = overlooking.includes(view);

            return (
              <button
                key={view}
                type="button"
                onClick={() =>
                  toggleArrayItem('overlooking', view)
                }
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                    : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#760517]/50'
                }`}
              >
                {active ? '✓ ' : ''}
                {view}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECURITY FEATURES */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Security Features
        </label>

        <div className="flex flex-wrap gap-2">
          {SECURITY_OPTIONS.map((item) => {
            const active = securityFeatures.includes(item);

            return (
              <button
                key={item}
                type="button"
                onClick={() =>
                  toggleArrayItem('securityFeatures', item)
                }
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#760517] bg-[#760517] text-white'
                    : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#760517]/50'
                }`}
              >
                {active ? '✓ ' : ''}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* SOCIETY & LIFESTYLE AMENITIES */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Society & Lifestyle Amenities
        </label>

        <div className="flex flex-wrap gap-2">
          {LIFESTYLE_OPTIONS.map((item) => {
            const active = lifestyleFeatures.includes(item);

            return (
              <button
                key={item}
                type="button"
                onClick={() =>
                  toggleArrayItem('lifestyleFeatures', item)
                }
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#A57F38] bg-[#A57F38]/15 text-[#760517]'
                    : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
                }`}
              >
                {active ? '✓ ' : ''}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* LIVABILITY & PET POLICY */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* Cross Ventilation */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Cross Ventilation
          </label>

          <select
            value={formData.crossVentilation || 'High'}
            onChange={(e) =>
              updateField('crossVentilation', e.target.value)
            }
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          >
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Standard">Standard</option>
          </select>
        </div>

        {/* Ambient Noise */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Ambient Noise
          </label>

          <select
            value={formData.ambientNoise || 'Quiet Residential'}
            onChange={(e) =>
              updateField('ambientNoise', e.target.value)
            }
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          >
            <option value="Quiet Residential">
              Quiet Residential
            </option>

            <option value="Moderate Street">
              Moderate Street
            </option>

            <option value="Lively Main Road">
              Lively Main Road
            </option>
          </select>
        </div>

        {/* Pet Policy */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Pet Policy
          </label>

          <select
            value={petPolicy[0] || 'Dogs & Cats Allowed'}
            onChange={(e) =>
              updateField('petPolicy', [e.target.value])
            }
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          >
            {PET_ACCOMMODATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* NEIGHBORHOOD WALKING DISTANCES */}
      <div>
        <h3 className="mb-1 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Neighborhood Walking Distances
        </h3>

        <p className="mb-3 text-[11px] text-[#77716A]">
          Enter the estimated distance in kilometers for each nearby facility.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

          {WALKING_LOCATIONS.map((item) => {
            const value = formData[item.key] ?? '';
            const description = getWalkingDistanceText(value);

            return (
              <div
                key={item.key}
                className="rounded-xl border border-[#E8DFD1] bg-white p-3"
              >
                <label className="mb-1.5 block text-[11px] font-semibold text-[#595957]">
                  {item.label}
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={value}
                  onChange={(e) =>
                    updateField(item.key, e.target.value)
                  }
                  placeholder="km (e.g. 10)"
                  className="w-full rounded-lg border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
                />

                {description && (
                  <p className="mt-2 rounded-lg bg-[#FAF7F2] px-2 py-1.5 text-[10px] font-bold text-[#760517]">
                    <span className="mr-1">🚶</span>
                    {description}
                  </p>
                )}
              </div>
            );
          })}

        </div>
      </div>

      {/* OWNER PERSONAL NOTE */}
      <div>
        <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
          Owner’s Highlight Note
        </label>

        <textarea
          rows={3}
          value={formData.ownerPersonalNote || ''}
          onChange={(e) =>
            updateField('ownerPersonalNote', e.target.value)
          }
          placeholder="Describe what makes this home special..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
        />
      </div>

    </div>
  );
}