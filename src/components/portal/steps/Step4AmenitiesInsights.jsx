// import React from 'react';
// import { Wifi } from 'lucide-react';

// import {
//   WATER_SUPPLY_OPTIONS,
//   SECURITY_OPTIONS,
//   LIFESTYLE_OPTIONS,
//   PET_ACCOMMODATION_OPTIONS,
// } from '../../../constants/portalOptions';

// const OVERLOOKING_OPTIONS = [
//   'Park / Garden',
//   'Swimming Pool',
//   'Main Road',
//   'Clubhouse',
//   'City Skyline',
// ];

// const WALKING_LOCATIONS = [
//   { key: 'walkMetroKm', label: 'Metro / Transit' },
//   { key: 'walkGroceryKm', label: 'Grocery / Market' },
//   { key: 'walkParkKm', label: 'Park / Garden' },
//   { key: 'walkHospitalKm', label: 'Hospital / Clinic' },
//   { key: 'walkSchoolKm', label: 'School / College' },
//   { key: 'walkBankKm', label: 'Bank / ATM' },
// ];

// const WALKING_DISTANCE_CHOICES = [
//   { value: '0.5', label: '500 m and 6 min walking distance' },
//   { value: '1', label: '1 km and 12 min walking distance' },
//   { value: '2', label: '2 km and 18 min walking distance' },
//   { value: '5', label: '5 km and 25 min walking distance' },
//   { value: '10', label: '10 km and 45 min walking distance' },
// ];

// export default function Step4AmenitiesInsights({
//   formData = {},
//   updateField,
//   toggleArrayItem,
//   wfhScore = 0,
// }) {
//   const securityFeatures = Array.isArray(formData.securityFeatures)
//     ? formData.securityFeatures
//     : [];

//   const lifestyleFeatures = Array.isArray(formData.lifestyleFeatures)
//     ? formData.lifestyleFeatures
//     : [];

//   const overlooking = Array.isArray(formData.overlooking)
//     ? formData.overlooking
//     : [];

//   const petPolicy = Array.isArray(formData.petPolicy)
//     ? formData.petPolicy
//     : [];

//   const safeWfhScore = Math.min(
//     100,
//     Math.max(0, Number(wfhScore) || 0)
//   );

//   return (
//     <div className="space-y-6">
//       {/* WFH & LIVABILITY BANNER */}
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
//         <div className="flex items-center gap-2.5">
//           <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
//             <Wifi className="h-4 w-4" />
//           </div>

//           <div>
//             <p className="text-xs font-bold text-[#2B2B2A]">
//               Work-From-Home Readiness Score
//             </p>

//             <p className="text-[11px] text-[#595957]">
//               Calculated from power backup, study room, noise & ventilation
//             </p>
//           </div>
//         </div>

//         <span className="rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-extrabold text-white">
//           {safeWfhScore} / 100
//         </span>
//       </div>

//       {/* UTILITIES */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         {/* Power Backup */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Power Backup
//           </label>

//           <select
//             value={formData.powerBackup || ''}
//             onChange={(e) => updateField('powerBackup', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           >
//             <option value="">Select Power Backup</option>

//             {['100% Full', 'Partial', 'Common Areas Only', 'None'].map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Water Supply */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Water Supply
//           </label>

//           <select
//             value={formData.waterSupply || ''}
//             onChange={(e) => updateField('waterSupply', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           >
//             <option value="">Select Water Supply</option>

//             {WATER_SUPPLY_OPTIONS.map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* PIPED GAS */}
//       <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
//         <input
//           type="checkbox"
//           checked={!!formData.pipedGas}
//           onChange={(e) => updateField('pipedGas', e.target.checked)}
//           className="h-4 w-4 accent-[#760517]"
//         />
//         Piped Gas Connection Available
//       </label>

//       {/* OVERLOOKING */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Overlooking
//         </label>

//         <div className="flex flex-wrap gap-2">
//           {OVERLOOKING_OPTIONS.map((view) => {
//             const active = overlooking.includes(view);

//             return (
//               <button
//                 key={view}
//                 type="button"
//                 onClick={() => toggleArrayItem('overlooking', view)}
//                 aria-pressed={active}
//                 className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
//                   active
//                     ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                     : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#760517]/50'
//                 }`}
//               >
//                 {active ? '✓ ' : ''}
//                 {view}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* SECURITY FEATURES */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Security Features
//         </label>

