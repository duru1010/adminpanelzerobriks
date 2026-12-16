// import React from 'react';
// import { Plus, Minus } from 'lucide-react';
// import {
//   AGE_OF_PROPERTY_OPTIONS,
//   FURNISHING_ITEMS,
//   PREFERRED_TENANT_OPTIONS,
// } from '../../../constants/portalOptions';

// export default function Step2SpecsLayout({
//   formData,
//   stepErrors,
//   updateField,
//   toggleArrayItem,
//   handleBuiltUpAreaChange,
//   handleAddFurnishingFromDropdown,
// }) {
//   const configs = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Custom'];
//   const overlookingOptions = [
//     'Park / Garden',
//     'Swimming Pool',
//     'Main Road',
//     'Clubhouse',
//     'City Skyline',
//   ];

//   const renderCounter = (label, field) => (
//     <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5">
//       <span className="text-xs font-semibold text-[#2B2B2A]">{label}</span>
//       <div className="flex items-center gap-2">
//         <button
//           type="button"
//           onClick={() => updateField(field, Math.max(0, Number(formData[field]) - 1))}
//           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
//         >
//           <Minus className="h-3.5 w-3.5" />
//         </button>
//         <span className="w-5 text-center text-xs font-bold text-[#760517]">
//           {formData[field]}
//         </span>
//         <button
//           type="button"
//           onClick={() => updateField(field, Number(formData[field]) + 1)}
//           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
//         >
//           <Plus className="h-3.5 w-3.5" />
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="space-y-6">
//       {/* Configuration */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Configuration <span className="text-[#760517]">*</span>
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {configs.map((cfg) => (
//             <button
//               key={cfg}
//               type="button"
//               onClick={() => updateField('configuration', cfg)}
//               className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
//                 formData.configuration === cfg
//                   ? 'border-[#760517] bg-[#760517] text-white'
//                   : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
//               }`}
//             >
//               {cfg}
//             </button>
//           ))}
//         </div>

//         {formData.configuration === 'Custom' && (
//           <div className="mt-3 max-w-xs">
//             <input
//               type="text"
//               value={formData.customConfig}
//               onChange={(e) => updateField('customConfig', e.target.value)}
//               placeholder="e.g. 1.5 BHK or Studio Loft"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//             {stepErrors.customConfig && (
//               <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.customConfig}</p>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Area Specifications */}
//       <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
//         <div className="mb-3 flex items-center justify-between">
//           <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//             Area Specifications
//           </h3>
//           <select
//             value={formData.areaUnit}
//             onChange={(e) => updateField('areaUnit', e.target.value)}
//             className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
//           >
//             <option value="sq. ft.">sq. ft.</option>
//             <option value="sq. m.">sq. m.</option>
//             <option value="sq. yd.">sq. yd.</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div>
//             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//               Carpet Area <span className="text-[#760517]">*</span>
//             </label>
//             <input
//               type="number"
//               value={formData.carpetArea}
//               onChange={(e) => updateField('carpetArea', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//             {stepErrors.carpetArea && (
//               <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.carpetArea}</p>
//             )}
//           </div>

//           <div>
//             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">Built-up Area</label>
//             <input
//               type="number"
//               value={formData.builtUpArea}
//               onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>

//           <div>
//             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//               Super Built-up (Auto 1.2×)
//             </label>
//             <input
//               type="number"
//               value={formData.superBuiltUpArea}
//               onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Room Details */}
//       <div>
//         <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Room Details & Extra Spaces
//         </h3>
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//           {renderCounter('Bedrooms', 'bedrooms')}
//           {renderCounter('Bathrooms', 'bathrooms')}
//           {renderCounter('Balconies', 'balconies')}
//         </div>

//         <div className="mt-3 flex flex-wrap gap-2">
//           {[
//             { key: 'studyRoom', label: 'Study Room' },
//             { key: 'poojaRoom', label: 'Pooja Room' },
//             { key: 'servantRoom', label: 'Servant Room' },
//             { key: 'storeRoom', label: 'Store Room' },
//           ].map((room) => (
//             <button
//               key={room.key}
//               type="button"
//               onClick={() => updateField(room.key, !formData[room.key])}
//               className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
//                 formData[room.key]
//                   ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                   : 'border-[#E8DFD1] bg-white text-[#595957]'
//               }`}
//             >
//               {formData[room.key] ? '✓ ' : '+ '}
//               {room.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Furnishing */}
//       <div className="border-t border-[#E8DFD1] pt-5">
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">Furnishing Status</label>
//         <div className="grid grid-cols-3 gap-2.5">
//           {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
//             <button
//               key={status}
//               type="button"
//               onClick={() => updateField('furnishingStatus', status)}
//               className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
//                 formData.furnishingStatus === status
//                   ? 'border-[#760517] bg-[#760517] text-white'
//                   : 'border-[#E8DFD1] bg-white text-[#595957]'
//               }`}
//             >
//               {status}
//             </button>
//           ))}
//         </div>

//         <div className="mt-3 flex flex-wrap items-center gap-2">
//           <select
//             value={formData.selectedFurnishingDropdown}
//             onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
//             className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs text-[#2B2B2A]"
//           >
//             {FURNISHING_ITEMS.map((item) => (
//               <option key={item} value={item}>
//                 {item}
//               </option>
//             ))}
//           </select>
//           <span className="text-[11px] text-[#595957]">
//             Quick-add or toggle included furnishings below:
//           </span>
//         </div>

//         <div className="mt-2.5 flex flex-wrap gap-2">
//           {FURNISHING_ITEMS.map((item) => {
//             const active = formData.furnishingItems.includes(item);
//             return (
//               <button
//                 key={item}
//                 type="button"
//                 onClick={() => toggleArrayItem('furnishingItems', item)}
//                 className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
//                   active
//                     ? 'border-[#A57F38] bg-[#A57F38]/15 text-[#760517]'
//                     : 'border-[#E8DFD1] bg-white text-[#595957]'
//                 }`}
//               >
//                 {active ? '✓ ' : ''}
//                 {item}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Age, Possession, Facing & Overlooking */}
//       <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Age of Property
//           </label>
//           <select
//             value={formData.propertyAge}
//             onChange={(e) => updateField('propertyAge', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           >
//             {AGE_OF_PROPERTY_OPTIONS.map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Available From
//           </label>
//           <input
//             type="date"
//             value={formData.availableFrom}
//             onChange={(e) => updateField('availableFrom', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           />
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Entrance Facing
//           </label>
//           <select
//             value={formData.entranceFacing}
//             onChange={(e) => updateField('entranceFacing', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           >
//             {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map((dir) => (
//               <option key={dir} value={dir}>
//                 {dir}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Overlooking & Preferred Tenants */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div>
//           <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">Overlooking</label>
//           <div className="flex flex-wrap gap-2">
//             {overlookingOptions.map((view) => {
//               const active = formData.overlooking.includes(view);
//               return (
//                 <button
//                   key={view}
//                   type="button"
//                   onClick={() => toggleArrayItem('overlooking', view)}
//                   className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
//                     active
//                       ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                       : 'border-[#E8DFD1] bg-white text-[#595957]'
//                   }`}
//                 >
//                   {view}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         <div>
//           <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//             Preferred Buyers / Tenants
//           </label>
//           <div className="flex flex-wrap gap-2">
//             {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//               const active = formData.preferredTenants.includes(tenant);
//               return (
//                 <button
//                   key={tenant}
//                   type="button"
//                   onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                   className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
//                     active
//                       ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                       : 'border-[#E8DFD1] bg-white text-[#595957]'
//                   }`}
//                 >
//                   {tenant}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Parking */}
//       <div className="border-t border-[#E8DFD1] pt-5">
//         <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Parking & EV Readiness
//         </h3>
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//           {renderCounter('Covered Car', 'coveredCarParking')}
//           {renderCounter('Covered Bike', 'coveredBikeParking')}
//           {renderCounter('Open Parking', 'openParking')}
//         </div>
//         <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
//           <input
//             type="checkbox"
//             checked={formData.evCharging}
//             onChange={(e) => updateField('evCharging', e.target.checked)}
//             className="h-4 w-4 accent-[#760517]"
//           />
//           EV Charging Point Available
//         </label>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import { Plus, Minus } from 'lucide-react';
import {
  AGE_OF_PROPERTY_OPTIONS,
  FURNISHING_ITEMS,
  PREFERRED_TENANT_OPTIONS,
} from '../../../constants/portalOptions';

export default function Step2SpecsLayout({
  formData,
  stepErrors,
  updateField,
  toggleArrayItem,
  handleBuiltUpAreaChange,
  handleAddFurnishingFromDropdown,
}) {
  const configs = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Custom'];
  const dietaryOptions = ['Veg Only', 'Non-Veg Allowed', 'No Preference'];

  const renderCounter = (label, field) => (
    <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5">
      <span className="text-xs font-semibold text-[#2B2B2A]">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => updateField(field, Math.max(0, Number(formData[field]) - 1))}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-5 text-center text-xs font-bold text-[#760517]">
          {formData[field]}
        </span>
        <button
          type="button"
          onClick={() => updateField(field, Number(formData[field]) + 1)}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Configuration <span className="text-[#760517]">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {configs.map((cfg) => (
            <button
              key={cfg}
              type="button"
              onClick={() => updateField('configuration', cfg)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                formData.configuration === cfg
                  ? 'border-[#760517] bg-[#760517] text-white'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {cfg}
            </button>
          ))}
        </div>

        {formData.configuration === 'Custom' && (
          <div className="mt-3 max-w-xs">
            <input
              type="text"
              value={formData.customConfig}
              onChange={(e) => updateField('customConfig', e.target.value)}
              placeholder="e.g. 1.5 BHK or Studio Loft"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#760517]"
            />
            {stepErrors.customConfig && (
              <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.customConfig}</p>
            )}
          </div>
        )}
      </div>

      {/* Area Specifications */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
            Area Specifications
          </h3>
          <select
            value={formData.areaUnit}
            onChange={(e) => updateField('areaUnit', e.target.value)}
            className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
          >
            <option value="sq. ft.">sq. ft.</option>
            <option value="sq. m.">sq. m.</option>
            <option value="sq. yd.">sq. yd.</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
              Carpet Area <span className="text-[#760517]">*</span>
            </label>
            <input
              type="number"
              value={formData.carpetArea}
              onChange={(e) => updateField('carpetArea', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
            />
            {stepErrors.carpetArea && (
              <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.carpetArea}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">Built-up Area</label>
            <input
              type="number"
              value={formData.builtUpArea}
              onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
              Super Built-up (Auto 1.2×)
            </label>
            <input
              type="number"
              value={formData.superBuiltUpArea}
              onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
            />
          </div>
        </div>
      </div>

      {/* Room Details */}
      <div>
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Room Details & Extra Spaces
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {renderCounter('Bedrooms', 'bedrooms')}
          {renderCounter('Bathrooms', 'bathrooms')}
          {renderCounter('Balconies', 'balconies')}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { key: 'studyRoom', label: 'Study Room' },
            { key: 'poojaRoom', label: 'Pooja Room' },
            { key: 'servantRoom', label: 'Servant Room' },
            { key: 'storeRoom', label: 'Store Room' },
          ].map((room) => (
            <button
              key={room.key}
              type="button"
              onClick={() => updateField(room.key, !formData[room.key])}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                formData[room.key]
                  ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957]'
              }`}
            >
              {formData[room.key] ? '✓ ' : '+ '}
              {room.label}
            </button>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="border-t border-[#E8DFD1] pt-5">
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">Furnishing Status</label>
        <div className="grid grid-cols-3 gap-2.5">
          {['Unfurnished', 'Semi-Furnished', 'Fully Furnished'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => updateField('furnishingStatus', status)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                formData.furnishingStatus === status
                  ? 'border-[#760517] bg-[#760517] text-white'
                  : 'border-[#E8DFD1] bg-white text-[#595957]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={formData.selectedFurnishingDropdown}
            onChange={(e) => handleAddFurnishingFromDropdown(e.target.value)}
            className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs text-[#2B2B2A]"
          >
            {FURNISHING_ITEMS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="text-[11px] text-[#595957]">
            Quick-add or toggle included furnishings below:
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-2">
          {FURNISHING_ITEMS.map((item) => {
            const active = formData.furnishingItems.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleArrayItem('furnishingItems', item)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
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

      {/* Age, Possession & Facing */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Age of Property
          </label>
          <select
            value={formData.propertyAge}
            onChange={(e) => updateField('propertyAge', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            {AGE_OF_PROPERTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Available From
          </label>
          <input
            type="date"
            value={formData.availableFrom}
            onChange={(e) => updateField('availableFrom', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Entrance Facing
          </label>
          <select
            value={formData.entranceFacing}
            onChange={(e) => updateField('entranceFacing', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map((dir) => (
              <option key={dir} value={dir}>
                {dir}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dietary Preference & Preferred Tenants */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Dietary Preference
          </label>
          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map((pref) => {
              const active = formData.dietaryPreference === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => updateField('dietaryPreference', pref)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                      : 'border-[#E8DFD1] bg-white text-[#595957]'
                  }`}
                >
                  {pref}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Preferred Buyers / Tenants
          </label>
          <div className="flex flex-wrap gap-2">
            {PREFERRED_TENANT_OPTIONS.map((tenant) => {
              const active = formData.preferredTenants.includes(tenant);
              return (
                <button
                  key={tenant}
                  type="button"
                  onClick={() => toggleArrayItem('preferredTenants', tenant)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                    active
                      ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                      : 'border-[#E8DFD1] bg-white text-[#595957]'
                  }`}
                >
                  {tenant}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Parking */}
      <div className="border-t border-[#E8DFD1] pt-5">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Parking & EV Readiness
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {renderCounter('Covered Car', 'coveredCarParking')}
          {renderCounter('Covered Bike', 'coveredBikeParking')}
          {renderCounter('Open Parking', 'openParking')}
        </div>
        <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
          <input
            type="checkbox"
            checked={formData.evCharging}
            onChange={(e) => updateField('evCharging', e.target.checked)}
            className="h-4 w-4 accent-[#760517]"
          />
          EV Charging Point Available
        </label>
      </div>
    </div>
  );
}