// import React, { useMemo, useRef, useState } from 'react';
// import {
//   Upload,
//   Sparkles,
//   Video,
//   X,
//   FolderOpen,
//   Images,
//   AlertCircle,
//   Loader2,
// } from 'lucide-react';

// import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';

// const FALLBACK_SAMPLE_IMAGE =
//   'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';

// const BLOCKED_NAME_REGEX =
//   /\b(screenshot|receipt|invoice|bill|aadhaar|pan|passport|license|document|doc|pdf|meme|selfie|logo|qr|barcode)\b/i;

// const NON_PROPERTY_CLASSES = [
//   'web site',
//   'menu',
//   'comic book',
//   'crossword',
//   'envelope',
//   'cellular telephone',
//   'laptop',
//   'desktop computer',
//   'screen',
//   'monitor',
//   'sunglasses',
//   'shoe',
//   'sneaker',
//   'sandal',
//   'jersey',
//   'suit',
//   'bikini',
//   'car',
//   'sports car',
//   'minivan',
//   'motorcycle',
//   'bicycle',
//   'dog',
//   'cat',
//   'bird',
//   'pizza',
//   'burger',
//   'coffee mug',
// ];

// let mobilenetModelPromise = null;

// async function getClassifierModel() {
//   if (mobilenetModelPromise) return mobilenetModelPromise;

//   mobilenetModelPromise = (async () => {
//     try {
//       const tf = await import('@tensorflow/tfjs');
//       const mobilenet = await import('@tensorflow-models/mobilenet');
//       await tf.ready();
//       return await mobilenet.load({ version: 2, alpha: 0.5 });
//     } catch {
//       return null;
//     }
//   })();

//   return mobilenetModelPromise;
// }

// function pickBestSlotByType(preferredGroup, activeCategories, currentCounts) {
//   const pool = activeCategories.filter((cat) =>
//     preferredGroup.some((token) =>
//       `${cat.key} ${cat.label}`.toLowerCase().includes(token)
//     )
//   );
//   const candidates = pool.length ? pool : activeCategories;
//   if (!candidates.length) return null;

//   const empty = candidates.find((c) => (currentCounts[c.key] || 0) === 0);
//   if (empty) return empty.key;

//   let best = candidates[0];
//   let min = currentCounts[best.key] || 0;
//   for (let i = 1; i < candidates.length; i += 1) {
//     const count = currentCounts[candidates[i].key] || 0;
//     if (count < min) {
//       min = count;
//       best = candidates[i];
//     }
//   }
//   return best.key;
// }

// function classifyImageElement(imgEl, fileName, activeCategories, currentCounts, predictions) {
//   const cleanName = String(fileName || '').toLowerCase().replace(/[_-]+/g, ' ');
//   if (BLOCKED_NAME_REGEX.test(cleanName)) {
//     return { allowed: false, reason: 'Document/screenshot file blocked' };
//   }

//   // Aspect ratio sanity check for extreme UI screenshots/banners
//   const ratio = imgEl.naturalWidth && imgEl.naturalHeight
//     ? imgEl.naturalWidth / imgEl.naturalHeight
//     : 1;
//   if (ratio > 3.2 || ratio < 0.3) {
//     return { allowed: false, reason: 'Banner/screenshot aspect ratio blocked' };
//   }

//   const preds = Array.isArray(predictions) ? predictions : [];
//   const topLabel = (preds[0]?.className || '').toLowerCase();
//   const combinedLabels = preds.map((p) => p.className.toLowerCase()).join(' ');

//   if (
//     NON_PROPERTY_CLASSES.some((bad) => topLabel.includes(bad)) &&
//     !/room|kitchen|bath|wash|bed|table|desk|sofa|couch|interior/i.test(combinedLabels)
//   ) {
//     return { allowed: false, reason: `Non-property image (${preds[0]?.className})` };
//   }

//   // Kitchen detection
//   if (/stove|oven|microwave|toaster|espresso|dishwasher|sink|fridge|refrigerator|counter|kitchen|pantry/i.test(combinedLabels)) {
//     return {
//       allowed: true,
//       slotKey: pickBestSlotByType(['kitchen', 'pantry'], activeCategories, currentCounts),
//       detectedType: 'Kitchen',
//     };
//   }

//   // Bathroom detection
//   if (/tub|bathtub|shower|toilet|washbasin|bidet|bathroom|washroom|sauna|towel/i.test(combinedLabels)) {
//     return {
//       allowed: true,
//       slotKey: pickBestSlotByType(['bathroom', 'washroom'], activeCategories, currentCounts),
//       detectedType: 'Bathroom',
//     };
//   }

//   // Bedroom / interior room detection
//   if (/bedroom|bed|pillow|quilt|mattress|wardrobe|nightstand|lamp|curtain|couch|sofa|studio|home|room|cabin|office/i.test(combinedLabels)) {
//     return {
//       allowed: true,
//       slotKey: pickBestSlotByType(['bedroom', 'cabin', 'meeting', 'storage', 'room'], activeCategories, currentCounts),
//       detectedType: 'Bedroom / Room',
//     };
//   }

//   // Fallback if model couldn't load: allow only if it's a normal landscape/square photo
//   if (!preds.length) {
//     return {
//       allowed: true,
//       slotKey: pickBestSlotByType(['bedroom', 'room'], activeCategories, currentCounts),
//       detectedType: 'Room (Fallback)',
//     };
//   }

//   return {
//     allowed: false,
//     reason: `Not recognized as a room (${preds[0]?.className || 'unknown'})`,
//   };
// }

