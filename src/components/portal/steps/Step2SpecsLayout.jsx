// // import React, { useState, useRef, useEffect } from 'react';
// // import { Plus, Minus, ChevronDown, Check } from 'lucide-react';
// // import {
// //   AGE_OF_PROPERTY_OPTIONS,
// //   FURNISHING_ITEMS,
// //   PREFERRED_TENANT_OPTIONS,
// // } from '../../../constants/portalOptions';

// // const FURNISHING_STATUS_OPTIONS = [
// //   'Unfurnished',
// //   'Semi-Furnished',
// //   'Fully Furnished',
// // ];

// // const SEMI_FURNISHED_ITEMS = [
// //   'Modular Kitchen',
// //   'Wardrobes',
// //   'Geysers',
// //   'Water Purifier (RO)',
// // ];

// // const getFurnishingItemsByStatus = (status) => {
// //   if (status === 'Unfurnished') return [];
// //   if (status === 'Semi-Furnished') {
// //     return FURNISHING_ITEMS.filter((item) =>
// //       SEMI_FURNISHED_ITEMS.includes(item)
// //     );
// //   }
// //   if (status === 'Fully Furnished') {
// //     return [...FURNISHING_ITEMS];
// //   }
// //   return [];
// // };

// // const CONFIG_ROOM_DEFAULTS = {
// //   '1 RK': {
// //     bedrooms: 1,
// //     bathrooms: 1,
// //     balconies: 0,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// //   '1 BHK': {
// //     bedrooms: 1,
// //     bathrooms: 1,
// //     balconies: 1,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// //   '2 BHK': {
// //     bedrooms: 2,
// //     bathrooms: 2,
// //     balconies: 1,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// //   '3 BHK': {
// //     bedrooms: 3,
// //     bathrooms: 3,
// //     balconies: 2,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// //   '4 BHK': {
// //     bedrooms: 4,
// //     bathrooms: 4,
// //     balconies: 2,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// //   '4+ BHK': {
// //     bedrooms: 5,
// //     bathrooms: 5,
// //     balconies: 3,
// //     studyRoom: false,
// //     poojaRoom: false,
// //     servantRoom: false,
// //     storeRoom: false,
// //   },
// // };

// // export default function Step2SpecsLayout({
// //   formData,
// //   stepErrors,
// //   updateField,
// //   toggleArrayItem,
// //   handleBuiltUpAreaChange,
// // }) {
// //   const [isFurnishingStatusOpen, setIsFurnishingStatusOpen] = useState(false);
// //   const [isFurnishingItemsOpen, setIsFurnishingItemsOpen] = useState(false);
// //   const [isTenantDropdownOpen, setIsTenantDropdownOpen] = useState(false);

// //   const furnishingStatusRef = useRef(null);
// //   const furnishingItemsRef = useRef(null);
// //   const tenantDropdownRef = useRef(null);

// //   const configs = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Custom'];
// //   const dietaryOptions = ['Veg Only', 'Non-Veg Allowed', 'No Preference'];

// //   const activeConfigLabel =
// //     formData.configuration === 'Custom'
// //       ? formData.customConfig?.trim() || 'Custom'
// //       : formData.configuration;

// //   const handleConfigChange = (cfg) => {
// //     updateField('configuration', cfg);

// //     const preset = CONFIG_ROOM_DEFAULTS[cfg];
// //     if (preset) {
// //       Object.entries(preset).forEach(([field, value]) => {
// //         updateField(field, value);
// //       });
// //     }
// //   };

// //   const handleCustomConfigChange = (val) => {
// //     updateField('customConfig', val);

// //     const match = val.match(/(\d+(\.\d+)?)/);
// //     if (match) {
// //       const parsed = parseFloat(match[1]);
// //       if (!Number.isNaN(parsed)) {
// //         updateField('bedrooms', Math.floor(parsed));
// //         updateField('studyRoom', parsed % 1 !== 0);
// //       }
// //     }
// //   };

// //   const handleFurnishingStatusChange = (status) => {
// //     updateField('furnishingStatus', status);
// //     updateField('furnishingItems', getFurnishingItemsByStatus(status));
// //     setIsFurnishingStatusOpen(false);
// //   };

// //   // Close custom dropdowns when clicking outside
// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (
// //         furnishingStatusRef.current &&
// //         !furnishingStatusRef.current.contains(event.target)
// //       ) {
// //         setIsFurnishingStatusOpen(false);
// //       }

// //       if (
// //         furnishingItemsRef.current &&
// //         !furnishingItemsRef.current.contains(event.target)
// //       ) {
// //         setIsFurnishingItemsOpen(false);
// //       }

// //       if (
// //         tenantDropdownRef.current &&
// //         !tenantDropdownRef.current.contains(event.target)
// //       ) {
// //         setIsTenantDropdownOpen(false);
// //       }
// //     };

// //     document.addEventListener('mousedown', handleClickOutside);
// //     return () => {
// //       document.removeEventListener('mousedown', handleClickOutside);
// //     };
// //   }, []);

// //   const renderCounter = (label, field) => (
// //     <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5">
// //       <span className="text-xs font-semibold text-[#2B2B2A]">{label}</span>
// //       <div className="flex items-center gap-2">
// //         <button
// //           type="button"
// //           onClick={() => updateField(field, Math.max(0, Number(formData[field]) - 1))}
// //           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
// //         >
// //           <Minus className="h-3.5 w-3.5" />
// //         </button>
// //         <span className="w-5 text-center text-xs font-bold text-[#760517]">
// //           {formData[field]}
// //         </span>
// //         <button
// //           type="button"
// //           onClick={() => updateField(field, Number(formData[field]) + 1)}
// //           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
// //         >
// //           <Plus className="h-3.5 w-3.5" />
// //         </button>
// //       </div>
// //     </div>
// //   );

// //   return (
// //     <div className="space-y-6">
// //       {/* Configuration */}
// //       <div>
// //         <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
// //           <label className="block text-xs font-bold text-[#2B2B2A]">
// //             Configuration <span className="text-[#760517]">*</span>
// //           </label>
// //           {activeConfigLabel && (
// //             <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
// //               Room Configuration: {activeConfigLabel}
// //             </span>
// //           )}
// //         </div>

// //         <div className="flex flex-wrap gap-2">
// //           {configs.map((cfg) => (
// //             <button
// //               key={cfg}
// //               type="button"
// //               onClick={() => handleConfigChange(cfg)}
// //               className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
// //                 formData.configuration === cfg
// //                   ? 'border-[#760517] bg-[#760517] text-white'
// //                   : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
// //               }`}
// //             >
// //               {cfg}
// //             </button>
// //           ))}
// //         </div>

// //         {formData.configuration === 'Custom' && (
// //           <div className="mt-3 max-w-xs">
// //             <input
// //               type="text"
// //               value={formData.customConfig || ''}
// //               onChange={(e) => handleCustomConfigChange(e.target.value)}
// //               placeholder="e.g. 2.5 BHK, 1.5 BHK or Studio Loft"
// //               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#760517]"
// //             />
// //             {formData.customConfig?.trim() && (
// //               <p className="mt-1.5 text-[11px] font-semibold text-[#760517]">
// //                 Added Custom Room Configuration: {formData.customConfig}
// //               </p>
// //             )}
// //             {stepErrors.customConfig && (
// //               <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.customConfig}</p>
// //             )}
// //           </div>
// //         )}
// //       </div>

// //       {/* Area Specifications */}
// //       <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
// //         <div className="mb-3 flex items-center justify-between">
// //           <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
// //             Area Specifications
// //           </h3>
// //           <select
// //             value={formData.areaUnit}
// //             onChange={(e) => updateField('areaUnit', e.target.value)}
// //             className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
// //           >
// //             <option value="sq. ft.">sq. ft.</option>
// //             <option value="sq. m.">sq. m.</option>
// //             <option value="sq. yd.">sq. yd.</option>
// //           </select>
// //         </div>

