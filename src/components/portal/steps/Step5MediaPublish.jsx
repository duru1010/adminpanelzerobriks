// import React from 'react';
// import { Upload, Sparkles, Video, X } from 'lucide-react';
// import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';
// import { formatCurrency } from '../../../utils/formatters';

// export default function Step5MediaPublish({
//   formData,
//   updateField,
//   handlePhotoUpload,
//   handleRemovePhoto,
//   handleLoadSamplePhotos,
//   resolvedConfiguration,
//   pricePerSqFt,
//   wfhScore,
// }) {
//   const uploadedCount = Object.keys(formData.photos || {}).length;
//   const isSale = formData.listingType === 'For Sale';

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
//         <div>
//           <h3 className="text-xs font-bold text-[#2B2B2A]">
//             Property Photos ({uploadedCount}/{PHOTO_CATEGORIES.length} uploaded)
//           </h3>
//           <p className="text-[11px] text-[#595957]">
//             Upload photos by room category for higher buyer engagement
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handleLoadSamplePhotos}
//           className="inline-flex items-center gap-1.5 rounded-xl border border-[#A57F38] bg-white px-3 py-2 text-xs font-bold text-[#760517] hover:bg-[#A57F38]/10"
//         >
//           <Sparkles className="h-3.5 w-3.5 text-[#A57F38]" />
//           <span>Load Sample Photos</span>
//         </button>
//       </div>

//       {/* Photo Grid */}
//       <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
//         {PHOTO_CATEGORIES.map((cat) => {
//           const photo = formData.photos?.[cat.key];
//           return (
//             <div
//               key={cat.key}
//               className="relative overflow-hidden rounded-2xl border border-[#E8DFD1] bg-white p-3"
//             >
//               <p className="mb-2 text-xs font-bold text-[#2B2B2A]">{cat.label}</p>
//               {photo ? (
//                 <div className="relative">
//                   <img
//                     src={photo.url}
//                     alt={cat.label}
//                     className="h-28 w-full rounded-xl object-cover"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => handleRemovePhoto(cat.key)}
//                     className="absolute right-1.5 top-1.5 rounded-full bg-black/65 p-1 text-white hover:bg-[#760517]"
//                   >
//                     <X className="h-3 w-3" />
//                   </button>
//                 </div>
//               ) : (
//                 <label className="flex h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#E8DFD1] bg-[#FAF7F2] text-center transition hover:border-[#760517]">
//                   <Upload className="mb-1 h-4 w-4 text-[#A57F38]" />
//                   <span className="text-[11px] font-semibold text-[#595957]">Upload Photo</span>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
//                     onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
//                   />
//                 </label>
//               )}
//             </div>
//           );
//         })}
//       </div>

//       {/* Video Tour Link */}
//       <div>
//         <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
//           <Video className="h-3.5 w-3.5 text-[#760517]" />
//           <span>Video Walkthrough URL (Optional)</span>
//         </label>
//         <input
//           type="url"
//           value={formData.videoTourUrl}
//           onChange={(e) => updateField('videoTourUrl', e.target.value)}
//           placeholder="https://youtube.com/watch?v=..."
//           className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
//         />
//       </div>

//       {/* Final Pre-Submit Summary */}
//       <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-4">
//         <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
//           Submission Summary (Sent to Admin Panel)
//         </h4>
//         <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
//           <div>
//             <p className="text-[#595957]">Property</p>
//             <p className="font-bold text-[#2B2B2A]">
//               {resolvedConfiguration} • {formData.projectName || '—'}
//             </p>
//           </div>
//           <div>
//             <p className="text-[#595957]">Location</p>
//             <p className="font-bold text-[#2B2B2A]">
//               {formData.locality || '—'}, {formData.city}
//             </p>
//           </div>
//           <div>
//             <p className="text-[#595957]">{isSale ? 'Expected Price' : 'Monthly Rent'}</p>
//             <p className="font-bold text-[#760517]">
//               {formatCurrency(isSale ? formData.expectedPrice : formData.monthlyRent)}
//             </p>
//             {isSale && pricePerSqFt > 0 && (
//               <p className="text-[10px] text-[#595957]">
//                 ₹{pricePerSqFt.toLocaleString('en-IN')}/{formData.areaUnit}
//               </p>
//             )}
//           </div>
//           <div>
//             <p className="text-[#595957]">WFH / Media</p>
//             <p className="font-bold text-emerald-700">
//               {wfhScore}/100 • {uploadedCount} Photos
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useMemo } from 'react';
import { Upload, Sparkles, Video, X } from 'lucide-react';
import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';
import { formatCurrency } from '../../../utils/formatters';