// function loadImageFromUrl(url) {
//   return new Promise((resolve, reject) => {
//     const img = new Image();
//     img.crossOrigin = 'anonymous';
//     img.onload = () => resolve(img);
//     img.onerror = reject;
//     img.src = url;
//   });
// }

// function buildRoomOnlyCategories(formData, resolvedConfiguration, photoCategories) {
//   const configText = `${resolvedConfiguration || ''} ${formData.configuration || ''} ${formData.customConfig || ''}`.trim();
//   const subTypeText = `${formData.propertySubType || ''} ${formData.propertyCategory || ''}`.trim().toLowerCase();

//   const defaultSample =
//     photoCategories.find((c) => c.key === 'bedroom')?.sample ||
//     photoCategories[0]?.sample ||
//     FALLBACK_SAMPLE_IMAGE;

//   const getSampleForRole = (roleKey, fallbackUrl) => {
//     const matched = photoCategories.find(
//       (c) => c.key === roleKey || c.label?.toLowerCase().includes(roleKey.replace(/_/g, ' '))
//     );
//     return matched?.sample || fallbackUrl || defaultSample;
//   };

//   if (subTypeText.includes('shop') || configText.toLowerCase().includes('shop') || subTypeText.includes('retail') || subTypeText.includes('showroom')) {
//     return [
//       { key: 'shop_storage', label: 'Storage Room', sample: getSampleForRole('bedroom', defaultSample) },
//       { key: 'shop_washroom', label: 'Washroom', sample: getSampleForRole('bathroom', defaultSample) },
//     ];
//   }

//   if (subTypeText.includes('office') || configText.toLowerCase().includes('office') || subTypeText.includes('commercial') || subTypeText.includes('co-working')) {
//     return [
//       { key: 'office_cabin_meeting', label: 'Cabin / Meeting Room', sample: getSampleForRole('bedroom', defaultSample) },
//       { key: 'office_washroom', label: 'Washroom / Pantry', sample: getSampleForRole('kitchen', defaultSample) },
//     ];
//   }

//   if (/\b1\s*rk\b/i.test(configText)) {
//     return [
//       { key: 'bedroom_1', label: '1 Bedroom (Room)', sample: getSampleForRole('bedroom', defaultSample) },
//       { key: 'kitchen_1', label: '1 Kitchen Room', sample: getSampleForRole('kitchen', defaultSample) },
//       { key: 'bathroom_1', label: '1 Bathroom', sample: getSampleForRole('bathroom', defaultSample) },
//     ];
//   }

//   const bhkMatch = configText.match(/(\d+)\s*\+?\s*bhk/i);
//   if (bhkMatch) {
//     const bhkCount = Math.max(1, Math.min(10, Number(bhkMatch[1]) || 1));
//     const bathroomCount = Math.max(1, Math.min(20, Number(formData.bathrooms) || 1));
//     const slots = [];

//     for (let i = 1; i <= bhkCount; i += 1) {
//       slots.push({ key: `bedroom_${i}`, label: `Bedroom ${i}`, sample: getSampleForRole('bedroom', defaultSample) });
//     }
//     slots.push({ key: 'kitchen_1', label: 'Kitchen Room', sample: getSampleForRole('kitchen', defaultSample) });
//     for (let b = 1; b <= bathroomCount; b += 1) {
//       slots.push({
//         key: `bathroom_${b}`,
//         label: bathroomCount === 1 ? 'Bathroom' : `Bathroom ${b}`,
//         sample: getSampleForRole('bathroom', defaultSample),
//       });
//     }
//     return slots;
//   }

//   return (photoCategories || []).filter((cat) =>
//     /room|kitchen|bath|washroom|cabin|pantry|storage/i.test(`${cat.key || ''} ${cat.label || ''}`)
//   );
// }

// function normalizePhotosByCategory(rawPhotos, activeCategories) {
//   const map = {};
//   activeCategories.forEach((cat) => {
//     map[cat.key] = [];
//   });
//   if (!rawPhotos || typeof rawPhotos !== 'object') return map;

//   Object.entries(rawPhotos).forEach(([key, value]) => {
//     if (!map[key]) map[key] = [];
//     if (Array.isArray(value)) map[key] = value.filter(Boolean);
//     else if (value && typeof value === 'object' && value.url) map[key] = [value];
//   });
//   return map;
// }

// export function validateRoomPhotos(
//   formData = {},
//   resolvedConfiguration = '',
//   photoCategories = PHOTO_CATEGORIES || [],
//   existingErrors = {}
// ) {
//   const errors = { ...existingErrors };
//   const activeCategories = buildRoomOnlyCategories(formData, resolvedConfiguration, photoCategories);
//   const grouped = normalizePhotosByCategory(formData.photos, activeCategories);
//   const count = activeCategories.reduce((sum, cat) => sum + (grouped[cat.key]?.length || 0), 0);
//   if (count === 0) {
//     errors.photos = 'At least one room photo is mandatory before submitting.';
//   }
//   return errors;
// }

// export default function Step5MediaPublish({
//   formData = {},
//   stepErrors = {},
//   updateField,
//   handlePhotoUpload,
//   handleRemovePhoto,
//   handleLoadSamplePhotos,
//   resolvedConfiguration,
// }) {
//   const batchInputRef = useRef(null);
//   const [isScanning, setIsScanning] = useState(false);
//   const [lastBatchReport, setLastBatchReport] = useState([]);
//   const [rejectedFiles, setRejectedFiles] = useState([]);

//   const activeCategories = useMemo(
//     () => buildRoomOnlyCategories(formData, resolvedConfiguration, PHOTO_CATEGORIES || []),
//     [
//       formData.configuration,
//       formData.customConfig,
//       formData.propertySubType,
//       formData.propertyCategory,
//       formData.bathrooms,
//       resolvedConfiguration,
//     ]
//   );