// //         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
// //           <div>
// //             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
// //               Carpet Area <span className="text-[#760517]">*</span>
// //             </label>
// //             <input
// //               type="number"
// //               value={formData.carpetArea}
// //               onChange={(e) => updateField('carpetArea', e.target.value)}
// //               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
// //             />
// //             {stepErrors.carpetArea && (
// //               <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.carpetArea}</p>
// //             )}
// //           </div>

// //           <div>
// //             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">Built-up Area</label>
// //             <input
// //               type="number"
// //               value={formData.builtUpArea}
// //               onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
// //               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
// //             />
// //           </div>

// //           <div>
// //             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
// //               Super Built-up (Auto 1.2×)
// //             </label>
// //             <input
// //               type="number"
// //               value={formData.superBuiltUpArea}
// //               onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
// //               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Room Details */}
// //       <div>
// //         <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
// //           <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
// //             Room Details & Extra Spaces
// //           </h3>
// //           {activeConfigLabel && (
// //             <span className="text-[11px] font-bold text-[#760517]">
// //               Configuration: {activeConfigLabel}
// //             </span>
// //           )}
// //         </div>

// //         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// //           {renderCounter('Bedrooms', 'bedrooms')}
// //           {renderCounter('Bathrooms', 'bathrooms')}
// //           {renderCounter('Balconies', 'balconies')}
// //         </div>

// //         <div className="mt-3 flex flex-wrap gap-2">
// //           {[
// //             { key: 'studyRoom', label: 'Study Room' },
// //             { key: 'poojaRoom', label: 'Pooja Room' },
// //             { key: 'servantRoom', label: 'Servant Room' },
// //             { key: 'storeRoom', label: 'Store Room' },
// //           ].map((room) => (
// //             <button
// //               key={room.key}
// //               type="button"
// //               onClick={() => updateField(room.key, !formData[room.key])}
// //               className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
// //                 formData[room.key]
// //                   ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
// //                   : 'border-[#E8DFD1] bg-white text-[#595957]'
// //               }`}
// //             >
// //               {formData[room.key] ? '✓ ' : '+ '}
// //               {room.label}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Furnishing */}
// //       <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-2">
// //         {/* Furnishing Status Custom Dropdown */}
// //         <div ref={furnishingStatusRef} className="relative">
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Furnishing Status
// //           </label>

// //           <button
// //             type="button"
// //             aria-haspopup="listbox"
// //             aria-expanded={isFurnishingStatusOpen}
// //             onClick={() => setIsFurnishingStatusOpen((prev) => !prev)}
// //             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
// //               isFurnishingStatusOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
// //             }`}
// //           >
// //             <span
// //               className={
// //                 formData.furnishingStatus ? 'text-[#2B2B2A]' : 'text-[#8C8275]'
// //               }
// //             >
// //               {formData.furnishingStatus || 'Select furnishing status'}
// //             </span>

// //             <ChevronDown
// //               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
// //                 isFurnishingStatusOpen ? 'rotate-180 text-[#760517]' : ''
// //               }`}
// //             />
// //           </button>

// //           {isFurnishingStatusOpen && (
// //             <ul
// //               role="listbox"
// //               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
// //             >
// //               {FURNISHING_STATUS_OPTIONS.map((status) => {
// //                 const isSelected = formData.furnishingStatus === status;
// //                 return (
// //                   <li key={status} role="option" aria-selected={isSelected}>
// //                     <button
// //                       type="button"
// //                       onClick={() => handleFurnishingStatusChange(status)}
// //                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
// //                         isSelected
// //                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
// //                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
// //                       }`}
// //                     >
// //                       <span>{status}</span>
// //                       {isSelected && <Check className="h-3.5 w-3.5 text-[#760517]" />}
// //                     </button>
// //                   </li>
// //                 );
// //               })}
// //             </ul>
// //           )}
// //         </div>

// //         {/* Included Furnishings Multi-Select Dropdown */}
// //         <div ref={furnishingItemsRef} className="relative">
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Included Furnishings
// //           </label>

// //           <button
// //             type="button"
// //             aria-haspopup="listbox"
// //             aria-expanded={isFurnishingItemsOpen}
// //             onClick={() => setIsFurnishingItemsOpen((prev) => !prev)}
// //             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
// //               isFurnishingItemsOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
// //             }`}
// //           >
// //             <span
// //               className={
// //                 formData.furnishingItems?.length > 0
// //                   ? 'truncate text-[#2B2B2A]'
// //                   : 'text-[#8C8275]'
// //               }
// //             >
// //               {formData.furnishingItems?.length > 0
// //                 ? formData.furnishingItems.join(', ')
// //                 : 'Select included furnishings'}
// //             </span>

// //             <ChevronDown
// //               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
// //                 isFurnishingItemsOpen ? 'rotate-180 text-[#760517]' : ''
// //               }`}
// //             />
// //           </button>

// //           {isFurnishingItemsOpen && (
// //             <ul
// //               role="listbox"
// //               aria-multiselectable="true"
// //               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
// //             >
// //               {FURNISHING_ITEMS.map((item) => {
// //                 const active = formData.furnishingItems.includes(item);
// //                 return (
// //                   <li key={item} role="option" aria-selected={active}>
// //                     <button
// //                       type="button"
// //                       onClick={() => toggleArrayItem('furnishingItems', item)}
// //                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
// //                         active
// //                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
// //                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
// //                       }`}
// //                     >
// //                       <span>{item}</span>
// //                       {active && <Check className="h-3.5 w-3.5 text-[#760517]" />}
// //                     </button>
// //                   </li>
// //                 );
// //               })}
// //             </ul>
// //           )}
// //         </div>
// //       </div>

// //       {/* Age, Possession & Facing */}
// //       <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
// //         <div>
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Age of Property
// //           </label>
// //           <select
// //             value={formData.propertyAge}
// //             onChange={(e) => updateField('propertyAge', e.target.value)}
// //             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
// //           >
// //             {AGE_OF_PROPERTY_OPTIONS.map((opt) => (
// //               <option key={opt} value={opt}>
// //                 {opt}
// //               </option>
// //             ))}
// //           </select>
// //         </div>

// //         <div>
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Available From
// //           </label>
// //           <input
// //             type="date"
// //             value={formData.availableFrom}
// //             onChange={(e) => updateField('availableFrom', e.target.value)}
// //             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
// //           />
// //         </div>

// //         <div>
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Entrance Facing
// //           </label>
// //           <select
// //             value={formData.entranceFacing}
// //             onChange={(e) => updateField('entranceFacing', e.target.value)}
// //             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
// //           >
// //             {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map((dir) => (
// //               <option key={dir} value={dir}>
// //                 {dir}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //       </div>

// //       {/* Dietary Preference & Preferred Tenants */}
// //       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //         <div>
// //           <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
// //             Dietary Preference
// //           </label>
// //           <div className="flex flex-wrap gap-2">
// //             {dietaryOptions.map((pref) => {
// //               const active = formData.dietaryPreference === pref;
// //               return (
// //                 <button
// //                   key={pref}
// //                   type="button"
// //                   onClick={() => updateField('dietaryPreference', pref)}
// //                   className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
// //                     active
// //                       ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
// //                       : 'border-[#E8DFD1] bg-white text-[#595957]'
// //                   }`}
// //                 >
// //                   {pref}
// //                 </button>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         {/* Preferred Buyers / Tenants Multi-Select Dropdown */}
// //         <div ref={tenantDropdownRef} className="relative">
// //           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
// //             Preferred Buyers / Tenants
// //           </label>