//         <div className="flex flex-wrap gap-2">
//           {SECURITY_OPTIONS.map((item) => {
//             const active = securityFeatures.includes(item);

//             return (
//               <button
//                 key={item}
//                 type="button"
//                 onClick={() => toggleArrayItem('securityFeatures', item)}
//                 aria-pressed={active}
//                 className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
//                   active
//                     ? 'border-[#760517] bg-[#760517] text-white'
//                     : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#760517]/50'
//                 }`}
//               >
//                 {active ? '✓ ' : ''}
//                 {item}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* SOCIETY & LIFESTYLE AMENITIES */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Society & Lifestyle Amenities
//         </label>

//         <div className="flex flex-wrap gap-2">
//           {LIFESTYLE_OPTIONS.map((item) => {
//             const active = lifestyleFeatures.includes(item);

//             return (
//               <button
//                 key={item}
//                 type="button"
//                 onClick={() => toggleArrayItem('lifestyleFeatures', item)}
//                 aria-pressed={active}
//                 className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
//                   active
//                     ? 'border-[#A57F38] bg-[#A57F38]/15 text-[#760517]'
//                     : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
//                 }`}
//               >
//                 {active ? '✓ ' : ''}
//                 {item}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* LIVABILITY & PET POLICY */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//         {/* Cross Ventilation */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Cross Ventilation
//           </label>

//           <select
//             value={formData.crossVentilation || 'High'}
//             onChange={(e) => updateField('crossVentilation', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//           >
//             <option value="High">High</option>
//             <option value="Moderate">Moderate</option>
//             <option value="Standard">Standard</option>
//           </select>
//         </div>

//         {/* Ambient Noise */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Ambient Noise
//           </label>

//           <select
//             value={formData.ambientNoise || 'Quiet Residential'}
//             onChange={(e) => updateField('ambientNoise', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//           >
//             <option value="Quiet Residential">Quiet Residential</option>
//             <option value="Moderate Street">Moderate Street</option>
//             <option value="Lively Main Road">Lively Main Road</option>
//           </select>
//         </div>

//         {/* Pet Policy */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Pet Policy
//           </label>

//           <select
//             value={petPolicy[0] || 'Dogs & Cats Allowed'}
//             onChange={(e) => updateField('petPolicy', [e.target.value])}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//           >
//             {PET_ACCOMMODATION_OPTIONS.map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* NEIGHBORHOOD WALKING DISTANCES */}
//       <div>
//         <h3 className="mb-1 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Neighborhood Walking Distances
//         </h3>

//         <p className="mb-3 text-[11px] text-[#77716A]">
//           Select a distance and walking time option for each nearby facility.
//         </p>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           {WALKING_LOCATIONS.map((item) => {
//             const currentVal = String(formData[item.key] ?? '');

//             return (
//               <div
//                 key={item.key}
//                 className="rounded-xl border border-[#E8DFD1] bg-white p-3.5"
//               >
//                 <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//                   {item.label}
//                 </label>

//                 <select
//                   value={currentVal}
//                   onChange={(e) => updateField(item.key, e.target.value)}
//                   className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2.5 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#760517] focus:bg-white"
//                 >
//                   <option value="">Select walking distance</option>
//                   {WALKING_DISTANCE_CHOICES.map((choice) => (
//                     <option key={choice.value} value={choice.value}>
//                       {choice.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* OWNER PERSONAL NOTE */}
//       <div>
//         <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//           Owner’s Highlight Note
//         </label>

//         <textarea
//           rows={3}
//           value={formData.ownerPersonalNote || ''}
//           onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
//           placeholder="Describe what makes this home special..."
//           className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
//         />
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { Wifi, Building2, Factory, Map } from 'lucide-react';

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

const WALKING_DISTANCE_CHOICES = [
  { value: '0.5', label: '500 m and 6 min walking distance' },
  { value: '1', label: '1 km and 12 min walking distance' },
  { value: '2', label: '2 km and 18 min walking distance' },
  { value: '5', label: '5 km and 25 min walking distance' },
  { value: '10', label: '10 km and 45 min walking distance' },
];

const COMMERCIAL_INFRA_OPTIONS = [
  'High-Speed Fiber / ISP Ready',
  'Central HVAC / VRF',
  'DG Power Backup',
  'CCTV & Access Control',
  'Fire Sprinklers & Hydrants',
  'Visitor Lobby / Concierge',
  'Cafeteria / Food Court Access',
  'ATM / Banking Nearby',
];