//   const groupedPhotos = useMemo(
//     () => normalizePhotosByCategory(formData.photos, activeCategories),
//     [formData.photos, activeCategories]
//   );

//   const totalUploadedPhotos = useMemo(
//     () => activeCategories.reduce((sum, cat) => sum + (groupedPhotos[cat.key]?.length || 0), 0),
//     [activeCategories, groupedPhotos]
//   );

//   const populatedSectionsCount = useMemo(
//     () => activeCategories.filter((cat) => (groupedPhotos[cat.key]?.length || 0) > 0).length,
//     [activeCategories, groupedPhotos]
//   );

//   const commitGroupedPhotos = (nextMap) => {
//     updateField('photos', nextMap);
//   };

//   const processFilesAutoDetect = async (fileList, forcedSlotKey = null) => {
//     const files = Array.from(fileList || []).filter((file) => file.type.startsWith('image/'));
//     if (!files.length || !activeCategories.length) return;

//     setIsScanning(true);
//     const model = await getClassifierModel();

//     const nextMap = {};
//     const currentCounts = {};
//     activeCategories.forEach((cat) => {
//       const existing = [...(groupedPhotos[cat.key] || [])];
//       nextMap[cat.key] = existing;
//       currentCounts[cat.key] = existing.length;
//     });

//     const summary = [];
//     const blocked = [];

//     for (let idx = 0; idx < files.length; idx += 1) {
//       const file = files[idx];
//       const objectUrl = URL.createObjectURL(file);

//       try {
//         const imgEl = await loadImageFromUrl(objectUrl);
//         const predictions = model ? await model.classify(imgEl, 5) : [];
//         const result = classifyImageElement(imgEl, file.name, activeCategories, currentCounts, predictions);

//         if (!result.allowed) {
//           URL.revokeObjectURL(objectUrl);
//           blocked.push(`${file.name} (${result.reason})`);
//           continue;
//         }

//         const targetKey = forcedSlotKey || result.slotKey;
//         const targetCat = activeCategories.find((c) => c.key === targetKey) || activeCategories[0];

//         const item = {
//           id: `${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
//           url: objectUrl,
//           name: file.name,
//           file,
//           detectedType: result.detectedType,
//         };

//         nextMap[targetCat.key] = [...(nextMap[targetCat.key] || []), item];
//         currentCounts[targetCat.key] = (currentCounts[targetCat.key] || 0) + 1;
//         summary.push({ fileName: file.name, roomLabel: targetCat.label });

//         if (typeof handlePhotoUpload === 'function') {
//           handlePhotoUpload(targetCat.key, file);
//         }
//       } catch {
//         URL.revokeObjectURL(objectUrl);
//         blocked.push(`${file.name} (invalid image)`);
//       }
//     }

//     setLastBatchReport(summary);
//     setRejectedFiles(blocked);
//     if (summary.length > 0) {
//       commitGroupedPhotos(nextMap);
//     }
//     setIsScanning(false);
//   };

//   const handleRemoveItem = (categoryKey, itemId) => {
//     const currentList = groupedPhotos[categoryKey] || [];
//     const targetItem = currentList.find((p) => p.id === itemId);
//     if (targetItem?.url?.startsWith('blob:')) {
//       URL.revokeObjectURL(targetItem.url);
//     }
//     commitGroupedPhotos({
//       ...groupedPhotos,
//       [categoryKey]: currentList.filter((p) => p.id !== itemId),
//     });
//     if (typeof handleRemovePhoto === 'function') {
//       handleRemovePhoto(categoryKey, itemId);
//     }
//   };

//   const handleReassignPhoto = (fromKey, itemId, toKey) => {
//     if (!toKey || fromKey === toKey) return;
//     const fromList = groupedPhotos[fromKey] || [];
//     const movingItem = fromList.find((p) => p.id === itemId);
//     if (!movingItem) return;
//     commitGroupedPhotos({
//       ...groupedPhotos,
//       [fromKey]: fromList.filter((p) => p.id !== itemId),
//       [toKey]: [...(groupedPhotos[toKey] || []), movingItem],
//     });
//   };

//   const handleLoadDynamicSamples = () => {
//     const nextMap = {};
//     activeCategories.forEach((cat, index) => {
//       nextMap[cat.key] = [
//         {
//           id: `sample_${cat.key}_${index}`,
//           url: cat.sample || FALLBACK_SAMPLE_IMAGE,
//           name: `${cat.key}_sample.jpg`,
//           isSample: true,
//         },
//       ];
//     });
//     setLastBatchReport([]);
//     setRejectedFiles([]);
//     commitGroupedPhotos(nextMap);
//     if (typeof handleLoadSamplePhotos === 'function') {
//       handleLoadSamplePhotos(nextMap);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* HEADER BAR */}
//       <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
//         <div>
//           <h3 className="text-xs font-bold text-[#2B2B2A]">
//             Room Photos (Mandatory) for{' '}
//             {resolvedConfiguration || formData.propertySubType || 'Listing'}{' '}
//             <span className="text-[#731A15]">*</span> ({totalUploadedPhotos}{' '}
//             room photos across {populatedSectionsCount}/{activeCategories.length}{' '}
//             rooms)
//           </h3>
//           <p className="text-[11px] text-[#595957]">
//             File rename ki zaroorat nahi — auto-detect karke Bedroom, Kitchen aur
//             Bathroom mein arrange hota hai; non-room photos block hoti hain.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handleLoadDynamicSamples}
//           className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B7B34] bg-white px-3 py-2 text-xs font-bold text-[#731A15] transition hover:bg-[#9B7B34]/10"
//         >
//           <Sparkles className="h-3.5 w-3.5 text-[#9B7B34]" />
//           <span>Load Sample Photos</span>
//         </button>
//       </div>