// //           <button
// //             type="button"
// //             aria-haspopup="listbox"
// //             aria-expanded={isTenantDropdownOpen}
// //             onClick={() => setIsTenantDropdownOpen((prev) => !prev)}
// //             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
// //               isTenantDropdownOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
// //             }`}
// //           >
// //             <span
// //               className={
// //                 formData.preferredTenants?.length > 0
// //                   ? 'truncate text-[#2B2B2A]'
// //                   : 'text-[#8C8275]'
// //               }
// //             >
// //               {formData.preferredTenants?.length > 0
// //                 ? formData.preferredTenants.join(', ')
// //                 : 'Select preferred buyers / tenants'}
// //             </span>

// //             <ChevronDown
// //               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
// //                 isTenantDropdownOpen ? 'rotate-180 text-[#760517]' : ''
// //               }`}
// //             />
// //           </button>

// //           {isTenantDropdownOpen && (
// //             <ul
// //               role="listbox"
// //               aria-multiselectable="true"
// //               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
// //             >
// //               {PREFERRED_TENANT_OPTIONS.map((tenant) => {
// //                 const active = formData.preferredTenants.includes(tenant);
// //                 return (
// //                   <li key={tenant} role="option" aria-selected={active}>
// //                     <button
// //                       type="button"
// //                       onClick={() => toggleArrayItem('preferredTenants', tenant)}
// //                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
// //                         active
// //                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
// //                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
// //                       }`}
// //                     >
// //                       <span>{tenant}</span>
// //                       {active && <Check className="h-3.5 w-3.5 text-[#760517]" />}
// //                     </button>
// //                   </li>
// //                 );
// //               })}
// //             </ul>
// //           )}
// //         </div>
// //       </div>

// //       {/* Parking */}
// //       <div className="border-t border-[#E8DFD1] pt-5">
// //         <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
// //           Parking & EV Readiness
// //         </h3>
// //         <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// //           {renderCounter('Covered Car', 'coveredCarParking')}
// //           {renderCounter('Covered Bike', 'coveredBikeParking')}
// //           {renderCounter('Open Parking', 'openParking')}
// //         </div>
// //         <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
// //           <input
// //             type="checkbox"
// //             checked={formData.evCharging}
// //             onChange={(e) => updateField('evCharging', e.target.checked)}
// //             className="h-4 w-4 accent-[#760517]"
// //           />
// //           EV Charging Point Available
// //         </label>
// //       </div>
// //     </div>
// //   );
// // }



// import React, { useState, useRef, useEffect } from 'react';
// import { Plus, Minus, ChevronDown, Check } from 'lucide-react';
// import {
//   AGE_OF_PROPERTY_OPTIONS,
//   FURNISHING_ITEMS,
//   PREFERRED_TENANT_OPTIONS,
// } from '../../../constants/portalOptions';

// const FURNISHING_STATUS_OPTIONS = [
//   'Unfurnished',
//   'Semi-Furnished',
//   'Fully Furnished',
// ];

// const COMMERCIAL_FITOUT_OPTIONS = [
//   'Bare Shell',
//   'Warm Shell',
//   'Furnished',
// ];

// const COMMERCIAL_FEATURES = [
//   'Reception / Waiting Area',
//   'Pantry / Cafeteria',
//   'Conference Room',
//   'Server Room',
//   'Central AC',
//   'DG Power Backup',
//   'Fire Safety / Sprinklers',
//   'Lift / Goods Lift',
// ];

// const INDUSTRIAL_FLOOR_TYPES = [
//   'VDF Concrete',
//   'Epoxy Coated',
//   'Trimix Flooring',
//   'RCC Heavy Duty',
// ];

// const LAND_ZONING_OPTIONS = [
//   'NA Residential',
//   'NA Commercial',
//   'NA Industrial',
//   'Agricultural',
//   'Green Zone / R-Zone',
// ];

// const SEMI_FURNISHED_ITEMS = [
//   'Modular Kitchen',
//   'Wardrobes',
//   'Geysers',
//   'Water Purifier (RO)',
// ];

// const getFurnishingItemsByStatus = (status) => {
//   if (status === 'Unfurnished') return [];
//   if (status === 'Semi-Furnished') {
//     return FURNISHING_ITEMS.filter((item) =>
//       SEMI_FURNISHED_ITEMS.includes(item)
//     );
//   }
//   if (status === 'Fully Furnished') {
//     return [...FURNISHING_ITEMS];
//   }
//   return [];
// };

// const CONFIG_ROOM_DEFAULTS = {
//   '1 RK': {
//     bedrooms: 1,
//     bathrooms: 1,
//     balconies: 0,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
//   '1 BHK': {
//     bedrooms: 1,
//     bathrooms: 1,
//     balconies: 1,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
//   '2 BHK': {
//     bedrooms: 2,
//     bathrooms: 2,
//     balconies: 1,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
//   '3 BHK': {
//     bedrooms: 3,
//     bathrooms: 3,
//     balconies: 2,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
//   '4 BHK': {
//     bedrooms: 4,
//     bathrooms: 4,
//     balconies: 2,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
//   '4+ BHK': {
//     bedrooms: 5,
//     bathrooms: 5,
//     balconies: 3,
//     studyRoom: false,
//     poojaRoom: false,
//     servantRoom: false,
//     storeRoom: false,
//   },
// };

// export default function Step2SpecsLayout({
//   formData,
//   stepErrors = {},
//   updateField,
//   toggleArrayItem,
//   handleBuiltUpAreaChange,
// }) {
//   const [isFurnishingStatusOpen, setIsFurnishingStatusOpen] = useState(false);
//   const [isFurnishingItemsOpen, setIsFurnishingItemsOpen] = useState(false);
//   const [isTenantDropdownOpen, setIsTenantDropdownOpen] = useState(false);

//   const furnishingStatusRef = useRef(null);
//   const furnishingItemsRef = useRef(null);
//   const tenantDropdownRef = useRef(null);

//   const propertyCategory = formData.propertyCategory || 'Residential';
//   const configs = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Custom'];
//   const dietaryOptions = ['Veg Only', 'Non-Veg Allowed', 'No Preference'];

//   const activeConfigLabel =
//     formData.configuration === 'Custom'
//       ? formData.customConfig?.trim() || 'Custom'
//       : formData.configuration;

//   const handleConfigChange = (cfg) => {
//     updateField('configuration', cfg);

//     const preset = CONFIG_ROOM_DEFAULTS[cfg];
//     if (preset) {
//       Object.entries(preset).forEach(([field, value]) => {
//         updateField(field, value);
//       });
//     }
//   };

//   const handleCustomConfigChange = (val) => {
//     updateField('customConfig', val);

//     const match = val.match(/(\d+(\.\d+)?)/);
//     if (match) {
//       const parsed = parseFloat(match[1]);
//       if (!Number.isNaN(parsed)) {
//         updateField('bedrooms', Math.floor(parsed));
//         updateField('studyRoom', parsed % 1 !== 0);
//       }
//     }
//   };

//   const handleFurnishingStatusChange = (status) => {
//     updateField('furnishingStatus', status);
//     updateField('furnishingItems', getFurnishingItemsByStatus(status));
//     setIsFurnishingStatusOpen(false);
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         furnishingStatusRef.current &&
//         !furnishingStatusRef.current.contains(event.target)
//       ) {
//         setIsFurnishingStatusOpen(false);
//       }

//       if (
//         furnishingItemsRef.current &&
//         !furnishingItemsRef.current.contains(event.target)
//       ) {
//         setIsFurnishingItemsOpen(false);
//       }