const FALLBACK_SAMPLE_IMAGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';

function buildDynamicPhotoCategories(formData, resolvedConfiguration, photoCategories) {
  const configText = `${resolvedConfiguration || ''} ${formData.configuration || ''} ${
    formData.customConfig || ''
  }`.trim();
  const subTypeText = `${formData.propertySubType || ''} ${formData.propertyCategory || ''}`
    .trim()
    .toLowerCase();

  const defaultSample =
    photoCategories.find((c) => c.key === 'living_room')?.sample ||
    photoCategories[0]?.sample ||
    FALLBACK_SAMPLE_IMAGE;

  const getSampleForRole = (roleKey, fallbackUrl) => {
    const matched = photoCategories.find(
      (c) =>
        c.key === roleKey ||
        c.label?.toLowerCase().includes(roleKey.replace(/_/g, ' '))
    );
    return matched?.sample || fallbackUrl || defaultSample;
  };

  // Commercial / Office / Shop check
  if (
    subTypeText.includes('shop') ||
    configText.toLowerCase().includes('shop') ||
    subTypeText.includes('retail') ||
    subTypeText.includes('showroom')
  ) {
    return [
      {
        key: 'shop_floor',
        label: 'Shop / Display Area',
        sample: getSampleForRole('living_room', defaultSample),
      },
      {
        key: 'shop_front',
        label: 'Shop Front & Entrance',
        sample: getSampleForRole('exterior', defaultSample),
      },
      {
        key: 'shop_storage',
        label: 'Storage / Back Room',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'shop_washroom',
        label: 'Washroom',
        sample: getSampleForRole('bathroom', defaultSample),
      },
    ];
  }

  if (
    subTypeText.includes('office') ||
    configText.toLowerCase().includes('office') ||
    subTypeText.includes('commercial') ||
    subTypeText.includes('co-working')
  ) {
    return [
      {
        key: 'office_workspace',
        label: 'Main Workspace / Workstations',
        sample: getSampleForRole('living_room', defaultSample),
      },
      {
        key: 'office_cabin_meeting',
        label: 'Cabin / Meeting Room',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'office_reception',
        label: 'Reception & Entrance',
        sample: getSampleForRole('exterior', defaultSample),
      },
      {
        key: 'office_washroom',
        label: 'Washroom / Pantry',
        sample: getSampleForRole('kitchen', defaultSample),
      },
    ];
  }

  // 1 RK check
  if (/\b1\s*rk\b/i.test(configText)) {
    return [
      {
        key: 'bedroom_1',
        label: '1 Bedroom (Room)',
        sample: getSampleForRole('bedroom', defaultSample),
      },
      {
        key: 'kitchen_1',
        label: '1 Kitchen Room',
        sample: getSampleForRole('kitchen', defaultSample),
      },
      {
        key: 'bathroom_1',
        label: '1 Bathroom',
        sample: getSampleForRole('bathroom', defaultSample),
      },
    ];
  }

  // N BHK check (e.g., 1 BHK, 2 BHK, 3 BHK, 4 BHK, 5+ BHK)
  const bhkMatch = configText.match(/(\d+)\s*\+?\s*bhk/i);
  if (bhkMatch) {
    const bhkCount = Math.max(1, Math.min(10, Number(bhkMatch[1]) || 1));
    const bathroomCount = Math.max(1, Number(formData.bathrooms) || 1);

    const slots = [];
    for (let i = 1; i <= bhkCount; i += 1) {
      slots.push({
        key: `bedroom_${i}`,
        label: `Bedroom ${i}`,
        sample: getSampleForRole('bedroom', defaultSample),
      });
    }

    slots.push({
      key: 'kitchen_1',
      label: 'Kitchen Room',
      sample: getSampleForRole('kitchen', defaultSample),
    });

    for (let b = 1; b <= bathroomCount; b += 1) {
      slots.push({
        key: `bathroom_${b}`,
        label: bathroomCount === 1 ? 'Bathroom' : `Bathroom ${b}`,
        sample: getSampleForRole('bathroom', defaultSample),
      });
    }

    return slots;
  }

  // Fallback to default PHOTO_CATEGORIES if configuration is custom/other
  return photoCategories;
}