//       {stepErrors.photos && (
//         <div className="rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 px-4 py-2.5 text-xs font-bold text-[#731A15]">
//           {stepErrors.photos}
//         </div>
//       )}

//       {/* AUTO-DETECT BULK UPLOADER */}
//       <div className="rounded-2xl border-2 border-dashed border-[#A57F38]/60 bg-white p-5">
//         <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
//           <div className="flex items-start gap-3.5">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF7F2] text-[#731A15]">
//               {isScanning ? (
//                 <Loader2 className="h-5 w-5 animate-spin text-[#9B7B34]" />
//               ) : (
//                 <Images className="h-5 w-5 text-[#9B7B34]" />
//               )}
//             </div>
//             <div>
//               <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
//                 Auto-Detect Room Photos Upload <span className="text-[#731A15]">*</span>
//               </h4>
//               <p className="mt-1 text-xs text-[#2B2B2A]">
//                 Ek saath photos select karein (rename zaroori nahi). Room photos
//                 automatically apne slots mein arrange hongi.
//               </p>
//               <p className="mt-1 text-[11px] text-[#595957]">
//                 Slots: {activeCategories.map((c) => c.label).join(', ') || 'Rooms'}
//               </p>
//             </div>
//           </div>

//           <div className="shrink-0">
//             <input
//               ref={batchInputRef}
//               type="file"
//               accept="image/*"
//               multiple
//               className="hidden"
//               onChange={(e) => {
//                 processFilesAutoDetect(e.target.files, null);
//                 e.target.value = '';
//               }}
//             />
//             <button
//               type="button"
//               disabled={isScanning}
//               onClick={() => batchInputRef.current?.click()}
//               className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#5c1410] disabled:opacity-60"
//             >
//               <Upload className="h-4 w-4" />
//               <span>{isScanning ? 'Detecting...' : 'Select Room Photos'}</span>
//             </button>
//           </div>
//         </div>

//         {rejectedFiles.length > 0 && (
//           <div className="mt-4 rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 p-3">
//             <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
//               <AlertCircle className="h-3.5 w-3.5 shrink-0" />
//               <span>Blocked: {rejectedFiles.join(' | ')}</span>
//             </p>
//           </div>
//         )}

//         {lastBatchReport.length > 0 && (
//           <div className="mt-4 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3">
//             <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
//               <FolderOpen className="h-3.5 w-3.5 text-[#9B7B34]" />
//               <span>Auto-arranged {lastBatchReport.length} photos:</span>
//             </p>
//             <div className="flex flex-wrap gap-1.5">
//               {lastBatchReport.map((entry, idx) => (
//                 <span
//                   key={`${entry.fileName}_${idx}`}
//                   className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD1] bg-white px-2.5 py-1 text-[11px] text-[#2B2B2A]"
//                 >
//                   <span className="max-w-[140px] truncate font-medium text-[#595957]">
//                     {entry.fileName}
//                   </span>
//                   <span className="font-bold text-[#9B7B34]">→</span>
//                   <span className="font-bold text-[#731A15]">{entry.roomLabel}</span>
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* SEPARATE DIV FOR EVERY ROOM */}
//       <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//         {activeCategories.map((cat) => {
//           const sectionPhotos = groupedPhotos[cat.key] || [];
//           return (
//             <div
//               key={cat.key}
//               className="flex flex-col justify-between rounded-2xl border border-[#E8DFD1] bg-white p-4"
//             >
//               <div>
//                 <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E8DFD1] pb-2.5">
//                   <div>
//                     <h4 className="text-xs font-extrabold text-[#2B2B2A]">{cat.label}</h4>
//                     <p className="text-[11px] text-[#595957]">
//                       {sectionPhotos.length} {sectionPhotos.length === 1 ? 'photo' : 'photos'}
//                     </p>
//                   </div>

//                   <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#9B7B34] bg-[#FAF7F2] px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:bg-[#9B7B34]/10">
//                     <Upload className="h-3 w-3 text-[#9B7B34]" />
//                     <span>+ Add Photos</span>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       multiple
//                       className="hidden"
//                       onChange={(e) => {
//                         processFilesAutoDetect(e.target.files, cat.key);
//                         e.target.value = '';
//                       }}
//                     />
//                   </label>
//                 </div>

//                 {sectionPhotos.length > 0 ? (
//                   <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
//                     {sectionPhotos.map((photo) => (
//                       <div
//                         key={photo.id}
//                         className="group relative overflow-hidden rounded-xl border border-[#E8DFD1] bg-[#FAF7F2]"
//                       >
//                         <img
//                           src={photo.url}
//                           alt={`${cat.label} - ${photo.name}`}
//                           className="h-24 w-full object-cover"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => handleRemoveItem(cat.key, photo.id)}
//                           className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white transition hover:bg-[#731A15]"
//                           title={`Remove from ${cat.label}`}
//                         >
//                           <X className="h-3 w-3" />
//                         </button>
//                         <div className="p-1.5">
//                           <p className="truncate text-[10px] font-semibold text-[#2B2B2A]">
//                             {photo.name}
//                           </p>
//                           <select
//                             aria-label={`Move ${photo.name} to another room`}
//                             value={cat.key}
//                             onChange={(e) => handleReassignPhoto(cat.key, photo.id, e.target.value)}
//                             className="mt-1 w-full rounded-md border border-[#E8DFD1] bg-white px-1.5 py-1 text-[10px] font-semibold text-[#595957] outline-none focus:border-[#731A15]"
//                           >
//                             {activeCategories.map((target) => (
//                               <option key={target.key} value={target.key}>
//                                 Room: {target.label}
//                               </option>
//                             ))}
//                           </select>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-[#E8DFD1] bg-[#FAF7F2]/60 text-[11px] text-[#595957]">
//                     No {cat.label.toLowerCase()} photos yet
//                   </div>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* VIDEO TOUR URL */}
//       <div>
//         <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
//           <Video className="h-3.5 w-3.5 text-[#731A15]" />
//           <span>Video Walkthrough URL (Optional)</span>
//         </label>
//         <input
//           type="url"
//           value={formData.videoTourUrl || ''}
//           onChange={(e) => updateField('videoTourUrl', e.target.value)}
//           placeholder="https://youtube.com/watch?v=..."
//           className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
//         />
//       </div>
//     </div>
//   );
// }