//       if (
//         tenantDropdownRef.current &&
//         !tenantDropdownRef.current.contains(event.target)
//       ) {
//         setIsTenantDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const renderCounter = (label, field) => (
//     <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5">
//       <span className="text-xs font-semibold text-[#2B2B2A]">{label}</span>
//       <div className="flex items-center gap-2">
//         <button
//           type="button"
//           onClick={() =>
//             updateField(field, Math.max(0, Number(formData[field] || 0) - 1))
//           }
//           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
//         >
//           <Minus className="h-3.5 w-3.5" />
//         </button>
//         <span className="w-5 text-center text-xs font-bold text-[#760517]">
//           {Number(formData[field] || 0)}
//         </span>
//         <button
//           type="button"
//           onClick={() =>
//             updateField(field, Number(formData[field] || 0) + 1)
//           }
//           className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
//         >
//           <Plus className="h-3.5 w-3.5" />
//         </button>
//       </div>
//     </div>
//   );

//   const renderAreaBox = (showCarpet = true) => (
//     <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
//       <div className="mb-3 flex items-center justify-between">
//         <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Area Specifications
//         </h3>
//         <select
//           value={formData.areaUnit || 'sq. ft.'}
//           onChange={(e) => updateField('areaUnit', e.target.value)}
//           className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
//         >
//           <option value="sq. ft.">sq. ft.</option>
//           <option value="sq. m.">sq. m.</option>
//           <option value="sq. yd.">sq. yd.</option>
//         </select>
//       </div>

//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//         {showCarpet && (
//           <div>
//             <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//               Carpet Area <span className="text-[#760517]">*</span>
//             </label>
//             <input
//               type="number"
//               value={formData.carpetArea || ''}
//               onChange={(e) => updateField('carpetArea', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//             {stepErrors.carpetArea && (
//               <p className="mt-1 text-[11px] text-[#760517]">
//                 {stepErrors.carpetArea}
//               </p>
//             )}
//           </div>
//         )}

//         <div>
//           <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//             Built-up Area {!showCarpet && <span className="text-[#760517]">*</span>}
//           </label>
//           <input
//             type="number"
//             value={formData.builtUpArea || ''}
//             onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//           />
//           {!showCarpet && stepErrors.builtUpArea && (
//             <p className="mt-1 text-[11px] text-[#760517]">
//               {stepErrors.builtUpArea}
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//             Super Built-up (Auto 1.2×)
//           </label>
//           <input
//             type="number"
//             value={formData.superBuiltUpArea || ''}
//             onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//           />
//         </div>
//       </div>
//     </div>
//   );

//   const renderParkingBox = () => (
//     <div className="border-t border-[#E8DFD1] pt-5">
//       <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//         Parking &amp; EV Readiness
//       </h3>
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//         {renderCounter('Covered Car', 'coveredCarParking')}
//         {renderCounter('Covered Bike', 'coveredBikeParking')}
//         {renderCounter('Open Parking', 'openParking')}
//       </div>
//       <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
//         <input
//           type="checkbox"
//           checked={Boolean(formData.evCharging)}
//           onChange={(e) => updateField('evCharging', e.target.checked)}
//           className="h-4 w-4 accent-[#760517]"
//         />
//         EV Charging Point Available
//       </label>
//     </div>
//   );

//   // ---------------- COMMERCIAL ----------------
//   if (propertyCategory === 'Commercial') {
//     const selectedFeatures = Array.isArray(formData.commercialFeatures)
//       ? formData.commercialFeatures
//       : [];

//     return (
//       <div className="space-y-6">
//         <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-3">
//           <div>
//             <h3 className="text-sm font-extrabold text-[#1E1E1D]">
//               Commercial Layout &amp; Fit-Out
//             </h3>
//             <p className="text-xs text-[#595957]">
//               Cabins, workstations, frontage &amp; commercial facilities
//             </p>
//           </div>
//           <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
//             {formData.propertySubType || 'Commercial'}
//           </span>
//         </div>

//         {renderAreaBox(true)}

//         <div>
//           <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//             Workspace &amp; Washroom Counts
//           </h3>
//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//             {renderCounter('Cabins', 'cabins')}
//             {renderCounter('Workstations', 'workstations')}
//             {renderCounter('Washrooms', 'washrooms')}
//           </div>

//           <div className="mt-3 flex flex-wrap gap-2">
//             {COMMERCIAL_FEATURES.map((feat) => {
//               const active = selectedFeatures.includes(feat);
//               return (
//                 <button
//                   key={feat}
//                   type="button"
//                   onClick={() => toggleArrayItem('commercialFeatures', feat)}
//                   className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
//                     active
//                       ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                       : 'border-[#E8DFD1] bg-white text-[#595957]'
//                   }`}
//                 >
//                   {active ? '✓ ' : '+ '}
//                   {feat}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Fit-Out / Furnishing
//             </label>
//             <select
//               value={formData.furnishingStatus || 'Bare Shell'}
//               onChange={(e) => updateField('furnishingStatus', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             >
//               {COMMERCIAL_FITOUT_OPTIONS.map((opt) => (
//                 <option key={opt} value={opt}>
//                   {opt}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Frontage Width (ft)
//             </label>
//             <input
//               type="number"
//               value={formData.frontageWidth || ''}
//               onChange={(e) => updateField('frontageWidth', e.target.value)}
//               placeholder="e.g. 24"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Entrance Facing
//             </label>
//             <select
//               value={formData.entranceFacing || 'East'}
//               onChange={(e) => updateField('entranceFacing', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             >
//               {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map(
//                 (dir) => (
//                   <option key={dir} value={dir}>
//                     {dir}
//                   </option>
//                 )
//               )}
//             </select>
//           </div>
//         </div>

//         {renderParkingBox()}
//       </div>
//     );
//   }

//   // ---------------- INDUSTRIAL ----------------
//   if (propertyCategory === 'Industrial') {
//     return (
//       <div className="space-y-6">
//         <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-3">
//           <div>
//             <h3 className="text-sm font-extrabold text-[#1E1E1D]">
//               Industrial Shed &amp; Operations Specs
//             </h3>
//             <p className="text-xs text-[#595957]">
//               Clear height, power load, loading bays &amp; industrial flooring
//             </p>
//           </div>
//           <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
//             {formData.propertySubType || 'Industrial'}
//           </span>
//         </div>

//         {renderAreaBox(false)}

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Plot / Land Area
//             </label>
//             <input
//               type="number"
//               value={formData.plotArea || ''}
//               onChange={(e) => updateField('plotArea', e.target.value)}
//               placeholder="e.g. 10000"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Clear Shed Height (ft)
//             </label>
//             <input
//               type="number"
//               value={formData.clearHeight || ''}
//               onChange={(e) => updateField('clearHeight', e.target.value)}
//               placeholder="e.g. 30"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Power Sanction (kVA / HP)
//             </label>
//             <input
//               type="text"
//               value={formData.powerLoad || ''}
//               onChange={(e) => updateField('powerLoad', e.target.value)}
//               placeholder="e.g. 150 HP"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//           {renderCounter('Loading / Dock Bays', 'loadingBays')}

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Flooring Specification
//             </label>
//             <select
//               value={formData.flooringType || INDUSTRIAL_FLOOR_TYPES[0]}
//               onChange={(e) => updateField('flooringType', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             >
//               {INDUSTRIAL_FLOOR_TYPES.map((floor) => (
//                 <option key={floor} value={floor}>
//                   {floor}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {renderParkingBox()}
//       </div>
//     );
//   }