const INDUSTRIAL_COMPLIANCE_OPTIONS = [
  'MIDC / Industrial Zone Approved',
  'Pollution Board (MPCB) NOC',
  'Fire NOC & Hydrant Line',
  'Heavy Truck Turning Radius',
  '24x7 Security Gate & Weighbridge',
  'Substation / Transformer On-Site',
  'ETP / STP Ready',
];

const LAND_APPROVAL_OPTIONS = [
  '7/12 Extract Clear',
  'NA Order / Sanctioned Layout',
  'Title Search / Legal Clear',
  'Boundary Wall / Fencing',
  'Water Borewell / Canal Access',
  'Electricity Pole Nearby',
];

export default function Step4AmenitiesInsights({
  formData = {},
  updateField,
  toggleArrayItem,
  wfhScore = 0,
}) {
  const category = formData.propertyCategory || 'Residential';
  const subType = formData.propertySubType || '';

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

  const safeWfhScore = Math.min(100, Math.max(0, Number(wfhScore) || 0));

  // ---------------- COMMERCIAL ----------------
  if (category === 'Commercial') {
    const resolvedSubType = subType || 'Office Space';
    const isRetail = resolvedSubType === 'Shop' || resolvedSubType === 'Showroom';

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#760517]/10 text-[#760517]">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2B2B2A]">
                {resolvedSubType} Operations &amp; Readiness
              </p>
              <p className="text-[11px] text-[#595957]">
                {isRetail
                  ? 'Footfall visibility, frontage access, utilities & compliance'
                  : 'Power backup, connectivity, security & client access'}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E8DFD1] bg-white px-3 py-1 text-[11px] font-bold text-[#760517]">
            {resolvedSubType}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Power Backup
            </label>
            <select
              value={formData.powerBackup || ''}
              onChange={(e) => updateField('powerBackup', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              <option value="">Select Power Backup</option>
              {['100% DG Backup', 'Partial DG', 'Common Areas Only', 'None'].map(
                (opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Water Supply
            </label>
            <select
              value={formData.waterSupply || ''}
              onChange={(e) => updateField('waterSupply', e.target.value)}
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

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Operating Hours
            </label>
            <select
              value={formData.operatingHours || '24x7 Access'}
              onChange={(e) => updateField('operatingHours', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              <option value="24x7 Access">24x7 Access</option>
              <option value="Mall / Market Hours">Mall / Market Hours</option>
              <option value="8 AM - 10 PM">8 AM - 10 PM</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Commercial Infrastructure &amp; Compliance
          </label>
          <div className="flex flex-wrap gap-2">
            {COMMERCIAL_INFRA_OPTIONS.map((item) => {
              const active = lifestyleFeatures.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem('lifestyleFeatures', item)}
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

        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Security &amp; Building Controls
          </label>
          <div className="flex flex-wrap gap-2">
            {SECURITY_OPTIONS.map((item) => {
              const active = securityFeatures.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem('securityFeatures', item)}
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

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Owner / Broker Commercial Highlight Note
          </label>
          <textarea
            rows={3}
            value={formData.ownerPersonalNote || ''}
            onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
            placeholder={`Key highlights for this ${resolvedSubType.toLowerCase()} (footfall, lease terms, signage)...`}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
          />
        </div>
      </div>
    );
  }

  // ---------------- INDUSTRIAL ----------------
  if (category === 'Industrial') {
    const resolvedSubType = subType || 'Warehouse';

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#760517]/10 text-[#760517]">
              <Factory className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2B2B2A]">
                {resolvedSubType} Utilities &amp; Statutory Readiness
              </p>
              <p className="text-[11px] text-[#595957]">
                Power continuity, heavy vehicle access, NOCs &amp; safety
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E8DFD1] bg-white px-3 py-1 text-[11px] font-bold text-[#760517]">
            {resolvedSubType}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Power Backup / Continuity
            </label>
            <select
              value={formData.powerBackup || ''}
              onChange={(e) => updateField('powerBackup', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              <option value="">Select Power Backup</option>
              {[
                'Dedicated HT Line + DG',
                '100% DG Backup',
                'Partial DG',
                'Grid Only',
              ].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Water Supply
            </label>
            <select
              value={formData.waterSupply || ''}
              onChange={(e) => updateField('waterSupply', e.target.value)}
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

        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Industrial Approvals &amp; Site Infrastructure
          </label>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIAL_COMPLIANCE_OPTIONS.map((item) => {
              const active = lifestyleFeatures.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem('lifestyleFeatures', item)}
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

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Operational &amp; Logistics Note
          </label>
          <textarea
            rows={3}
            value={formData.ownerPersonalNote || ''}
            onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
            placeholder={`Highway access, crane/forklift clearance, or ${resolvedSubType.toLowerCase()} notes...`}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
          />
        </div>
      </div>
    );
  }

  // ---------------- LAND / PLOT ----------------
  if (category === 'Land / Plot') {
    const resolvedSubType = subType || 'Residential Plot';

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#760517]/10 text-[#760517]">
            </div>
            <div>
              <p className="text-xs font-bold text-[#2B2B2A]">
                {resolvedSubType} Legal &amp; Site Readiness
              </p>
              <p className="text-[11px] text-[#595957]">
                Title clarity, zoning approvals, fencing &amp; utility access
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[#E8DFD1] bg-white px-3 py-1 text-[11px] font-bold text-[#760517]">
            {resolvedSubType}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Water Source Availability
            </label>
            <select
              value={formData.waterSupply || ''}
              onChange={(e) => updateField('waterSupply', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              <option value="">Select Water Source</option>
              {WATER_SUPPLY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Title / Legal Status
            </label>
            <select
              value={formData.titleStatus || 'Clear Title'}
              onChange={(e) => updateField('titleStatus', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              <option value="Clear Title">Clear Title</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Leasehold">Leasehold</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Approvals &amp; Plot Features
          </label>
          <div className="flex flex-wrap gap-2">
            {LAND_APPROVAL_OPTIONS.map((item) => {
              const active = lifestyleFeatures.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleArrayItem('lifestyleFeatures', item)}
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

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Land / Survey Highlight Note
          </label>
          <textarea
            rows={3}
            value={formData.ownerPersonalNote || ''}
            onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
            placeholder={`Survey/gat notes, frontage, or development potential for this ${resolvedSubType.toLowerCase()}...`}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
          />
        </div>
      </div>
    );
  }

  // ---------------- RESIDENTIAL (kept as-is) ----------------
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
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Power Backup
          </label>

          <select
            value={formData.powerBackup || ''}
            onChange={(e) => updateField('powerBackup', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            <option value="">Select Power Backup</option>

            {['100% Full', 'Partial', 'Common Areas Only', 'None'].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Water Supply
          </label>

          <select
            value={formData.waterSupply || ''}
            onChange={(e) => updateField('waterSupply', e.target.value)}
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
          onChange={(e) => updateField('pipedGas', e.target.checked)}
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
                onClick={() => toggleArrayItem('overlooking', view)}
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
                onClick={() => toggleArrayItem('securityFeatures', item)}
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
                onClick={() => toggleArrayItem('lifestyleFeatures', item)}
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
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Cross Ventilation
          </label>

          <select
            value={formData.crossVentilation || 'High'}
            onChange={(e) => updateField('crossVentilation', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          >
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Standard">Standard</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Ambient Noise
          </label>

          <select
            value={formData.ambientNoise || 'Quiet Residential'}
            onChange={(e) => updateField('ambientNoise', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          >
            <option value="Quiet Residential">Quiet Residential</option>
            <option value="Moderate Street">Moderate Street</option>
            <option value="Lively Main Road">Lively Main Road</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Pet Policy
          </label>

          <select
            value={petPolicy[0] || 'Dogs & Cats Allowed'}
            onChange={(e) => updateField('petPolicy', [e.target.value])}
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
          Select a distance and walking time option for each nearby facility.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WALKING_LOCATIONS.map((item) => {
            const currentVal = String(formData[item.key] ?? '');

            return (
              <div
                key={item.key}
                className="rounded-xl border border-[#E8DFD1] bg-white p-3.5"
              >
                <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                  {item.label}
                </label>

                <select
                  value={currentVal}
                  onChange={(e) => updateField(item.key, e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2.5 text-xs font-medium text-[#2B2B2A] outline-none transition focus:border-[#760517] focus:bg-white"
                >
                  <option value="">Select walking distance</option>
                  {WALKING_DISTANCE_CHOICES.map((choice) => (
                    <option key={choice.value} value={choice.value}>
                      {choice.label}
                    </option>
                  ))}
                </select>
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
          onChange={(e) => updateField('ownerPersonalNote', e.target.value)}
          placeholder="Describe what makes this home special..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
        />
      </div>
    </div>
  );
}