import React, { useMemo, useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Video,
  X,
  FolderOpen,
  Images,
  AlertCircle,
  Loader2,
} from 'lucide-react';

import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';

const FALLBACK_SAMPLE_IMAGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';

const BLOCKED_NAME_REGEX =
  /\b(screenshot|receipt|invoice|bill|aadhaar|pan|passport|license|document|doc|pdf|meme|selfie|logo|qr|barcode)\b/i;

const NON_PROPERTY_CLASSES = [
  'web site',
  'menu',
  'comic book',
  'crossword',
  'envelope',
  'cellular telephone',
  'laptop',
  'desktop computer',
  'screen',
  'monitor',
  'sunglasses',
  'shoe',
  'sneaker',
  'sandal',
  'jersey',
  'suit',
  'bikini',
  'car',
  'sports car',
  'minivan',
  'motorcycle',
  'bicycle',
  'dog',
  'cat',
  'bird',
  'pizza',
  'burger',
  'coffee mug',
];

let mobilenetModelPromise = null;

async function getClassifierModel() {
  if (mobilenetModelPromise) return mobilenetModelPromise;

  mobilenetModelPromise = (async () => {
    try {
      const tf = await import('@tensorflow/tfjs');
      const mobilenet = await import('@tensorflow-models/mobilenet');
      await tf.ready();
      return await mobilenet.load({ version: 2, alpha: 0.5 });
    } catch {
      return null;
    }
  })();

  return mobilenetModelPromise;
}

function pickBestSlotByType(preferredGroup, activeCategories, currentCounts, strictOnly = false) {
  const pool = activeCategories.filter((cat) =>
    preferredGroup.some((token) =>
      `${cat.key} ${cat.label}`.toLowerCase().includes(token)
    )
  );
  if (!pool.length) {
    return strictOnly ? null : activeCategories[0]?.key || null;
  }

  const empty = pool.find((c) => (currentCounts[c.key] || 0) === 0);
  if (empty) return empty.key;

  let best = pool[0];
  let min = currentCounts[best.key] || 0;
  for (let i = 1; i < pool.length; i += 1) {
    const count = currentCounts[pool[i].key] || 0;
    if (count < min) {
      min = count;
      best = pool[i];
    }
  }
  return best.key;
}

function classifyImageElement(imgEl, fileName, activeCategories, currentCounts, predictions, forcedSlotKey = null) {
  const cleanName = String(fileName || '').toLowerCase().replace(/[_-]+/g, ' ');
  if (BLOCKED_NAME_REGEX.test(cleanName)) {
    return { allowed: false, reason: 'Document/screenshot file blocked' };
  }

  // Aspect ratio sanity check for extreme UI screenshots/banners
  const ratio = imgEl.naturalWidth && imgEl.naturalHeight
    ? imgEl.naturalWidth / imgEl.naturalHeight
    : 1;
  if (ratio > 3.2 || ratio < 0.3) {
    return { allowed: false, reason: 'Banner/screenshot aspect ratio blocked' };
  }

  const preds = Array.isArray(predictions) ? predictions : [];
  const topLabel = (preds[0]?.className || '').toLowerCase();
  const combinedLabels = preds.map((p) => p.className.toLowerCase()).join(' ');

  if (
    NON_PROPERTY_CLASSES.some((bad) => topLabel.includes(bad)) &&
    !/room|kitchen|bath|wash|bed|table|desk|sofa|couch|interior/i.test(combinedLabels)
  ) {
    return { allowed: false, reason: `Non-property image (${preds[0]?.className})` };
  }

  const isBathroomSlot = Boolean(
    forcedSlotKey && /bath|washroom/i.test(forcedSlotKey)
  );
  const isKitchenSlot = Boolean(
    forcedSlotKey && /kitchen|pantry/i.test(forcedSlotKey)
  );

  // Kitchen detection
  if (/stove|oven|microwave|toaster|espresso|dishwasher|sink|fridge|refrigerator|counter|kitchen|pantry/i.test(combinedLabels)) {
    if (isBathroomSlot) {
      return { allowed: false, reason: 'Kitchen photo cannot be placed in Bathroom slot' };
    }
    return {
      allowed: true,
      slotKey: pickBestSlotByType(['kitchen', 'pantry'], activeCategories, currentCounts),
      detectedType: 'Kitchen',
    };
  }

  // Bathroom detection (strictly bathroom/washroom slot only)
  if (/tub|bathtub|shower|toilet|washbasin|bidet|bathroom|washroom|sauna|towel/i.test(combinedLabels)) {
    const bathSlot = pickBestSlotByType(['bathroom', 'washroom'], activeCategories, currentCounts, true);
    if (!bathSlot) {
      return { allowed: false, reason: 'No Bathroom slot available for bathroom photo' };
    }
    if (isKitchenSlot) {
      return { allowed: false, reason: 'Bathroom photo cannot be placed in Kitchen slot' };
    }
    return {
      allowed: true,
      slotKey: bathSlot,
      detectedType: 'Bathroom',
    };
  }

  // Bedroom / interior room detection
  if (/bedroom|bed|pillow|quilt|mattress|wardrobe|nightstand|lamp|curtain|couch|sofa|studio|home|room|cabin|office/i.test(combinedLabels)) {
    if (isBathroomSlot) {
      return { allowed: false, reason: 'Only bathroom photos are allowed in Bathroom slot' };
    }
    return {
      allowed: true,
      slotKey: pickBestSlotByType(['bedroom', 'cabin', 'meeting', 'storage', 'room'], activeCategories, currentCounts),
      detectedType: 'Bedroom / Room',
    };
  }

  // Fallback if model couldn't load
  if (!preds.length) {
    if (isBathroomSlot) {
      const bathSlot = pickBestSlotByType(['bathroom', 'washroom'], activeCategories, currentCounts, true);
      if (!bathSlot) {
        return { allowed: false, reason: 'No Bathroom slot available' };
      }
      return { allowed: true, slotKey: bathSlot, detectedType: 'Bathroom (Fallback)' };
    }
    return {
      allowed: true,
      slotKey: pickBestSlotByType(['bedroom', 'room'], activeCategories, currentCounts),
      detectedType: 'Room (Fallback)',
    };
  }

  return {
    allowed: false,
    reason: `Not recognized as a room (${preds[0]?.className || 'unknown'})`,
  };
}

function loadImageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function buildRoomOnlyCategories(formData, resolvedConfiguration, photoCategories) {
  const configText = `${resolvedConfiguration || ''} ${formData.configuration || ''} ${formData.customConfig || ''}`.trim();
  const subTypeText = `${formData.propertySubType || ''} ${formData.propertyCategory || ''}`.trim().toLowerCase();

  const defaultSample =
    photoCategories.find((c) => c.key === 'bedroom')?.sample ||
    photoCategories[0]?.sample ||
    FALLBACK_SAMPLE_IMAGE;

  const getSampleForRole = (roleKey, fallbackUrl) => {
    const matched = photoCategories.find(
      (c) => c.key === roleKey || c.label?.toLowerCase().includes(roleKey.replace(/_/g, ' '))
    );
    return matched?.sample || fallbackUrl || defaultSample;
  };

  if (subTypeText.includes('shop') || configText.toLowerCase().includes('shop') || subTypeText.includes('retail') || subTypeText.includes('showroom')) {
    return [
      { key: 'shop_storage', label: 'Storage Room', sample: getSampleForRole('bedroom', defaultSample) },
      { key: 'shop_washroom', label: 'Washroom', sample: getSampleForRole('bathroom', defaultSample) },
    ];
  }

  if (subTypeText.includes('office') || configText.toLowerCase().includes('office') || subTypeText.includes('commercial') || subTypeText.includes('co-working')) {
    return [
      { key: 'office_cabin_meeting', label: 'Cabin / Meeting Room', sample: getSampleForRole('bedroom', defaultSample) },
      { key: 'office_washroom', label: 'Washroom / Pantry', sample: getSampleForRole('kitchen', defaultSample) },
    ];
  }

  if (/\b1\s*rk\b/i.test(configText)) {
    return [
      { key: 'bedroom_1', label: '1 Bedroom (Room)', sample: getSampleForRole('bedroom', defaultSample) },
      { key: 'kitchen_1', label: '1 Kitchen Room', sample: getSampleForRole('kitchen', defaultSample) },
      { key: 'bathroom_1', label: '1 Bathroom', sample: getSampleForRole('bathroom', defaultSample) },
    ];
  }

  const bhkMatch = configText.match(/(\d+)\s*\+?\s*bhk/i);
  if (bhkMatch) {
    const bhkCount = Math.max(1, Math.min(10, Number(bhkMatch[1]) || 1));
    const bathroomCount = Math.max(1, Math.min(20, Number(formData.bathrooms) || 1));
    const slots = [];

    for (let i = 1; i <= bhkCount; i += 1) {
      slots.push({ key: `bedroom_${i}`, label: `Bedroom ${i}`, sample: getSampleForRole('bedroom', defaultSample) });
    }
    slots.push({ key: 'kitchen_1', label: 'Kitchen Room', sample: getSampleForRole('kitchen', defaultSample) });
    for (let b = 1; b <= bathroomCount; b += 1) {
      slots.push({
        key: `bathroom_${b}`,
        label: bathroomCount === 1 ? 'Bathroom' : `Bathroom ${b}`,
        sample: getSampleForRole('bathroom', defaultSample),
      });
    }
    return slots;
  }

  return (photoCategories || []).filter((cat) =>
    /room|kitchen|bath|washroom|cabin|pantry|storage/i.test(`${cat.key || ''} ${cat.label || ''}`)
  );
}

function normalizePhotosByCategory(rawPhotos, activeCategories) {
  const map = {};
  activeCategories.forEach((cat) => {
    map[cat.key] = [];
  });
  if (!rawPhotos || typeof rawPhotos !== 'object') return map;

  Object.entries(rawPhotos).forEach(([key, value]) => {
    if (!map[key]) map[key] = [];
    if (Array.isArray(value)) map[key] = value.filter(Boolean);
    else if (value && typeof value === 'object' && value.url) map[key] = [value];
  });
  return map;
}