//   // ---------------- LAND / PLOT ----------------
//   if (propertyCategory === 'Land / Plot') {
//     return (
//       <div className="space-y-6">
//         <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-3">
//           <div>
//             <h3 className="text-sm font-extrabold text-[#1E1E1D]">
//               Land / Plot Dimensions &amp; Zoning
//             </h3>
//             <p className="text-xs text-[#595957]">
//               Plot area, frontage, road width &amp; NA/zoning status
//             </p>
//           </div>
//           <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
//             {formData.propertySubType || 'Land / Plot'}
//           </span>
//         </div>

//         <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
//           <div className="mb-3 flex items-center justify-between">
//             <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//               Plot Dimensions
//             </h3>
//             <select
//               value={formData.areaUnit || 'sq. ft.'}
//               onChange={(e) => updateField('areaUnit', e.target.value)}
//               className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
//             >
//               <option value="sq. ft.">sq. ft.</option>
//               <option value="sq. m.">sq. m.</option>
//               <option value="sq. yd.">sq. yd.</option>
//               <option value="guntha">guntha</option>
//               <option value="acres">acres</option>
//             </select>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//                 Plot Area <span className="text-[#760517]">*</span>
//               </label>
//               <input
//                 type="number"
//                 value={formData.plotArea || ''}
//                 onChange={(e) => updateField('plotArea', e.target.value)}
//                 placeholder="e.g. 2400"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//               />
//               {stepErrors.plotArea && (
//                 <p className="mt-1 text-[11px] text-[#760517]">
//                   {stepErrors.plotArea}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//                 Plot Length (ft)
//               </label>
//               <input
//                 type="number"
//                 value={formData.plotLength || ''}
//                 onChange={(e) => updateField('plotLength', e.target.value)}
//                 placeholder="e.g. 60"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//               />
//             </div>

//             <div>
//               <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
//                 Frontage Width (ft)
//               </label>
//               <input
//                 type="number"
//                 value={formData.plotWidth || ''}
//                 onChange={(e) => updateField('plotWidth', e.target.value)}
//                 placeholder="e.g. 40"
//                 className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Zoning / NA Status
//             </label>
//             <select
//               value={formData.zoningStatus || LAND_ZONING_OPTIONS[0]}
//               onChange={(e) => updateField('zoningStatus', e.target.value)}
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             >
//               {LAND_ZONING_OPTIONS.map((zone) => (
//                 <option key={zone} value={zone}>
//                   {zone}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Approach Road Width (ft)
//             </label>
//             <input
//               type="number"
//               value={formData.roadWidth || ''}
//               onChange={(e) => updateField('roadWidth', e.target.value)}
//               placeholder="e.g. 30"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//             />
//           </div>

//           <div className="flex items-end">
//             <label className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#2B2B2A]">
//               <input
//                 type="checkbox"
//                 checked={Boolean(formData.cornerPlot)}
//                 onChange={(e) => updateField('cornerPlot', e.target.checked)}
//                 className="h-4 w-4 accent-[#760517]"
//               />
//               Corner Plot
//             </label>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ---------------- RESIDENTIAL (default) ----------------
//   return (
//     <div className="space-y-6">
//       {/* Configuration */}
//       <div>
//         <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
//           <label className="block text-xs font-bold text-[#2B2B2A]">
//             Configuration <span className="text-[#760517]">*</span>
//           </label>
//           {activeConfigLabel && (
//             <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
//               Room Configuration: {activeConfigLabel}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-wrap gap-2">
//           {configs.map((cfg) => (
//             <button
//               key={cfg}
//               type="button"
//               onClick={() => handleConfigChange(cfg)}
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
//               value={formData.customConfig || ''}
//               onChange={(e) => handleCustomConfigChange(e.target.value)}
//               placeholder="e.g. 2.5 BHK, 1.5 BHK or Studio Loft"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#760517]"
//             />
//             {formData.customConfig?.trim() && (
//               <p className="mt-1.5 text-[11px] font-semibold text-[#760517]">
//                 Added Custom Room Configuration: {formData.customConfig}
//               </p>
//             )}
//             {stepErrors.customConfig && (
//               <p className="mt-1 text-[11px] text-[#760517]">
//                 {stepErrors.customConfig}
//               </p>
//             )}
//           </div>
//         )}
//       </div>

//       {renderAreaBox(true)}

//       {/* Room Details */}
//       <div>
//         <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//           <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//             Room Details &amp; Extra Spaces
//           </h3>
//           {activeConfigLabel && (
//             <span className="text-[11px] font-bold text-[#760517]">
//               Configuration: {activeConfigLabel}
//             </span>
//           )}
//         </div>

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
//       <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-2">
//         <div ref={furnishingStatusRef} className="relative">
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Furnishing Status
//           </label>

//           <button
//             type="button"
//             aria-haspopup="listbox"
//             aria-expanded={isFurnishingStatusOpen}
//             onClick={() => setIsFurnishingStatusOpen((prev) => !prev)}
//             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
//               isFurnishingStatusOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
//             }`}
//           >
//             <span
//               className={
//                 formData.furnishingStatus ? 'text-[#2B2B2A]' : 'text-[#8C8275]'
//               }
//             >
//               {formData.furnishingStatus || 'Select furnishing status'}
//             </span>

//             <ChevronDown
//               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
//                 isFurnishingStatusOpen ? 'rotate-180 text-[#760517]' : ''
//               }`}
//             />
//           </button>

//           {isFurnishingStatusOpen && (
//             <ul
//               role="listbox"
//               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
//             >
//               {FURNISHING_STATUS_OPTIONS.map((status) => {
//                 const isSelected = formData.furnishingStatus === status;
//                 return (
//                   <li key={status} role="option" aria-selected={isSelected}>
//                     <button
//                       type="button"
//                       onClick={() => handleFurnishingStatusChange(status)}
//                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
//                         isSelected
//                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
//                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
//                       }`}
//                     >
//                       <span>{status}</span>
//                       {isSelected && (
//                         <Check className="h-3.5 w-3.5 text-[#760517]" />
//                       )}
//                     </button>
//                   </li>
//                 );
//               })}
//             </ul>
//           )}
//         </div>

//         <div ref={furnishingItemsRef} className="relative">
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Included Furnishings
//           </label>

//           <button
//             type="button"
//             aria-haspopup="listbox"
//             aria-expanded={isFurnishingItemsOpen}
//             onClick={() => setIsFurnishingItemsOpen((prev) => !prev)}
//             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
//               isFurnishingItemsOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
//             }`}
//           >
//             <span
//               className={
//                 formData.furnishingItems?.length > 0
//                   ? 'truncate text-[#2B2B2A]'
//                   : 'text-[#8C8275]'
//               }
//             >
//               {formData.furnishingItems?.length > 0
//                 ? formData.furnishingItems.join(', ')
//                 : 'Select included furnishings'}
//             </span>

//             <ChevronDown
//               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
//                 isFurnishingItemsOpen ? 'rotate-180 text-[#760517]' : ''
//               }`}
//             />
//           </button>

//           {isFurnishingItemsOpen && (
//             <ul
//               role="listbox"
//               aria-multiselectable="true"
//               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
//             >
//               {FURNISHING_ITEMS.map((item) => {
//                 const active = (formData.furnishingItems || []).includes(item);
//                 return (
//                   <li key={item} role="option" aria-selected={active}>
//                     <button
//                       type="button"
//                       onClick={() => toggleArrayItem('furnishingItems', item)}
//                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
//                         active
//                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
//                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
//                       }`}
//                     >
//                       <span>{item}</span>
//                       {active && (
//                         <Check className="h-3.5 w-3.5 text-[#760517]" />
//                       )}
//                     </button>
//                   </li>
//                 );
//               })}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Age, Possession & Facing */}
//       <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Age of Property
//           </label>
//           <select
//             value={formData.propertyAge || AGE_OF_PROPERTY_OPTIONS[0]}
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
//             value={formData.availableFrom || ''}
//             onChange={(e) => updateField('availableFrom', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           />
//         </div>

