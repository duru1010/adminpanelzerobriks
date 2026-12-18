
// import React, { useState, useRef, useEffect } from 'react';
// import { ChevronDown, Check } from 'lucide-react';
// import { SUB_TYPES_BY_CATEGORY } from '../../../constants/portalOptions';

// const FLOOR_OPTIONS = [
//   'Basement',
//   'Lower Ground',
//   'Ground Floor',
//   'Upper Ground Floor',
//   'Mezzanine Floor',
//   ...Array.from({ length: 50 }, (_, i) => String(i + 1)),
// ];

// export default function Step1DetailsLocation({
//   formData,
//   stepErrors,
//   updateField,
// }) {
//   const [isFloorOpen, setIsFloorOpen] = useState(false);
//   const floorDropdownRef = useRef(null);

//   const subTypes =
//     SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || [];

//   const handleCategoryChange = (category) => {
//     updateField('propertyCategory', category);

//     const nextSubTypes = SUB_TYPES_BY_CATEGORY[category] || [];

//     if (
//       nextSubTypes.length > 0 &&
//       !nextSubTypes.includes(formData.propertySubType)
//     ) {
//       updateField('propertySubType', nextSubTypes[0]);
//     }
//   };

//   // Close floor dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (
//         floorDropdownRef.current &&
//         !floorDropdownRef.current.contains(event.target)
//       ) {
//         setIsFloorOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);

//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className="space-y-6">

//       {/* Listing Mode */}
//       <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3">
//         <span className="text-xs font-semibold text-[#595957]">
//           Listing Mode
//         </span>

//         <span className="text-xs font-bold text-[#760517]">
//           {formData.listingType} • {formData.propertySubType}
//         </span>
//       </div>

//       {/* Listing Type */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Listing Type <span className="text-[#760517]">*</span>
//         </label>

//         <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
//           {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map(
//             (type) => (
//               <button
//                 key={type}
//                 type="button"
//                 onClick={() => updateField('listingType', type)}
//                 className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${
//                   formData.listingType === type
//                     ? 'border-[#760517] bg-[#760517] text-white shadow-sm'
//                     : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
//                 }`}
//               >
//                 {type}
//               </button>
//             )
//           )}
//         </div>
//       </div>

//       {/* Property Category */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Property Category <span className="text-[#760517]">*</span>
//         </label>

//         <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
//           {Object.keys(SUB_TYPES_BY_CATEGORY).map((category) => (
//             <button
//               key={category}
//               type="button"
//               onClick={() => handleCategoryChange(category)}
//               className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
//                 formData.propertyCategory === category
//                   ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
//                   : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
//               }`}
//             >
//               {category}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Property Sub-Type */}
//       <div>
//         <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
//           Property Sub-Type <span className="text-[#760517]">*</span>
//         </label>

//         <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
//           {subTypes.map((subType) => (
//             <button
//               key={subType}
//               type="button"
//               onClick={() => updateField('propertySubType', subType)}
//               className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
//                 formData.propertySubType === subType
//                   ? 'border-[#A57F38] bg-[#A57F38]/15 font-bold text-[#760517]'
//                   : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
//               }`}
//             >
//               {subType}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Address & Location */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//         {/* Project Name */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Project / Society / Building Name
//             <span className="text-[#760517]"> *</span>
//           </label>

//           <input
//             type="text"
//             value={formData.projectName || ''}
//             onChange={(e) =>
//               updateField('projectName', e.target.value)
//             }
//             placeholder="e.g. Lodha Belmondo / Blue Ridge"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />

//           {stepErrors.projectName && (
//             <p className="mt-1 text-[11px] font-medium text-[#760517]">
//               {stepErrors.projectName}
//             </p>
//           )}
//         </div>

//         {/* Locality */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Locality / Sector
//             <span className="text-[#760517]"> *</span>
//           </label>

//           <input
//             type="text"
//             value={formData.locality || ''}
//             onChange={(e) =>
//               updateField('locality', e.target.value)
//             }
//             placeholder="e.g. Baner, Koregaon Park, Kharadi"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />

//           {stepErrors.locality && (
//             <p className="mt-1 text-[11px] font-medium text-[#760517]">
//               {stepErrors.locality}
//             </p>
//           )}
//         </div>

//         {/* Property Address */}
//         <div className="sm:col-span-2">
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Property Address
//           </label>

//           <input
//             type="text"
//             value={formData.propertyAddress || ''}
//             onChange={(e) =>
//               updateField('propertyAddress', e.target.value)
//             }
//             placeholder="Flat / House No., Street, Phase"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />

//           {stepErrors.propertyAddress && (
//             <p className="mt-1 text-[11px] font-medium text-[#760517]">
//               {stepErrors.propertyAddress}
//             </p>
//           )}
//         </div>

//         {/* City */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             City
//           </label>

//           <input
//             type="text"
//             value={formData.city || ''}
//             onChange={(e) => updateField('city', e.target.value)}
//             placeholder="e.g. Pune"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />
//         </div>

//         {/* Landmark */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             Near Landmark
//           </label>

//           <input
//             type="text"
//             value={formData.nearLandmark || ''}
//             onChange={(e) =>
//               updateField('nearLandmark', e.target.value)
//             }
//             placeholder="e.g. Near Balewadi High Street"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />
//         </div>

//         {/* PIN Code */}
//         <div>
//           <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//             PIN Code
//           </label>

//           <input
//             type="text"
//             maxLength={6}
//             value={formData.pinCode || ''}
//             onChange={(e) =>
//               updateField(
//                 'pinCode',
//                 e.target.value.replace(/\D/g, '')
//               )
//             }
//             placeholder="e.g. 411045"
//             className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//           />
//         </div>
//       </div>

//       {/* Floor & Building Details */}
//       <div className="border-t border-[#E8DFD1] pt-5">

//         <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Floor & Building Details
//         </h3>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

//           {/* Custom Property Floor Dropdown */}
//           <div ref={floorDropdownRef} className="relative">

//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Property Floor
//             </label>

//             <button
//               type="button"
//               aria-haspopup="listbox"
//               aria-expanded={isFloorOpen}
//               onClick={() =>
//                 setIsFloorOpen((prev) => !prev)
//               }
//               className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors ${
//                 isFloorOpen
//                   ? 'border-[#760517]'
//                   : 'border-[#E8DFD1]'
//               }`}
//             >
//               <span
//                 className={
//                   formData.floorNumber
//                     ? 'text-[#2B2B2A]'
//                     : 'text-[#8C8275]'
//                 }
//               >
//                 {formData.floorNumber || 'Select floor'}
//               </span>

//               <ChevronDown
//                 className={`h-4 w-4 text-[#7A7267] transition-transform duration-200 ${
//                   isFloorOpen
//                     ? 'rotate-180 text-[#760517]'
//                     : ''
//                 }`}
//               />
//             </button>

//             {isFloorOpen && (
//               <ul
//                 role="listbox"
//                 className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
//               >
//                 {FLOOR_OPTIONS.map((option) => {
//                   const isSelected =
//                     formData.floorNumber === option;

//                   return (
//                     <li key={option} role="option" aria-selected={isSelected}>
//                       <button
//                         type="button"
//                         onClick={() => {
//                           updateField('floorNumber', option);
//                           setIsFloorOpen(false);
//                         }}
//                         className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
//                           isSelected
//                             ? 'bg-[#FAF7F2] font-bold text-[#760517]'
//                             : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
//                         }`}
//                       >
//                         <span>{option}</span>

//                         {isSelected && (
//                           <Check className="h-3.5 w-3.5 text-[#760517]" />
//                         )}
//                       </button>
//                     </li>
//                   );
//                 })}
//               </ul>
//             )}
//           </div>

//           {/* Total Floors */}
//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Total Floors in Building
//             </label>

//             <input
//               type="text"
//               value={formData.totalFloors || ''}
//               onChange={(e) =>
//                 updateField('totalFloors', e.target.value)
//               }
//               placeholder="e.g. 14"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//             />
//           </div>

//           {/* Wing Name */}
//           <div>
//             <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
//               Flat / Wing / Tower Name
//             </label>