export default function Step5MediaPublish({
  formData,
  updateField,
  handlePhotoUpload,
  handleRemovePhoto,
  handleLoadSamplePhotos,
  resolvedConfiguration,
  pricePerSqFt,
  wfhScore,
}) {
  const activeCategories = useMemo(
    () =>
      buildDynamicPhotoCategories(
        formData,
        resolvedConfiguration,
        PHOTO_CATEGORIES || []
      ),
    [
      formData.configuration,
      formData.customConfig,
      formData.propertySubType,
      formData.propertyCategory,
      formData.bathrooms,
      resolvedConfiguration,
    ]
  );

  const uploadedCount = activeCategories.filter(
    (cat) => Boolean(formData.photos?.[cat.key])
  ).length;
  const isSale = formData.listingType === 'For Sale';

  const handleLoadDynamicSamples = () => {
    const sampleMap = { ...(formData.photos || {}) };
    activeCategories.forEach((cat) => {
      sampleMap[cat.key] = {
        url: cat.sample || FALLBACK_SAMPLE_IMAGE,
        name: `${cat.key}_sample.jpg`,
      };
    });
    updateField('photos', sampleMap);
    if (typeof handleLoadSamplePhotos === 'function') {
      // Kept for prop compatibility without overwriting dynamic keys
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
        <div>
          <h3 className="text-xs font-bold text-[#2B2B2A]">
            Property Photos for {resolvedConfiguration || formData.propertySubType || 'Listing'} (
            {uploadedCount}/{activeCategories.length} uploaded)
          </h3>
          <p className="text-[11px] text-[#595957]">
            Photo slots automatically adapt to your selected BHK, RK, Office, or Shop configuration
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadDynamicSamples}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B7B34] bg-white px-3 py-2 text-xs font-bold text-[#731A15] transition hover:bg-[#9B7B34]/10"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
          <span>Load Sample Photos</span>
        </button>
      </div>

      {/* Dynamic Photo Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
        {activeCategories.map((cat) => {
          const photo = formData.photos?.[cat.key];
          return (
            <div
              key={cat.key}
              className="relative overflow-hidden rounded-2xl border border-[#E8DFD1] bg-white p-3"
            >
              <p className="mb-2 text-xs font-bold text-[#2B2B2A]">{cat.label}</p>
              {photo ? (
                <div className="relative">
                  <img
                    src={photo.url}
                    alt={cat.label}
                    className="h-28 w-full rounded-xl object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(cat.key)}
                    className="absolute right-1.5 top-1.5 rounded-full bg-black/65 p-1 text-white transition hover:bg-[#731A15]"
                    title={`Remove ${cat.label} photo`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <label className="flex h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#E8DFD1] bg-[#FAF7F2] text-center transition hover:border-[#731A15]">
                  <Upload className="mb-1 h-4 w-4 text-[#9B7B34]" />
                  <span className="text-[11px] font-semibold text-[#595957]">
                    Upload {cat.label}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(cat.key, e.target.files?.[0])}
                  />
                </label>
              )}
            </div>
          );
        })}
      </div>

      {/* Video Tour Link */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
          <Video className="h-3.5 w-3.5 text-[#731A15]" />
          <span>Video Walkthrough URL (Optional)</span>
        </label>
        <input
          type="url"
          value={formData.videoTourUrl}
          onChange={(e) => updateField('videoTourUrl', e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#731A15]"
        />
      </div>

      {/* Final Pre-Submit Summary */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-4">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#9B7B34]">
          Submission Summary (Sent to Admin Panel)
        </h4>
        <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div>
            <p className="text-[#595957]">Property</p>
            <p className="font-bold text-[#2B2B2A]">
              {resolvedConfiguration} • {formData.projectName || '—'}
            </p>
          </div>
          <div>
            <p className="text-[#595957]">Location</p>
            <p className="font-bold text-[#2B2B2A]">
              {formData.locality || '—'}, {formData.city}
            </p>
          </div>
          <div>
            <p className="text-[#595957]">{isSale ? 'Expected Price' : 'Monthly Rent'}</p>
            <p className="font-bold text-[#731A15]">
              {formatCurrency(isSale ? formData.expectedPrice : formData.monthlyRent)}
            </p>
            {isSale && pricePerSqFt > 0 && (
              <p className="text-[10px] text-[#595957]">
                ₹{pricePerSqFt.toLocaleString('en-IN')}/{formData.areaUnit}
              </p>
            )}
          </div>
          <div>
            <p className="text-[#595957]">WFH / Media</p>
            <p className="font-bold text-emerald-700">
              {wfhScore}/100 • {uploadedCount}/{activeCategories.length} Photos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}