//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Entrance Facing
//           </label>
//           <select
//             value={formData.entranceFacing || 'East'}
//             onChange={(e) => updateField('entranceFacing', e.target.value)}
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
//           >
//             {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map(
//               (dir) => (
//                 <option key={dir} value={dir}>
//                   {dir}
//                 </option>
//               )
//             )}
//           </select>
//         </div>
//       </div>

//       {/* Dietary Preference & Preferred Tenants */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div>
//           <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//             Dietary Preference
//           </label>
//           <div className="flex flex-wrap gap-2">
//             {dietaryOptions.map((pref) => {
//               const active = formData.dietaryPreference === pref;
//               return (
//                 <button
//                   key={pref}
//                   type="button"
//                   onClick={() => updateField('dietaryPreference', pref)}
//                   className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
//                     active
//                       ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                       : 'border-[#E8DFD1] bg-white text-[#595957]'
//                   }`}
//                 >
//                   {pref}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         <div ref={tenantDropdownRef} className="relative">
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Preferred Buyers / Tenants
//           </label>

//           <button
//             type="button"
//             aria-haspopup="listbox"
//             aria-expanded={isTenantDropdownOpen}
//             onClick={() => setIsTenantDropdownOpen((prev) => !prev)}
//             className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
//               isTenantDropdownOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
//             }`}
//           >
//             <span
//               className={
//                 formData.preferredTenants?.length > 0
//                   ? 'truncate text-[#2B2B2A]'
//                   : 'text-[#8C8275]'
//               }
//             >
//               {formData.preferredTenants?.length > 0
//                 ? formData.preferredTenants.join(', ')
//                 : 'Select preferred buyers / tenants'}
//             </span>

//             <ChevronDown
//               className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
//                 isTenantDropdownOpen ? 'rotate-180 text-[#760517]' : ''
//               }`}
//             />
//           </button>

//           {isTenantDropdownOpen && (
//             <ul
//               role="listbox"
//               aria-multiselectable="true"
//               className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
//             >
//               {PREFERRED_TENANT_OPTIONS.map((tenant) => {
//                 const active = (formData.preferredTenants || []).includes(
//                   tenant
//                 );
//                 return (
//                   <li key={tenant} role="option" aria-selected={active}>
//                     <button
//                       type="button"
//                       onClick={() => toggleArrayItem('preferredTenants', tenant)}
//                       className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
//                         active
//                           ? 'bg-[#FAF7F2] font-bold text-[#760517]'
//                           : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
//                       }`}
//                     >
//                       <span>{tenant}</span>
//                       {active && (
//                         <Check className="h-3.5 w-3.5 text-[#760517]" />
//                       )}
//                     </button>
//                   </li>
//                 );
//               })}
//             </ul>
//           )}
//         </div>
//       </div>

//       {renderParkingBox()}
//     </div>
//   );
// }



import React, { useState, useRef, useEffect } from 'react';
import { Plus, Minus, ChevronDown, Check } from 'lucide-react';
import {
  AGE_OF_PROPERTY_OPTIONS,
  FURNISHING_ITEMS,
  PREFERRED_TENANT_OPTIONS,
} from '../../../constants/portalOptions';

const FURNISHING_STATUS_OPTIONS = [
  'Unfurnished',
  'Semi-Furnished',
  'Fully Furnished',
];

const COMMERCIAL_SUBTYPES = [
  'Office Space',
  'Shop',
  'Showroom',
  'Co-working Space',
];

const INDUSTRIAL_SUBTYPES = [
  'Warehouse',
  'Industrial Shed',
  'Factory',
];

const LAND_SUBTYPES = [
  'Residential Plot',
  'Commercial Land',
  'Agricultural Land',
];

const COMMERCIAL_FITOUT_OPTIONS = [
  'Bare Shell',
  'Warm Shell',
  'Furnished',
];

const COMMERCIAL_FEATURES = [
  'Reception / Waiting Area',
  'Pantry / Cafeteria',
  'Conference Room',
  'Server Room',
  'Central AC',
  'DG Power Backup',
  'Fire Safety / Sprinklers',
  'Lift / Goods Lift',
];

const INDUSTRIAL_FLOOR_TYPES = [
  'VDF Concrete',
  'Epoxy Coated',
  'Trimix Flooring',
  'RCC Heavy Duty',
];

const LAND_ZONING_OPTIONS = [
  'NA Residential',
  'NA Commercial',
  'NA Industrial',
  'Agricultural',
  'Green Zone / R-Zone',
];

const SEMI_FURNISHED_ITEMS = [
  'Modular Kitchen',
  'Wardrobes',
  'Geysers',
  'Water Purifier (RO)',
];

const getFurnishingItemsByStatus = (status) => {
  if (status === 'Unfurnished') return [];
  if (status === 'Semi-Furnished') {
    return FURNISHING_ITEMS.filter((item) =>
      SEMI_FURNISHED_ITEMS.includes(item)
    );
  }
  if (status === 'Fully Furnished') {
    return [...FURNISHING_ITEMS];
  }
  return [];
};