export function validateRoomPhotos(
  formData = {},
  resolvedConfiguration = '',
  photoCategories = PHOTO_CATEGORIES || [],
  existingErrors = {}
) {
  const errors = { ...existingErrors };
  const activeCategories = buildRoomOnlyCategories(formData, resolvedConfiguration, photoCategories);
  const grouped = normalizePhotosByCategory(formData.photos, activeCategories);
  const count = activeCategories.reduce((sum, cat) => sum + (grouped[cat.key]?.length || 0), 0);
  if (count === 0) {
    errors.photos = 'At least one room photo is mandatory before submitting.';
  }
  return errors;
}

export default function Step5MediaPublish({
  formData = {},
  stepErrors = {},
  updateField,
  handlePhotoUpload,
  handleRemovePhoto,
  handleLoadSamplePhotos,
  resolvedConfiguration,
}) {
  const batchInputRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [lastBatchReport, setLastBatchReport] = useState([]);
  const [rejectedFiles, setRejectedFiles] = useState([]);

  const activeCategories = useMemo(
    () => buildRoomOnlyCategories(formData, resolvedConfiguration, PHOTO_CATEGORIES || []),
    [
      formData.configuration,
      formData.customConfig,
      formData.propertySubType,
      formData.propertyCategory,
      formData.bathrooms,
      resolvedConfiguration,
    ]
  );

  const groupedPhotos = useMemo(
    () => normalizePhotosByCategory(formData.photos, activeCategories),
    [formData.photos, activeCategories]
  );

  const totalUploadedPhotos = useMemo(
    () => activeCategories.reduce((sum, cat) => sum + (groupedPhotos[cat.key]?.length || 0), 0),
    [activeCategories, groupedPhotos]
  );

  const populatedSectionsCount = useMemo(
    () => activeCategories.filter((cat) => (groupedPhotos[cat.key]?.length || 0) > 0).length,
    [activeCategories, groupedPhotos]
  );

  const visibleCategories = useMemo(
    () => activeCategories.filter((cat) => (groupedPhotos[cat.key]?.length || 0) > 0),
    [activeCategories, groupedPhotos]
  );

  const commitGroupedPhotos = (nextMap) => {
    updateField('photos', nextMap);
  };

  const processFilesAutoDetect = async (fileList, forcedSlotKey = null) => {
    const files = Array.from(fileList || []).filter((file) => file.type.startsWith('image/'));
    if (!files.length || !activeCategories.length) return;

    setIsScanning(true);
    const model = await getClassifierModel();

    const nextMap = {};
    const currentCounts = {};
    activeCategories.forEach((cat) => {
      const existing = [...(groupedPhotos[cat.key] || [])];
      nextMap[cat.key] = existing;
      currentCounts[cat.key] = existing.length;
    });

    const summary = [];
    const blocked = [];

    for (let idx = 0; idx < files.length; idx += 1) {
      const file = files[idx];
      const objectUrl = URL.createObjectURL(file);

      try {
        const imgEl = await loadImageFromUrl(objectUrl);
        const predictions = model ? await model.classify(imgEl, 5) : [];
        const result = classifyImageElement(
          imgEl,
          file.name,
          activeCategories,
          currentCounts,
          predictions,
          forcedSlotKey
        );

        if (!result.allowed) {
          URL.revokeObjectURL(objectUrl);
          blocked.push(`${file.name} (${result.reason})`);
          continue;
        }

        const targetKey = forcedSlotKey || result.slotKey;
        const targetCat = activeCategories.find((c) => c.key === targetKey);
        if (!targetCat) {
          URL.revokeObjectURL(objectUrl);
          blocked.push(`${file.name} (matching room slot not found)`);
          continue;
        }

        const item = {
          id: `${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
          url: objectUrl,
          name: file.name,
          file,
          detectedType: result.detectedType,
        };

        nextMap[targetCat.key] = [...(nextMap[targetCat.key] || []), item];
        currentCounts[targetCat.key] = (currentCounts[targetCat.key] || 0) + 1;
        summary.push({ fileName: file.name, roomLabel: targetCat.label });

        if (typeof handlePhotoUpload === 'function') {
          handlePhotoUpload(targetCat.key, file);
        }
      } catch {
        URL.revokeObjectURL(objectUrl);
        blocked.push(`${file.name} (invalid image)`);
      }
    }

    setLastBatchReport(summary);
    setRejectedFiles(blocked);
    if (summary.length > 0) {
      commitGroupedPhotos(nextMap);
    }
    setIsScanning(false);
  };

  const handleRemoveItem = (categoryKey, itemId) => {
    const currentList = groupedPhotos[categoryKey] || [];
    const targetItem = currentList.find((p) => p.id === itemId);
    if (targetItem?.url?.startsWith('blob:')) {
      URL.revokeObjectURL(targetItem.url);
    }
    commitGroupedPhotos({
      ...groupedPhotos,
      [categoryKey]: currentList.filter((p) => p.id !== itemId),
    });
    if (typeof handleRemovePhoto === 'function') {
      handleRemovePhoto(categoryKey, itemId);
    }
  };

  const handleReassignPhoto = (fromKey, itemId, toKey) => {
    if (!toKey || fromKey === toKey) return;
    const fromList = groupedPhotos[fromKey] || [];
    const movingItem = fromList.find((p) => p.id === itemId);
    if (!movingItem) return;
    commitGroupedPhotos({
      ...groupedPhotos,
      [fromKey]: fromList.filter((p) => p.id !== itemId),
      [toKey]: [...(groupedPhotos[toKey] || []), movingItem],
    });
  };

  const handleLoadDynamicSamples = () => {
    const nextMap = {};
    activeCategories.forEach((cat, index) => {
      nextMap[cat.key] = [
        {
          id: `sample_${cat.key}_${index}`,
          url: cat.sample || FALLBACK_SAMPLE_IMAGE,
          name: `${cat.key}_sample.jpg`,
          isSample: true,
        },
      ];
    });
    setLastBatchReport([]);
    setRejectedFiles([]);
    commitGroupedPhotos(nextMap);
    if (typeof handleLoadSamplePhotos === 'function') {
      handleLoadSamplePhotos(nextMap);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">
        <div>
          <h3 className="text-xs font-bold text-[#2B2B2A]">
            Room Photos (Mandatory) for{' '}
            {resolvedConfiguration || formData.propertySubType || 'Listing'}{' '}
            <span className="text-[#731A15]">*</span> ({totalUploadedPhotos}{' '}
            room photos across {populatedSectionsCount}/{activeCategories.length}{' '}
            rooms)
          </h3>
          <p className="text-[11px] text-[#595957]">
            File rename ki zaroorat nahi — auto-detect karke Bedroom, Kitchen aur
            Bathroom mein arrange hota hai; non-room photos block hoti hain.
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

      {stepErrors.photos && (
        <div className="rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 px-4 py-2.5 text-xs font-bold text-[#731A15]">
          {stepErrors.photos}
        </div>
      )}

      {/* AUTO-DETECT BULK UPLOADER */}
      <div className="rounded-2xl border-2 border-dashed border-[#A57F38]/60 bg-white p-5">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF7F2] text-[#731A15]">
              {isScanning ? (
                <Loader2 className="h-5 w-5 animate-spin text-[#9B7B34]" />
              ) : (
                <Images className="h-5 w-5 text-[#9B7B34]" />
              )}
            </div>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
                Auto-Detect Room Photos Upload <span className="text-[#731A15]">*</span>
              </h4>
              
              <p className="mt-1 text-[11px] text-[#595957]">
                Slots: {activeCategories.map((c) => c.label).join(', ') || 'Rooms'}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <input
              ref={batchInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                processFilesAutoDetect(e.target.files, null);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              disabled={isScanning}
              onClick={() => batchInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#5c1410] disabled:opacity-60"
            >
              <Upload className="h-4 w-4" />
              <span>{isScanning ? 'Detecting...' : 'Select Room Photos'}</span>
            </button>
          </div>
        </div>

        {rejectedFiles.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#731A15]/40 bg-[#731A15]/5 p-3">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Blocked: {rejectedFiles.join(' | ')}</span>
            </p>
          </div>
        )}

        {lastBatchReport.length > 0 && (
          <div className="mt-4 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[#731A15]">
              <FolderOpen className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>Auto-arranged {lastBatchReport.length} photos:</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {lastBatchReport.map((entry, idx) => (
                <span
                  key={`${entry.fileName}_${idx}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E8DFD1] bg-white px-2.5 py-1 text-[11px] text-[#2B2B2A]"
                >
                  <span className="max-w-[140px] truncate font-medium text-[#595957]">
                    {entry.fileName}
                  </span>
                  <span className="font-bold text-[#9B7B34]">→</span>
                  <span className="font-bold text-[#731A15]">{entry.roomLabel}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ONLY POPULATED ROOM DIVS */}
      {visibleCategories.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCategories.map((cat) => {
            const sectionPhotos = groupedPhotos[cat.key] || [];
            return (
              <div
                key={cat.key}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DFD1] bg-white p-4"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E8DFD1] pb-2.5">
                    <div>
                      <h4 className="text-xs font-extrabold text-[#2B2B2A]">{cat.label}</h4>
                      <p className="text-[11px] text-[#595957]">
                        {sectionPhotos.length} {sectionPhotos.length === 1 ? 'photo' : 'photos'}
                      </p>
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#9B7B34] bg-[#FAF7F2] px-2.5 py-1.5 text-[11px] font-bold text-[#731A15] transition hover:bg-[#9B7B34]/10">
                      <Upload className="h-3 w-3 text-[#9B7B34]" />
                      <span>+ Add Photos</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          processFilesAutoDetect(e.target.files, cat.key);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {sectionPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="group relative overflow-hidden rounded-xl border border-[#E8DFD1] bg-[#FAF7F2]"
                      >
                        <img
                          src={photo.url}
                          alt={`${cat.label} - ${photo.name}`}
                          className="h-24 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(cat.key, photo.id)}
                          className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white transition hover:bg-[#731A15]"
                          title={`Remove from ${cat.label}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <div className="p-1.5">
                          <p className="truncate text-[10px] font-semibold text-[#2B2B2A]">
                            {photo.name}
                          </p>
                          <select
                            aria-label={`Move ${photo.name} to another room`}
                            value={cat.key}
                            onChange={(e) => handleReassignPhoto(cat.key, photo.id, e.target.value)}
                            className="mt-1 w-full rounded-md border border-[#E8DFD1] bg-white px-1.5 py-1 text-[10px] font-semibold text-[#595957] outline-none focus:border-[#731A15]"
                          >
                            {activeCategories.map((target) => (
                              <option key={target.key} value={target.key}>
                                Room: {target.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIDEO TOUR URL */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
          <Video className="h-3.5 w-3.5 text-[#731A15]" />
          <span>Video Walkthrough URL (Optional)</span>
        </label>
        <input
          type="url"
          value={formData.videoTourUrl || ''}
          onChange={(e) => updateField('videoTourUrl', e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
        />
      </div>
    </div>
  );
}