//             <input
//               type="text"
//               value={formData.wingName || ''}
//               onChange={(e) =>
//                 updateField('wingName', e.target.value)
//               }
//               placeholder="e.g. Tower B"
//               className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
//             />
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { SUB_TYPES_BY_CATEGORY } from '../../../constants/portalOptions';

const NON_RESIDENTIAL_PREFIX_OPTIONS = [
  'Basement',
  'Lower Ground',
  'Ground Floor',
  'Upper Ground Floor',
  'Mezzanine Floor',
];

export default function Step1DetailsLocation({
  formData,
  stepErrors,
  updateField,
}) {
  const [isFloorOpen, setIsFloorOpen] = useState(false);
  const floorDropdownRef = useRef(null);

  const subTypes = SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || [];

  const isResidential =
    formData.propertyCategory?.toLowerCase() === 'residential';

  const totalFloorsNum = parseInt(formData.totalFloors, 10);

  const numericFloorOptions =
    totalFloorsNum > 0
      ? Array.from({ length: totalFloorsNum }, (_, i) => String(i + 1))
      : [];

  const floorOptions = isResidential
    ? numericFloorOptions
    : [...NON_RESIDENTIAL_PREFIX_OPTIONS, ...numericFloorOptions];

  const handleCategoryChange = (category) => {
    updateField('propertyCategory', category);

    const nextSubTypes = SUB_TYPES_BY_CATEGORY[category] || [];

    if (
      nextSubTypes.length > 0 &&
      !nextSubTypes.includes(formData.propertySubType)
    ) {
      updateField('propertySubType', nextSubTypes[0]);
    }

    const nextIsResidential = category?.toLowerCase() === 'residential';
    const nextValidFloors = nextIsResidential
      ? numericFloorOptions
      : [...NON_RESIDENTIAL_PREFIX_OPTIONS, ...numericFloorOptions];

    if (formData.floorNumber && !nextValidFloors.includes(formData.floorNumber)) {
      updateField('floorNumber', '');
    }
  };

  // Close floor dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        floorDropdownRef.current &&
        !floorDropdownRef.current.contains(event.target)
      ) {
        setIsFloorOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Listing Mode */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3">
        <span className="text-xs font-semibold text-[#595957]">
          Listing Mode
        </span>

        <span className="text-xs font-bold text-[#760517]">
          {formData.listingType} • {formData.propertySubType}
        </span>
      </div>

      {/* Listing Type */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Listing Type <span className="text-[#760517]">*</span>
        </label>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => updateField('listingType', type)}
              className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${
                formData.listingType === type
                  ? 'border-[#760517] bg-[#760517] text-white shadow-sm'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Property Category */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Property Category <span className="text-[#760517]">*</span>
        </label>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {Object.keys(SUB_TYPES_BY_CATEGORY).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                formData.propertyCategory === category
                  ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Property Sub-Type */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Property Sub-Type <span className="text-[#760517]">*</span>
        </label>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {subTypes.map((subType) => (
            <button
              key={subType}
              type="button"
              onClick={() => updateField('propertySubType', subType)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                formData.propertySubType === subType
                  ? 'border-[#A57F38] bg-[#A57F38]/15 font-bold text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {subType}
            </button>
          ))}
        </div>
      </div>

      {/* Address & Location */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Project Name */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Project / Society / Building Name
            <span className="text-[#760517]"> *</span>
          </label>

          <input
            type="text"
            required
            value={formData.projectName || ''}
            onChange={(e) => updateField('projectName', e.target.value)}
            placeholder="e.g. Lodha Belmondo / Blue Ridge"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />

          {stepErrors.projectName && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.projectName}
            </p>
          )}
        </div>

        {/* Locality */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Locality / Sector
            <span className="text-[#760517]"> *</span>
          </label>

          <input
            type="text"
            required
            value={formData.locality || ''}
            onChange={(e) => updateField('locality', e.target.value)}
            placeholder="e.g. Baner, Koregaon Park, Kharadi"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />

          {stepErrors.locality && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.locality}
            </p>
          )}
        </div>

        {/* Property Address */}
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Property Address
            <span className="text-[#760517]"> *</span>
          </label>

          <input
            type="text"
            required
            value={formData.propertyAddress || ''}
            onChange={(e) => updateField('propertyAddress', e.target.value)}
            placeholder="Flat / House No., Street, Phase"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />

          {stepErrors.propertyAddress && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.propertyAddress}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            City
            <span className="text-[#760517]"> *</span>
          </label>

          <input
            type="text"
            required
            value={formData.city || ''}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="e.g. Pune"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />

          {stepErrors.city && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.city}
            </p>
          )}
        </div>

        {/* Landmark */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Near Landmark
          </label>

          <input
            type="text"
            value={formData.nearLandmark || ''}
            onChange={(e) => updateField('nearLandmark', e.target.value)}
            placeholder="e.g. Near Balewadi High Street"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
        </div>

        {/* PIN Code */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            PIN Code
            <span className="text-[#760517]"> *</span>
          </label>

          <input
            type="text"
            required
            maxLength={6}
            value={formData.pinCode || ''}
            onChange={(e) =>
              updateField('pinCode', e.target.value.replace(/\D/g, ''))
            }
            placeholder="e.g. 411045"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />

          {stepErrors.pinCode && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.pinCode}
            </p>
          )}
        </div>
      </div>

      {/* Floor & Building Details */}
      <div className="border-t border-[#E8DFD1] pt-5">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Floor & Building Details
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Custom Property Floor Dropdown */}
          <div ref={floorDropdownRef} className="relative">
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Property Floor
              <span className="text-[#760517]"> *</span>
            </label>

            <button
              type="button"
              disabled={isResidential && !totalFloorsNum}
              aria-haspopup="listbox"
              aria-expanded={isFloorOpen}
              onClick={() => setIsFloorOpen((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-left text-xs outline-none transition-colors disabled:cursor-not-allowed disabled:bg-[#FAF7F2] disabled:opacity-70 ${
                isFloorOpen ? 'border-[#760517]' : 'border-[#E8DFD1]'
              }`}
            >
              <span
                className={
                  formData.floorNumber ? 'text-[#2B2B2A]' : 'text-[#8C8275]'
                }
              >
                {formData.floorNumber ||
                  (isResidential && !totalFloorsNum
                    ? 'Enter total floors first'
                    : 'Select floor')}
              </span>

              <ChevronDown
                className={`h-4 w-4 text-[#7A7267] transition-transform duration-200 ${
                  isFloorOpen ? 'rotate-180 text-[#760517]' : ''
                }`}
              />
            </button>

            {isFloorOpen && floorOptions.length > 0 && (
              <ul
                role="listbox"
                className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
              >
                {floorOptions.map((option) => {
                  const isSelected = formData.floorNumber === option;

                  return (
                    <li key={option} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => {
                          updateField('floorNumber', option);
                          setIsFloorOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#FAF7F2] font-bold text-[#760517]'
                            : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
                        }`}
                      >
                        <span>{option}</span>

                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-[#760517]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {stepErrors.floorNumber && (
              <p className="mt-1 text-[11px] font-medium text-[#760517]">
                {stepErrors.floorNumber}
              </p>
            )}
          </div>

          {/* Total Floors */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Total Floors in Building
              <span className="text-[#760517]"> *</span>
            </label>

            <input
              type="text"
              required
              value={formData.totalFloors || ''}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                updateField('totalFloors', val);

                const newTotal = parseInt(val, 10);
                const currentFloor = parseInt(formData.floorNumber, 10);

                if (
                  !isNaN(currentFloor) &&
                  (!val || isNaN(newTotal) || currentFloor > newTotal)
                ) {
                  updateField('floorNumber', '');
                }
              }}
              placeholder="e.g. 14"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
            />

            {stepErrors.totalFloors && (
              <p className="mt-1 text-[11px] font-medium text-[#760517]">
                {stepErrors.totalFloors}
              </p>
            )}
          </div>

          {/* Wing Name */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Flat / Wing / Tower Name
            </label>

            <input
              type="text"
              value={formData.wingName || ''}
              onChange={(e) => updateField('wingName', e.target.value)}
              placeholder="Tower B"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}