const CONFIG_ROOM_DEFAULTS = {
  '1 RK': {
    bedrooms: 1,
    bathrooms: 1,
    balconies: 0,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
  '1 BHK': {
    bedrooms: 1,
    bathrooms: 1,
    balconies: 1,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
  '2 BHK': {
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
  '3 BHK': {
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
  '4 BHK': {
    bedrooms: 4,
    bathrooms: 4,
    balconies: 2,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
  '4+ BHK': {
    bedrooms: 5,
    bathrooms: 5,
    balconies: 3,
    studyRoom: false,
    poojaRoom: false,
    servantRoom: false,
    storeRoom: false,
  },
};

export default function Step2SpecsLayout({
  formData,
  stepErrors = {},
  updateField,
  toggleArrayItem,
  handleBuiltUpAreaChange,
}) {
  const [isFurnishingStatusOpen, setIsFurnishingStatusOpen] = useState(false);
  const [isFurnishingItemsOpen, setIsFurnishingItemsOpen] = useState(false);
  const [isTenantDropdownOpen, setIsTenantDropdownOpen] = useState(false);

  const furnishingStatusRef = useRef(null);
  const furnishingItemsRef = useRef(null);
  const tenantDropdownRef = useRef(null);

  const propertyCategory = formData.propertyCategory || 'Residential';
  const configs = ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Custom'];
  const dietaryOptions = ['Veg Only', 'Non-Veg Allowed', 'No Preference'];

  const activeConfigLabel =
    formData.configuration === 'Custom'
      ? formData.customConfig?.trim() || 'Custom'
      : formData.configuration;

  const handleConfigChange = (cfg) => {
    updateField('configuration', cfg);

    const preset = CONFIG_ROOM_DEFAULTS[cfg];
    if (preset) {
      Object.entries(preset).forEach(([field, value]) => {
        updateField(field, value);
      });
    }
  };

  const handleCustomConfigChange = (val) => {
    updateField('customConfig', val);

    const match = val.match(/(\d+(\.\d+)?)/);
    if (match) {
      const parsed = parseFloat(match[1]);
      if (!Number.isNaN(parsed)) {
        updateField('bedrooms', Math.floor(parsed));
        updateField('studyRoom', parsed % 1 !== 0);
      }
    }
  };

  const handleFurnishingStatusChange = (status) => {
    updateField('furnishingStatus', status);
    updateField('furnishingItems', getFurnishingItemsByStatus(status));
    setIsFurnishingStatusOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        furnishingStatusRef.current &&
        !furnishingStatusRef.current.contains(event.target)
      ) {
        setIsFurnishingStatusOpen(false);
      }

      if (
        furnishingItemsRef.current &&
        !furnishingItemsRef.current.contains(event.target)
      ) {
        setIsFurnishingItemsOpen(false);
      }

      if (
        tenantDropdownRef.current &&
        !tenantDropdownRef.current.contains(event.target)
      ) {
        setIsTenantDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const renderCounter = (label, field) => (
    <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5">
      <span className="text-xs font-semibold text-[#2B2B2A]">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            updateField(field, Math.max(0, Number(formData[field] || 0) - 1))
          }
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-5 text-center text-xs font-bold text-[#760517]">
          {Number(formData[field] || 0)}
        </span>
        <button
          type="button"
          onClick={() =>
            updateField(field, Number(formData[field] || 0) + 1)
          }
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] text-[#595957] hover:border-[#760517]"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );

  const renderSubTypeChips = (options, defaultValue) => {
    const current = formData.propertySubType || defaultValue;
    return (
      <div className="flex flex-wrap gap-2">
        {options.map((sub) => {
          const active = current === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => updateField('propertySubType', sub)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? 'border-[#760517] bg-[#760517] text-white'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>
    );
  };

  const renderAreaBox = (showCarpet = true) => (
    <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Area Specifications
        </h3>
        <select
          value={formData.areaUnit || 'sq. ft.'}
          onChange={(e) => updateField('areaUnit', e.target.value)}
          className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
        >
          <option value="sq. ft.">sq. ft.</option>
          <option value="sq. m.">sq. m.</option>
          <option value="sq. yd.">sq. yd.</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {showCarpet && (
          <div>
            <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
              Carpet Area <span className="text-[#760517]">*</span>
            </label>
            <input
              type="number"
              value={formData.carpetArea || ''}
              onChange={(e) => updateField('carpetArea', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
            />
            {stepErrors.carpetArea && (
              <p className="mt-1 text-[11px] text-[#760517]">
                {stepErrors.carpetArea}
              </p>
            )}
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
            Built-up Area {!showCarpet && <span className="text-[#760517]">*</span>}
          </label>
          <input
            type="number"
            value={formData.builtUpArea || ''}
            onChange={(e) => handleBuiltUpAreaChange(e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          />
          {!showCarpet && stepErrors.builtUpArea && (
            <p className="mt-1 text-[11px] text-[#760517]">
              {stepErrors.builtUpArea}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
            Super Built-up (Auto 1.2×)
          </label>
          <input
            type="number"
            value={formData.superBuiltUpArea || ''}
            onChange={(e) => updateField('superBuiltUpArea', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
          />
        </div>
      </div>
    </div>
  );

  const renderParkingBox = () => (
    <div className="border-t border-[#E8DFD1] pt-5">
      <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
        Parking &amp; EV Readiness
      </h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {renderCounter('Covered Car', 'coveredCarParking')}
        {renderCounter('Covered Bike', 'coveredBikeParking')}
        {renderCounter('Open Parking', 'openParking')}
      </div>
      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
        <input
          type="checkbox"
          checked={Boolean(formData.evCharging)}
          onChange={(e) => updateField('evCharging', e.target.checked)}
          className="h-4 w-4 accent-[#760517]"
        />
        EV Charging Point Available
      </label>
    </div>
  );

  // ---------------- COMMERCIAL ----------------
  if (propertyCategory === 'Commercial') {
    const subType = formData.propertySubType || 'Office Space';
    const selectedFeatures = Array.isArray(formData.commercialFeatures)
      ? formData.commercialFeatures
      : [];

    return (
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Commercial Property Sub-Type <span className="text-[#760517]">*</span>
          </label>
          {renderSubTypeChips(COMMERCIAL_SUBTYPES, 'Office Space')}
        </div>

        {renderAreaBox(true)}

        {subType === 'Shop' || subType === 'Showroom' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Frontage Width (ft)
              </label>
              <input
                type="number"
                value={formData.frontageWidth || ''}
                onChange={(e) => updateField('frontageWidth', e.target.value)}
                placeholder="e.g. 24"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
              />
            </div>
            {renderCounter('Display Windows', 'displayWindows')}
            {renderCounter('Washrooms', 'washrooms')}
          </div>
        ) : (
          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
              {subType === 'Co-working Space'
                ? 'Co-working Capacity'
                : 'Office Layout'}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {renderCounter('Cabins', 'cabins')}
              {renderCounter(
                subType === 'Co-working Space' ? 'Seats / Desks' : 'Workstations',
                'workstations'
              )}
              {renderCounter('Washrooms', 'washrooms')}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {COMMERCIAL_FEATURES.map((feat) => {
            const active = selectedFeatures.includes(feat);
            return (
              <button
                key={feat}
                type="button"
                onClick={() => toggleArrayItem('commercialFeatures', feat)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                    : 'border-[#E8DFD1] bg-white text-[#595957]'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {feat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Fit-Out / Furnishing
            </label>
            <select
              value={formData.furnishingStatus || 'Bare Shell'}
              onChange={(e) => updateField('furnishingStatus', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              {COMMERCIAL_FITOUT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Entrance Facing
            </label>
            <select
              value={formData.entranceFacing || 'East'}
              onChange={(e) => updateField('entranceFacing', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map(
                (dir) => (
                  <option key={dir} value={dir}>
                    {dir}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {renderParkingBox()}
      </div>
    );
  }

  // ---------------- INDUSTRIAL ----------------
  if (propertyCategory === 'Industrial') {
    const subType = formData.propertySubType || 'Warehouse';

    return (
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Industrial Property Sub-Type <span className="text-[#760517]">*</span>
          </label>
          {renderSubTypeChips(INDUSTRIAL_SUBTYPES, 'Warehouse')}
        </div>

        {renderAreaBox(false)}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Plot / Land Area
            </label>
            <input
              type="number"
              value={formData.plotArea || ''}
              onChange={(e) => updateField('plotArea', e.target.value)}
              placeholder="e.g. 10000"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Clear Shed Height (ft)
            </label>
            <input
              type="number"
              value={formData.clearHeight || ''}
              onChange={(e) => updateField('clearHeight', e.target.value)}
              placeholder="e.g. 30"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Power Sanction (kVA / HP)
            </label>
            <input
              type="text"
              value={formData.powerLoad || ''}
              onChange={(e) => updateField('powerLoad', e.target.value)}
              placeholder={subType === 'Factory' ? 'e.g. 500 kVA' : 'e.g. 150 HP'}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {renderCounter('Loading / Dock Bays', 'loadingBays')}

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Flooring Specification
            </label>
            <select
              value={formData.flooringType || INDUSTRIAL_FLOOR_TYPES[0]}
              onChange={(e) => updateField('flooringType', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              {INDUSTRIAL_FLOOR_TYPES.map((floor) => (
                <option key={floor} value={floor}>
                  {floor}
                </option>
              ))}
            </select>
          </div>
        </div>

        {renderParkingBox()}
      </div>
    );
  }

  // ---------------- LAND / PLOT ----------------
  if (propertyCategory === 'Land / Plot') {
    const subType = formData.propertySubType || 'Residential Plot';
    const defaultZoning =
      subType === 'Commercial Land'
        ? 'NA Commercial'
        : subType === 'Agricultural Land'
        ? 'Agricultural'
        : 'NA Residential';

    return (
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Land / Plot Sub-Type <span className="text-[#760517]">*</span>
          </label>
          {renderSubTypeChips(LAND_SUBTYPES, 'Residential Plot')}
        </div>

        <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
              Plot Dimensions
            </h3>
            <select
              value={formData.areaUnit || 'sq. ft.'}
              onChange={(e) => updateField('areaUnit', e.target.value)}
              className="rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1 text-xs font-semibold text-[#2B2B2A]"
            >
              <option value="sq. ft.">sq. ft.</option>
              <option value="sq. m.">sq. m.</option>
              <option value="sq. yd.">sq. yd.</option>
              <option value="guntha">guntha</option>
              <option value="acres">acres</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                Plot Area <span className="text-[#760517]">*</span>
              </label>
              <input
                type="number"
                value={formData.plotArea || ''}
                onChange={(e) => updateField('plotArea', e.target.value)}
                placeholder="e.g. 2400"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
              {stepErrors.plotArea && (
                <p className="mt-1 text-[11px] text-[#760517]">
                  {stepErrors.plotArea}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                Plot Length (ft)
              </label>
              <input
                type="number"
                value={formData.plotLength || ''}
                onChange={(e) => updateField('plotLength', e.target.value)}
                placeholder="e.g. 60"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                Frontage Width (ft)
              </label>
              <input
                type="number"
                value={formData.plotWidth || ''}
                onChange={(e) => updateField('plotWidth', e.target.value)}
                placeholder="e.g. 40"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Zoning / NA Status
            </label>
            <select
              value={formData.zoningStatus || defaultZoning}
              onChange={(e) => updateField('zoningStatus', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            >
              {LAND_ZONING_OPTIONS.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Approach Road Width (ft)
            </label>
            <input
              type="number"
              value={formData.roadWidth || ''}
              onChange={(e) => updateField('roadWidth', e.target.value)}
              placeholder="e.g. 30"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
          </div>

          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={Boolean(formData.cornerPlot)}
                onChange={(e) => updateField('cornerPlot', e.target.checked)}
                className="h-4 w-4 accent-[#760517]"
              />
              Corner Plot
            </label>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- RESIDENTIAL (default) ----------------
  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <label className="block text-xs font-bold text-[#2B2B2A]">
            Configuration <span className="text-[#760517]">*</span>
          </label>
          {activeConfigLabel && (
            <span className="rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-bold text-[#760517]">
              Room Configuration: {activeConfigLabel}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {configs.map((cfg) => (
            <button
              key={cfg}
              type="button"
              onClick={() => handleConfigChange(cfg)}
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
              value={formData.customConfig || ''}
              onChange={(e) => handleCustomConfigChange(e.target.value)}
              placeholder="e.g. 2.5 BHK, 1.5 BHK or Studio Loft"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#760517]"
            />
            {formData.customConfig?.trim() && (
              <p className="mt-1.5 text-[11px] font-semibold text-[#760517]">
                Added Custom Room Configuration: {formData.customConfig}
              </p>
            )}
            {stepErrors.customConfig && (
              <p className="mt-1 text-[11px] text-[#760517]">
                {stepErrors.customConfig}
              </p>
            )}
          </div>
        )}
      </div>

      {renderAreaBox(true)}

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
            Room Details &amp; Extra Spaces
          </h3>
          {activeConfigLabel && (
            <span className="text-[11px] font-bold text-[#760517]">
              Configuration: {activeConfigLabel}
            </span>
          )}
        </div>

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

      <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-2">
        <div ref={furnishingStatusRef} className="relative">
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Furnishing Status
          </label>

          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isFurnishingStatusOpen}
            onClick={() => setIsFurnishingStatusOpen((prev) => !prev)}
            className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
              isFurnishingStatusOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
            }`}
          >
            <span
              className={
                formData.furnishingStatus ? 'text-[#2B2B2A]' : 'text-[#8C8275]'
              }
            >
              {formData.furnishingStatus || 'Select furnishing status'}
            </span>

            <ChevronDown
              className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
                isFurnishingStatusOpen ? 'rotate-180 text-[#760517]' : ''
              }`}
            />
          </button>

          {isFurnishingStatusOpen && (
            <ul
              role="listbox"
              className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
            >
              {FURNISHING_STATUS_OPTIONS.map((status) => {
                const isSelected = formData.furnishingStatus === status;
                return (
                  <li key={status} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleFurnishingStatusChange(status)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                        isSelected
                          ? 'bg-[#FAF7F2] font-bold text-[#760517]'
                          : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
                      }`}
                    >
                      <span>{status}</span>
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 text-[#760517]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div ref={furnishingItemsRef} className="relative">
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Included Furnishings
          </label>

          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isFurnishingItemsOpen}
            onClick={() => setIsFurnishingItemsOpen((prev) => !prev)}
            className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
              isFurnishingItemsOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
            }`}
          >
            <span
              className={
                formData.furnishingItems?.length > 0
                  ? 'truncate text-[#2B2B2A]'
                  : 'text-[#8C8275]'
              }
            >
              {formData.furnishingItems?.length > 0
                ? formData.furnishingItems.join(', ')
                : 'Select included furnishings'}
            </span>

            <ChevronDown
              className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
                isFurnishingItemsOpen ? 'rotate-180 text-[#760517]' : ''
              }`}
            />
          </button>

          {isFurnishingItemsOpen && (
            <ul
              role="listbox"
              aria-multiselectable="true"
              className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
            >
              {FURNISHING_ITEMS.map((item) => {
                const active = (formData.furnishingItems || []).includes(item);
                return (
                  <li key={item} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onClick={() => toggleArrayItem('furnishingItems', item)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'bg-[#FAF7F2] font-bold text-[#760517]'
                          : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
                      }`}
                    >
                      <span>{item}</span>
                      {active && (
                        <Check className="h-3.5 w-3.5 text-[#760517]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-[#E8DFD1] pt-5 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Age of Property
          </label>
          <select
            value={formData.propertyAge || AGE_OF_PROPERTY_OPTIONS[0]}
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
            value={formData.availableFrom || ''}
            onChange={(e) => updateField('availableFrom', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Entrance Facing
          </label>
          <select
            value={formData.entranceFacing || 'East'}
            onChange={(e) => updateField('entranceFacing', e.target.value)}
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#760517]"
          >
            {['East', 'North', 'North-East', 'West', 'South', 'South-East'].map(
              (dir) => (
                <option key={dir} value={dir}>
                  {dir}
                </option>
              )
            )}
          </select>
        </div>
      </div>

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

        <div ref={tenantDropdownRef} className="relative">
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Preferred Buyers / Tenants
          </label>

          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isTenantDropdownOpen}
            onClick={() => setIsTenantDropdownOpen((prev) => !prev)}
            className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
              isTenantDropdownOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
            }`}
          >
            <span
              className={
                formData.preferredTenants?.length > 0
                  ? 'truncate text-[#2B2B2A]'
                  : 'text-[#8C8275]'
              }
            >
              {formData.preferredTenants?.length > 0
                ? formData.preferredTenants.join(', ')
                : 'Select preferred buyers / tenants'}
            </span>

            <ChevronDown
              className={`ml-2 h-4 w-4 shrink-0 text-[#7A7267] transition-transform duration-200 ${
                isTenantDropdownOpen ? 'rotate-180 text-[#760517]' : ''
              }`}
            />
          </button>

          {isTenantDropdownOpen && (
            <ul
              role="listbox"
              aria-multiselectable="true"
              className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
            >
              {PREFERRED_TENANT_OPTIONS.map((tenant) => {
                const active = (formData.preferredTenants || []).includes(
                  tenant
                );
                return (
                  <li key={tenant} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onClick={() => toggleArrayItem('preferredTenants', tenant)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'bg-[#FAF7F2] font-bold text-[#760517]'
                          : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
                      }`}
                    >
                      <span>{tenant}</span>
                      {active && (
                        <Check className="h-3.5 w-3.5 text-[#760517]" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {renderParkingBox()}
    </div>
  );
}