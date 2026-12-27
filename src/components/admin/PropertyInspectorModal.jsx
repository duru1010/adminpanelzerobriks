



// // // import React, { useState, useEffect } from 'react';
// // // import {
// // //   X,
// // //   CheckCircle2,
// // //   XCircle,
// // //   Send,
// // //   Lock,
// // //   Pencil,
// // //   Save,
// // //   RotateCcw,
// // // } from 'lucide-react';
// // // import { formatCurrency } from '../../utils/formatters';
// // // import { calculatePricePerSqFt } from '../../utils/calculations';
// // // import StatusBadge from '../common/StatusBadge';

// // // const PROPERTY_SOURCES = [
// // //   'Owner',
// // //   'Broker / Channel Partner',
// // //   'Builder / Developer',
// // //   'Relative / Friend',
// // //   'Other',
// // // ];

// // // export default function PropertyInspectorModal({
// // //   record,
// // //   permissions,
// // //   initialEditMode = false,
// // //   onClose,
// // //   onUpdateStatus,
// // //   onSaveEdit,
// // // }) {
// // //   const [isEditing, setIsEditing] = useState(initialEditMode);
// // //   const [draft, setDraft] = useState(null);
// // //   const [brokenPhotos, setBrokenPhotos] = useState({});

// // //   useEffect(() => {
// // //     if (record) {
// // //       setDraft({ ...record });
// // //       setIsEditing(Boolean(initialEditMode));
// // //       setBrokenPhotos({});
// // //     } else {
// // //       setDraft(null);
// // //       setIsEditing(false);
// // //       setBrokenPhotos({});
// // //     }
// // //   }, [record, initialEditMode]);

// // //   if (!record || !draft) return null;

// // //   const canVerify = permissions?.verifyProperty === 'Yes';
// // //   const canPublish = permissions?.publishProperty === 'Yes';
// // //   const canEdit =
// // //     permissions?.editProperty === 'Yes' || permissions?.editProperty === 'Limited';

// // //   const activeData = isEditing ? draft : record;
// // //   const isSale = activeData.listingType === 'For Sale';
// // //   const photosSource =
// // //     activeData.photos && typeof activeData.photos === 'object'
// // //       ? activeData.photos
// // //       : activeData.raw?.photos && typeof activeData.raw.photos === 'object'
// // //       ? activeData.raw.photos
// // //       : {};
// // //   const photoEntries = Object.entries(photosSource);

// // //   const ownerName = activeData.ownerName || activeData.raw?.ownerName || '';
// // //   const ownerEmail = activeData.ownerEmail || activeData.raw?.ownerEmail || '';
// // //   const ownerPhone = activeData.ownerPhone || activeData.raw?.ownerPhone || '';
// // //   const alternatePhone =
// // //     activeData.alternatePhone || activeData.raw?.alternatePhone || '';
// // //   const propertySource =
// // //     activeData.propertySource || activeData.raw?.propertySource || '';
// // //   const phoneVerified = Boolean(
// // //     activeData.phoneVerified ?? activeData.raw?.phoneVerified
// // //   );

// // //   const employeeName =
// // //     activeData.createdByEmployeeName ||
// // //     activeData.raw?.createdByEmployeeName ||
// // //     activeData.createdByEmployeeEmail ||
// // //     activeData.raw?.createdByEmployeeEmail ||
// // //     '—';
// // //   const assignedTl =
// // //     activeData.assignedTlName ||
// // //     activeData.raw?.assignedTlName ||
// // //     activeData.assignedTlEmail ||
// // //     activeData.raw?.assignedTlEmail ||
// // //     '—';
// // //   const visitingCustomer =
// // //     activeData.visitingCustomerName ||
// // //     activeData.raw?.visitingCustomerName ||
// // //     '—';

// // //   const handleFieldChange = (field, value) => {
// // //     setDraft((prev) => ({
// // //       ...prev,
// // //       [field]: value,
// // //     }));
// // //   };

// // //   const handleSaveChanges = () => {
// // //     if (!onSaveEdit) {
// // //       setIsEditing(false);
// // //       return;
// // //     }

// // //     const updatedPricePerSqFt = calculatePricePerSqFt(draft);
// // //     const primaryPriceNumeric =
// // //       draft.listingType === 'For Sale'
// // //         ? Number(String(draft.expectedPrice ?? '').replace(/,/g, '')) || 0
// // //         : Number(String(draft.monthlyRent ?? '').replace(/,/g, '')) || 0;

// // //     const { id, submittedAt, submittedAtLabel, ...editablePayload } = draft;

// // //     onSaveEdit(
// // //       record.id,
// // //       {
// // //         ...editablePayload,
// // //         pricePerSqFt: updatedPricePerSqFt,
// // //         primaryPriceNumeric,
// // //       },
// // //       'Edited Collected Listing'
// // //     );

// // //     setIsEditing(false);
// // //   };

// // //   const handleCancelEdit = () => {
// // //     setDraft({ ...record });
// // //     setIsEditing(false);
// // //   };

// // //   const inputClass =
// // //     'mt-1 w-full rounded-lg border border-[#D8CEBE] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]';

// // //   return (
// // //     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
// // //       <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
// // //         {/* Header */}
// // //         <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
// // //           <div>
// // //             <div className="flex flex-wrap items-center gap-2">
// // //               <span className="font-mono text-xs font-bold text-[#731A15]">
// // //                 {activeData.id}
// // //               </span>
// // //               <StatusBadge status={activeData.listingStatus} />
// // //               <StatusBadge status={activeData.verificationStatus} />
// // //               <StatusBadge status={activeData.availabilityStatus} />
// // //               {isEditing && (
// // //                 <span className="rounded-full border border-[#9B7B34]/40 bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //                   Editing Mode
// // //                 </span>
// // //               )}
// // //             </div>
// // //             <h3 className="mt-1 text-lg font-extrabold text-[#2B2B2A]">
// // //               {activeData.resolvedConfiguration} • {activeData.projectName}
// // //             </h3>
// // //           </div>

// // //           <div className="flex items-center gap-2">
// // //             {canEdit && !isEditing && (
// // //               <button
// // //                 type="button"
// // //                 onClick={() => setIsEditing(true)}
// // //                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#9B7B34] bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#731A15] transition hover:bg-[#731A15] hover:text-white"
// // //               >
// // //                 <Pencil className="h-3.5 w-3.5" />
// // //                 <span>Edit Listing</span>
// // //               </button>
// // //             )}

// // //             {isEditing && (
// // //               <>
// // //                 <button
// // //                   type="button"
// // //                   onClick={handleCancelEdit}
// // //                   className="inline-flex items-center gap-1 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
// // //                 >
// // //                   <RotateCcw className="h-3.5 w-3.5" />
// // //                   <span>Cancel</span>
// // //                 </button>
// // //                 <button
// // //                   type="button"
// // //                   onClick={handleSaveChanges}
// // //                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#5A0311]"
// // //                 >
// // //                   <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
// // //                   <span>Save Changes</span>
// // //                 </button>
// // //               </>
// // //             )}

// // //             <button
// // //               type="button"
// // //               onClick={onClose}
// // //               className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
// // //             >
// // //               <X className="h-4 w-4" />
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Admin Workflow Controls */}
// // //         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] bg-[#FAF7F2] px-6 py-3.5">
// // //           <div className="flex flex-wrap items-center gap-2">
// // //             {canVerify ? (
// // //               <>
// // //                 <button
// // //                   type="button"
// // //                   onClick={() =>
// // //                     onUpdateStatus(
// // //                       record.id,
// // //                       { verificationStatus: 'Verified' },
// // //                       'Verified Property'
// // //                     )
// // //                   }
// // //                   className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
// // //                 >
// // //                   <CheckCircle2 className="h-3.5 w-3.5" />
// // //                   <span>Mark Verified</span>
// // //                 </button>
// // //                 <button
// // //                   type="button"
// // //                   onClick={() =>
// // //                     onUpdateStatus(
// // //                       record.id,
// // //                       { verificationStatus: 'Rejected', listingStatus: 'Inactive' },
// // //                       'Rejected Property'
// // //                     )
// // //                   }
// // //                   className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-[#731A15] hover:bg-rose-100"
// // //                 >
// // //                   <XCircle className="h-3.5 w-3.5" />
// // //                   <span>Reject</span>
// // //                 </button>
// // //               </>
// // //             ) : (
// // //               <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595957]">
// // //                 <Lock className="h-3.5 w-3.5" />
// // //                 Verification restricted for current role
// // //               </span>
// // //             )}

// // //             {canPublish && (
// // //               <button
// // //                 type="button"
// // //                 onClick={() =>
// // //                   onUpdateStatus(
// // //                     record.id,
// // //                     {
// // //                       listingStatus: record.listingStatus === 'Live' ? 'Inactive' : 'Live',
// // //                       verificationStatus:
// // //                         record.listingStatus !== 'Live' ? 'Verified' : record.verificationStatus,
// // //                     },
// // //                     record.listingStatus === 'Live'
// // //                       ? 'Unpublished Listing'
// // //                       : 'Published Live'
// // //                   )
// // //                 }
// // //                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#5A0311]"
// // //               >
// // //                 <Send className="h-3.5 w-3.5" />
// // //                 <span>
// // //                   {record.listingStatus === 'Live' ? 'Unpublish' : 'Approve & Publish Live'}
// // //                 </span>
// // //               </button>
// // //             )}
// // //           </div>

// // //           <select
// // //             value={record.availabilityStatus}
// // //             onChange={(e) =>
// // //               onUpdateStatus(
// // //                 record.id,
// // //                 { availabilityStatus: e.target.value },
// // //                 `Changed Availability to ${e.target.value}`
// // //               )
// // //             }
// // //             className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-bold text-[#2B2B2A]"
// // //           >
// // //             <option value="Available">Available</option>
// // //             <option value="Sold">Sold</option>
// // //             <option value="Rented">Rented</option>
// // //           </select>
// // //         </div>

// // //         {/* Full 5-Step Collected Data (View / Edit) */}
// // //         <div className="space-y-5 p-6 text-xs">
// // //           {/* Submission Attribution */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/70 p-4">
// // //             <h4 className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#731A15]">
// // //               Submission Attribution
// // //             </h4>
// // //             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// // //               <div>
// // //                 <p className="text-[#595957]">Submitted By</p>
// // //                 <p className="font-bold text-[#2B2B2A]">{employeeName}</p>
// // //               </div>
// // //               <div>
// // //                 <p className="text-[#595957]">Assigned TL</p>
// // //                 <p className="font-bold text-[#2B2B2A]">{assignedTl}</p>
// // //               </div>
// // //               <div>
// // //                 <p className="text-[#595957]">Visiting Customer</p>
// // //                 <p className="font-bold text-[#9B7B34]">{visitingCustomer}</p>
// // //               </div>
// // //             </div>
// // //           </section>

// // //           {/* Step 1 */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// // //             <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //               1. Property Details &amp; Location
// // //             </h4>
// // //             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //               <div>
// // //                 <p className="text-[#595957]">Project / Society Name</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.projectName || ''}
// // //                     onChange={(e) => handleFieldChange('projectName', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.projectName}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Listing Type</p>
// // //                 {isEditing ? (
// // //                   <select
// // //                     value={draft.listingType || 'For Sale'}
// // //                     onChange={(e) => handleFieldChange('listingType', e.target.value)}
// // //                     className={inputClass}
// // //                   >
// // //                     <option value="For Sale">For Sale</option>
// // //                     <option value="For Rent / Lease">For Rent / Lease</option>
// // //                     <option value="PG or Co-living">PG or Co-living</option>
// // //                   </select>
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.listingType}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Category / Sub-Type</p>
// // //                 <p className="font-bold">
// // //                   {activeData.propertyCategory} • {activeData.propertySubType}
// // //                 </p>
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Floor / Wing</p>
// // //                 {isEditing ? (
// // //                   <div className="mt-1 flex gap-1.5">
// // //                     <input
// // //                       type="text"
// // //                       placeholder="Floor"
// // //                       value={draft.floorNumber || ''}
// // //                       onChange={(e) => handleFieldChange('floorNumber', e.target.value)}
// // //                       className="w-1/2 rounded-lg border border-[#D8CEBE] bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-[#731A15]"
// // //                     />
// // //                     <input
// // //                       type="text"
// // //                       placeholder="Total"
// // //                       value={draft.totalFloors || ''}
// // //                       onChange={(e) => handleFieldChange('totalFloors', e.target.value)}
// // //                       className="w-1/2 rounded-lg border border-[#D8CEBE] bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-[#731A15]"
// // //                     />
// // //                   </div>
// // //                 ) : (
// // //                   <p className="font-bold">
// // //                     Floor {activeData.floorNumber}/{activeData.totalFloors} •{' '}
// // //                     {activeData.wingName || '—'}
// // //                   </p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Locality</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.locality || ''}
// // //                     onChange={(e) => handleFieldChange('locality', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.locality}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">City</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.city || ''}
// // //                     onChange={(e) => handleFieldChange('city', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.city}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Pin Code</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.pinCode || ''}
// // //                     onChange={(e) => handleFieldChange('pinCode', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.pinCode || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Wing</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.wingName || ''}
// // //                     onChange={(e) => handleFieldChange('wingName', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.wingName || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div className="col-span-2 sm:col-span-4">
// // //                 <p className="text-[#595957]">Address &amp; Landmark</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.propertyAddress || ''}
// // //                     onChange={(e) => handleFieldChange('propertyAddress', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-semibold">
// // //                     {activeData.propertyAddress || '—'}{' '}
// // //                     {activeData.nearLandmark ? `(Near ${activeData.nearLandmark})` : ''}
// // //                   </p>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </section>

// // //           {/* Step 2 */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// // //             <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //               2. Configuration &amp; Specifications
// // //             </h4>
// // //             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //               <div>
// // //                 <p className="text-[#595957]">Configuration</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.resolvedConfiguration || ''}
// // //                     onChange={(e) => {
// // //                       handleFieldChange('resolvedConfiguration', e.target.value);
// // //                       handleFieldChange('configuration', e.target.value);
// // //                     }}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">{activeData.resolvedConfiguration}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Carpet Area ({activeData.areaUnit})</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="number"
// // //                     value={draft.carpetArea || ''}
// // //                     onChange={(e) => handleFieldChange('carpetArea', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold">
// // //                     {activeData.carpetArea} / {activeData.builtUpArea || '—'} /{' '}
// // //                     {activeData.superBuiltUpArea || '—'} {activeData.areaUnit}
// // //                   </p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Rooms</p>
// // //                 <p className="font-bold">
// // //                   {activeData.bedrooms} Bed • {activeData.bathrooms} Bath •{' '}
// // //                   {activeData.balconies} Balc
// // //                 </p>
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Furnishing &amp; Facing</p>
// // //                 <p className="font-bold">
// // //                   {activeData.furnishingStatus} • {activeData.entranceFacing}
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </section>

// // //           {/* Step 3 */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// // //             <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //               3. Pricing &amp; Loan Builder
// // //             </h4>
// // //             {isSale ? (
// // //               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //                 <div>
// // //                   <p className="text-[#595957]">Expected Price</p>
// // //                   {isEditing ? (
// // //                     <input
// // //                       type="text"
// // //                       value={draft.expectedPrice || ''}
// // //                       onChange={(e) =>
// // //                         handleFieldChange('expectedPrice', e.target.value.replace(/\D/g, ''))
// // //                       }
// // //                       className={inputClass}
// // //                     />
// // //                   ) : (
// // //                     <p className="font-extrabold text-[#731A15]">
// // //                       {formatCurrency(activeData.expectedPrice)}{' '}
// // //                       {activeData.priceNegotiable ? '(Negotiable)' : ''}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Price / Sq.Ft</p>
// // //                   <p className="font-bold">
// // //                     ₹{(activeData.pricePerSqFt || 0).toLocaleString('en-IN')}
// // //                   </p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Maintenance</p>
// // //                   <p className="font-bold">
// // //                     {formatCurrency(activeData.maintenanceAmount)} /{' '}
// // //                     {activeData.maintenanceFrequency}
// // //                   </p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Est. EMI</p>
// // //                   <p className="font-bold">
// // //                     {formatCurrency(activeData.loanSummary?.emi || 0)}/mo
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             ) : (
// // //               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //                 <div>
// // //                   <p className="text-[#595957]">Monthly Rent</p>
// // //                   {isEditing ? (
// // //                     <input
// // //                       type="text"
// // //                       value={draft.monthlyRent || ''}
// // //                       onChange={(e) =>
// // //                         handleFieldChange('monthlyRent', e.target.value.replace(/\D/g, ''))
// // //                       }
// // //                       className={inputClass}
// // //                     />
// // //                   ) : (
// // //                     <p className="font-extrabold text-[#731A15]">
// // //                       {formatCurrency(activeData.monthlyRent)}/mo
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Security Deposit</p>
// // //                   <p className="font-bold">
// // //                     {formatCurrency(activeData.securityDepositAmount)}
// // //                   </p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Maintenance</p>
// // //                   <p className="font-bold">
// // //                     {activeData.rentMaintenanceType} (
// // //                     {formatCurrency(activeData.rentMaintenanceAmount)})
// // //                   </p>
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#595957]">Lock-in / Notice</p>
// // //                   <p className="font-bold">
// // //                     {activeData.lockInMonths}m / {activeData.noticePeriodMonths}m
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             )}
// // //           </section>

// // //           {/* Property Owner & Verification */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2]/60 p-4">
// // //             <div className="mb-3 flex items-center justify-between">
// // //               <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-[#731A15]">
// // //                 Property Owner &amp; Verification
// // //               </h4>
// // //               <span
// // //                 className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
// // //                   phoneVerified
// // //                     ? 'bg-emerald-100 text-emerald-800'
// // //                     : 'bg-[#E8DFD1] text-[#595957]'
// // //                 }`}
// // //               >
// // //                 {phoneVerified ? 'Phone Verified' : 'Phone Not Verified'}
// // //               </span>
// // //             </div>

// // //             <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
// // //               <div>
// // //                 <p className="text-[#595957]">Owner Name</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="text"
// // //                     value={draft.ownerName || ''}
// // //                     onChange={(e) => handleFieldChange('ownerName', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold text-[#2B2B2A]">{ownerName || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Phone (+91)</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="tel"
// // //                     maxLength={10}
// // //                     value={draft.ownerPhone || ''}
// // //                     onChange={(e) =>
// // //                       handleFieldChange('ownerPhone', e.target.value.replace(/\D/g, ''))
// // //                     }
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold text-[#2B2B2A]">{ownerPhone || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Alternate Phone</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="tel"
// // //                     maxLength={10}
// // //                     value={draft.alternatePhone || ''}
// // //                     onChange={(e) =>
// // //                       handleFieldChange('alternatePhone', e.target.value.replace(/\D/g, ''))
// // //                     }
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold text-[#2B2B2A]">{alternatePhone || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Email Address</p>
// // //                 {isEditing ? (
// // //                   <input
// // //                     type="email"
// // //                     value={draft.ownerEmail || ''}
// // //                     onChange={(e) => handleFieldChange('ownerEmail', e.target.value)}
// // //                     className={inputClass}
// // //                   />
// // //                 ) : (
// // //                   <p className="font-bold text-[#2B2B2A]">{ownerEmail || '—'}</p>
// // //                 )}
// // //               </div>

// // //               <div>
// // //                 <p className="text-[#595957]">Property Source</p>
// // //                 {isEditing ? (
// // //                   <select
// // //                     value={draft.propertySource || ''}
// // //                     onChange={(e) => handleFieldChange('propertySource', e.target.value)}
// // //                     className={inputClass}
// // //                   >
// // //                     <option value="">Select source</option>
// // //                     {PROPERTY_SOURCES.map((src) => (
// // //                       <option key={src} value={src}>
// // //                         {src}
// // //                       </option>
// // //                     ))}
// // //                   </select>
// // //                 ) : (
// // //                   <p className="font-bold text-[#2B2B2A]">{propertySource || '—'}</p>
// // //                 )}
// // //               </div>

// // //               {isEditing && (
// // //                 <div className="flex items-end pb-1">
// // //                   <label className="inline-flex cursor-pointer items-center gap-2 font-bold text-[#2B2B2A]">
// // //                     <input
// // //                       type="checkbox"
// // //                       checked={Boolean(draft.phoneVerified)}
// // //                       onChange={(e) => handleFieldChange('phoneVerified', e.target.checked)}
// // //                       className="h-4 w-4 accent-[#731A15]"
// // //                     />
// // //                     <span>Mark Phone Verified</span>
// // //                   </label>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           </section>

// // //           {/* Step 4 */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// // //             <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //               4. Amenities &amp; Insights
// // //             </h4>
// // //             <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //               <div>
// // //                 <p className="text-[#595957]">Power &amp; Water</p>
// // //                 <p className="font-bold">
// // //                   {activeData.powerBackup} • {activeData.waterSupply}
// // //                 </p>
// // //               </div>
// // //               <div>
// // //                 <p className="text-[#595957]">WFH Score</p>
// // //                 <p className="font-bold text-emerald-700">{activeData.wfhScore}/100</p>
// // //               </div>
// // //               <div>
// // //                 <p className="text-[#595957]">Walk Times (mins)</p>
// // //                 <p className="font-semibold">
// // //                   Metro {activeData.walkMetroMins}m • Grocery {activeData.walkGroceryMins}m •
// // //                   Hospital {activeData.walkHospitalMins}m
// // //                 </p>
// // //               </div>
// // //               <div>
// // //                 <p className="text-[#595957]">Pet Policy</p>
// // //                 <p className="font-bold">{(activeData.petPolicy || []).join(', ')}</p>
// // //               </div>
// // //               {activeData.ownerPersonalNote && (
// // //                 <div className="col-span-2 sm:col-span-4">
// // //                   <p className="text-[#595957]">Owner Highlight Note</p>
// // //                   <p className="italic text-[#2B2B2A]">“{activeData.ownerPersonalNote}”</p>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           </section>

// // //           {/* Step 5 */}
// // //           <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// // //             <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// // //               5. Media ({photoEntries.length} Photos)
// // //             </h4>
// // //             {photoEntries.length > 0 ? (
// // //               <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
// // //                 {photoEntries.map(([key, photo]) => {
// // //                   const src =
// // //                     typeof photo === 'string'
// // //                       ? photo
// // //                       : photo?.url || photo?.dataUrl || photo?.src || '';
// // //                   const isBroken = Boolean(brokenPhotos[key]) || !src;

// // //                   return (
// // //                     <div
// // //                       key={key}
// // //                       className="overflow-hidden rounded-xl border border-[#E8DFD1] bg-[#FAF7F2]"
// // //                     >
// // //                       {!isBroken ? (
// // //                         <img
// // //                           src={src}
// // //                           alt={photo?.name || key}
// // //                           onError={() =>
// // //                             setBrokenPhotos((prev) => ({ ...prev, [key]: true }))
// // //                           }
// // //                           className="h-24 w-full object-cover"
// // //                         />
// // //                       ) : (
// // //                         <div className="flex h-24 w-full items-center justify-center px-2 text-center text-[10px] font-semibold text-[#595957]">
// // //                           Preview unavailable
// // //                         </div>
// // //                       )}
// // //                       <p className="truncate bg-[#FAF7F2] px-2 py-1 text-[10px] font-semibold text-[#595957]">
// // //                         {key}
// // //                       </p>
// // //                     </div>
// // //                   );
// // //                 })}
// // //               </div>
// // //             ) : (
// // //               <p className="text-[#595957]">No photos uploaded with this submission.</p>
// // //             )}

// // //             {activeData.videoTourUrl && (
// // //               <p className="mt-2 text-[#731A15]">
// // //                 Video Tour:{' '}
// // //                 <a
// // //                   href={activeData.videoTourUrl}
// // //                   target="_blank"
// // //                   rel="noreferrer"
// // //                   className="underline"
// // //                 >
// // //                   {activeData.videoTourUrl}
// // //                 </a>
// // //               </p>
// // //             )}
// // //           </section>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }




// // import React, { useState, useEffect } from 'react';
// // import {
// //   X,
// //   CheckCircle2,
// //   XCircle,
// //   Send,
// //   Pencil,
// //   Save,
// //   RotateCcw,
// //   UserCheck,
// // } from 'lucide-react';
// // import { formatCurrency } from '../../utils/formatters';
// // import { calculatePricePerSqFt } from '../../utils/calculations';
// // import StatusBadge from '../common/StatusBadge';

// // const PROPERTY_SOURCES = [
// //   'Owner',
// //   'Broker / Channel Partner',
// //   'Builder / Developer',
// //   'Relative / Friend',
// //   'Other',
// // ];

// // export default function PropertyInspectorModal({
// //   record,
// //   employees = [],
// //   permissions,
// //   initialEditMode = false,
// //   onClose,
// //   onUpdateStatus,
// //   onSaveEdit,
// //   onReassignListing,
// // }) {
// //   const [isEditing, setIsEditing] = useState(initialEditMode);
// //   const [draft, setDraft] = useState(null);
// //   const [brokenPhotos, setBrokenPhotos] = useState({});
// //   const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
// //   const [reassignNote, setReassignNote] = useState('');

// //   useEffect(() => {
// //     if (record) {
// //       setDraft({ ...record });
// //       setIsEditing(Boolean(initialEditMode));
// //       setBrokenPhotos({});
// //       setSelectedEmployeeId(
// //         record.assignedEmployeeId || record.reassignedToEmployeeId || ''
// //       );
// //       setReassignNote('');
// //     } else {
// //       setDraft(null);
// //       setIsEditing(false);
// //       setBrokenPhotos({});
// //       setSelectedEmployeeId('');
// //       setReassignNote('');
// //     }
// //   }, [record, initialEditMode]);

// //   if (!record || !draft) return null;

// //   const canVerify = permissions?.verifyProperty === 'Yes';
// //   const canPublish = permissions?.publishProperty === 'Yes';
// //   const canEdit =
// //     permissions?.editProperty === 'Yes' || permissions?.editProperty === 'Limited';

// //   const activeData = isEditing ? draft : record;
// //   const isSale = activeData.listingType === 'For Sale';

// //   const photosSource =
// //     activeData.photos && typeof activeData.photos === 'object'
// //       ? activeData.photos
// //       : activeData.raw?.photos && typeof activeData.raw.photos === 'object'
// //       ? activeData.raw.photos
// //       : {};
// //   const photoEntries = Object.entries(photosSource);

// //   const ownerName = activeData.ownerName || activeData.raw?.ownerName || '';
// //   const ownerEmail = activeData.ownerEmail || activeData.raw?.ownerEmail || '';
// //   const ownerPhone = activeData.ownerPhone || activeData.raw?.ownerPhone || '';
// //   const alternatePhone =
// //     activeData.alternatePhone || activeData.raw?.alternatePhone || '';
// //   const propertySource =
// //     activeData.propertySource || activeData.raw?.propertySource || '';
// //   const phoneVerified = Boolean(
// //     activeData.phoneVerified ?? activeData.raw?.phoneVerified
// //   );

// //   const employeeName =
// //     activeData.createdByEmployeeName ||
// //     activeData.raw?.createdByEmployeeName ||
// //     activeData.createdByEmployeeEmail ||
// //     activeData.raw?.createdByEmployeeEmail ||
// //     '—';
// //   const assignedTl =
// //     activeData.assignedTlName ||
// //     activeData.raw?.assignedTlName ||
// //     activeData.assignedTlEmail ||
// //     activeData.raw?.assignedTlEmail ||
// //     '—';
// //   const visitingCustomer =
// //     activeData.visitingCustomerName ||
// //     activeData.raw?.visitingCustomerName ||
// //     '—';

// //   const activeReassignment =
// //     activeData.reassignment ||
// //     (activeData.reassignedToEmployeeName
// //       ? {
// //           employeeName: activeData.reassignedToEmployeeName,
// //           employeeId: activeData.reassignedToEmployeeId || '',
// //           employeeEmail: activeData.reassignedToEmployeeEmail || '',
// //           assignedBy: activeData.reassignedBy || 'Admin',
// //           reassignedAt: activeData.reassignedAt,
// //           note: activeData.reassignNote || '',
// //         }
// //       : null);

// //   const handleFieldChange = (field, value) => {
// //     setDraft((prev) => ({
// //       ...prev,
// //       [field]: value,
// //     }));
// //   };

// //   const handleSaveChanges = () => {
// //     if (!onSaveEdit) {
// //       setIsEditing(false);
// //       return;
// //     }

// //     const updatedPricePerSqFt = calculatePricePerSqFt(draft);
// //     const primaryPriceNumeric =
// //       draft.listingType === 'For Sale'
// //         ? Number(String(draft.expectedPrice ?? '').replace(/,/g, '')) || 0
// //         : Number(String(draft.monthlyRent ?? '').replace(/,/g, '')) || 0;

// //     const { id, submittedAt, submittedAtLabel, ...editablePayload } = draft;

// //     onSaveEdit(
// //       record.id,
// //       {
// //         ...editablePayload,
// //         pricePerSqFt: updatedPricePerSqFt,
// //         primaryPriceNumeric,
// //       },
// //       'Edited Collected Listing'
// //     );

// //     setIsEditing(false);
// //   };

// //   const handleCancelEdit = () => {
// //     setDraft({ ...record });
// //     setIsEditing(false);
// //   };

// //   const inputClass =
// //     'mt-1 w-full rounded-lg border border-[#D8CEBE] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]';

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
// //       <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
// //         {/* Header */}
// //         <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
// //           <div>
// //             <div className="flex flex-wrap items-center gap-2">
// //               <span className="font-mono text-xs font-bold text-[#731A15]">
// //                 {activeData.id}
// //               </span>
// //               <StatusBadge status={activeData.verificationStatus} />
// //               <StatusBadge status={activeData.listingStatus} />
// //               <StatusBadge status={activeData.availability || 'Available'} />
// //             </div>
// //             <h2 className="mt-1 text-lg font-extrabold text-[#1E1E1D]">
// //               {activeData.configuration || 'Listing'} •{' '}
// //               {activeData.projectName || activeData.societyName || 'Property'}
// //             </h2>
// //           </div>

// //           <div className="flex items-center gap-2">
// //             {canEdit && !isEditing && (
// //               <button
// //                 type="button"
// //                 onClick={() => setIsEditing(true)}
// //                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] hover:bg-[#FAF7F2]"
// //               >
// //                 <Pencil className="h-3.5 w-3.5 text-[#9B7B34]" />
// //                 <span>Edit Listing</span>
// //               </button>
// //             )}
// //             <button
// //               type="button"
// //               onClick={onClose}
// //               className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
// //             >
// //               <X className="h-4 w-4" />
// //             </button>
// //           </div>
// //         </div>

// //         <div className="space-y-5 p-6">
// //           {/* Moderation Action Bar */}
// //           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
// //             <div className="flex flex-wrap items-center gap-2">
// //               {canVerify && (
// //                 <>
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       onUpdateStatus(
// //                         record.id,
// //                         { verificationStatus: 'Verified' },
// //                         'Marked Listing Verified'
// //                       )
// //                     }
// //                     className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
// //                   >
// //                     <CheckCircle2 className="h-3.5 w-3.5" />
// //                     <span>Mark Verified</span>
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       onUpdateStatus(
// //                         record.id,
// //                         {
// //                           verificationStatus: 'Rejected',
// //                           listingStatus: 'Rejected',
// //                         },
// //                         'Rejected Listing'
// //                       )
// //                     }
// //                     className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
// //                   >
// //                     <XCircle className="h-3.5 w-3.5" />
// //                     <span>Reject</span>
// //                   </button>
// //                 </>
// //               )}

// //               {canPublish && (
// //                 <button
// //                   type="button"
// //                   onClick={() =>
// //                     onUpdateStatus(
// //                       record.id,
// //                       {
// //                         listingStatus: 'Live',
// //                         verificationStatus: 'Verified',
// //                       },
// //                       'Approved & Published Live'
// //                     )
// //                   }
// //                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
// //                 >
// //                   <Send className="h-3.5 w-3.5 text-[#9B7B34]" />
// //                   <span>Approve & Publish Live</span>
// //                 </button>
// //               )}
// //             </div>

// //             <div className="flex items-center gap-2">
// //               <label className="text-xs font-bold text-[#595957]">
// //                 Availability:
// //               </label>
// //               <select
// //                 value={activeData.availability || 'Available'}
// //                 onChange={(e) =>
// //                   onUpdateStatus(
// //                     record.id,
// //                     { availability: e.target.value },
// //                     `Updated Availability to ${e.target.value}`
// //                   )
// //                 }
// //                 className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-1.5 text-xs font-bold text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //               >
// //                 <option value="Available">Available</option>
// //                 <option value="Booked">Booked</option>
// //                 <option value="Sold">Sold</option>
// //                 <option value="Rented">Rented</option>
// //               </select>
// //             </div>
// //           </div>

// //           {/* Reassign to Employee Bar */}
// //           {typeof onReassignListing === 'function' && (
// //             <div className="rounded-2xl border border-[#9B7B34]/40 bg-[#FAF7F2] p-4">
// //               <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#731A15]">
// //                 <UserCheck className="h-4 w-4 text-[#9B7B34]" />
// //                 <span>Reassign Task to Employee</span>
// //               </div>

// //               <div className="flex flex-wrap items-center gap-2">
// //                 <select
// //                   value={selectedEmployeeId}
// //                   onChange={(e) => setSelectedEmployeeId(e.target.value)}
// //                   className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //                 >
// //                   <option value="">Select Employee...</option>
// //                   {employees.map((emp) => (
// //                     <option key={emp.id} value={emp.id}>
// //                       {emp.name} ({emp.id})
// //                     </option>
// //                   ))}
// //                 </select>

// //                 <input
// //                   type="text"
// //                   value={reassignNote}
// //                   onChange={(e) => setReassignNote(e.target.value)}
// //                   placeholder="Optional note (e.g. re-verify room photos)"
// //                   className="min-w-[200px] flex-1 rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //                 />

// //                 <button
// //                   type="button"
// //                   disabled={!selectedEmployeeId}
// //                   onClick={() => {
// //                     const emp = employees.find((e) => e.id === selectedEmployeeId);
// //                     if (!emp) return;
// //                     onReassignListing(record, emp, reassignNote.trim());
// //                     setReassignNote('');
// //                   }}
// //                   className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
// //                 >
// //                   Reassign
// //                 </button>
// //               </div>

// //               {activeReassignment && (
// //                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-[11px] text-[#2B2B2A]">
// //                   <div>
// //                     <span className="font-bold text-[#731A15]">
// //                       Reassigned:
// //                     </span>{' '}
// //                     {activeReassignment.employeeName}
// //                     {activeReassignment.employeeId
// //                       ? ` (${activeReassignment.employeeId})`
// //                       : ''}
// //                     {activeReassignment.note ? (
// //                       <span className="ml-2 text-[#595957]">
// //                         • Note: {activeReassignment.note}
// //                       </span>
// //                     ) : null}
// //                   </div>
// //                   <div className="text-[#595957]">
// //                     By {activeReassignment.assignedBy}
// //                     {activeReassignment.reassignedAt
// //                       ? ` • ${new Date(
// //                           activeReassignment.reassignedAt
// //                         ).toLocaleString()}`
// //                       : ''}
// //                   </div>
// //                 </div>
// //               )}
// //             </div>
// //           )}

// //           {/* Submission Attribution */}
// //           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// //             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// //               Submission Attribution
// //             </h3>
// //             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
// //               <div>
// //                 <p className="text-[#595957]">Submitted By</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{employeeName}</p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Assigned TL</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{assignedTl}</p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Visiting Customer</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {visitingCustomer}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* 1. Property Details & Location */}
// //           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// //             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// //               1. Property Details & Location
// //             </h3>
// //             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
// //               <div>
// //                 <p className="text-[#595957]">Project / Society Name</p>
// //                 {isEditing ? (
// //                   <input
// //                     className={inputClass}
// //                     value={draft.projectName || ''}
// //                     onChange={(e) =>
// //                       handleFieldChange('projectName', e.target.value)
// //                     }
// //                   />
// //                 ) : (
// //                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                     {activeData.projectName || '—'}
// //                   </p>
// //                 )}
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Listing Type</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.listingType || '—'}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Category / Sub-Type</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.propertyCategory || '—'} •{' '}
// //                   {activeData.propertySubType || '—'}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Floor / Wing</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   Floor {activeData.floorNumber || '—'}/
// //                   {activeData.totalFloors || '—'} • {activeData.wing || '—'}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Locality</p>
// //                 {isEditing ? (
// //                   <input
// //                     className={inputClass}
// //                     value={draft.locality || ''}
// //                     onChange={(e) =>
// //                       handleFieldChange('locality', e.target.value)
// //                     }
// //                   />
// //                 ) : (
// //                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                     {activeData.locality || '—'}
// //                   </p>
// //                 )}
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">City</p>
// //                 {isEditing ? (
// //                   <input
// //                     className={inputClass}
// //                     value={draft.city || ''}
// //                     onChange={(e) => handleFieldChange('city', e.target.value)}
// //                   />
// //                 ) : (
// //                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                     {activeData.city || '—'}
// //                   </p>
// //                 )}
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Pin Code</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.pinCode || '—'}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Address & Landmark</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.address || activeData.landmark || '—'}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* 2. Configuration & Specifications */}
// //           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// //             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// //               2. Configuration & Specifications
// //             </h3>
// //             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
// //               <div>
// //                 <p className="text-[#595957]">Configuration</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.configuration || '—'}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Carpet / Built-up / Super</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.carpetArea || '—'} /{' '}
// //                   {activeData.builtUpArea || '—'} /{' '}
// //                   {activeData.superBuiltUpArea || '—'} sq. ft.
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Rooms</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.bedrooms || 0} Bed • {activeData.bathrooms || 0}{' '}
// //                   Bath • {activeData.balconies || 0} Balc
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Furnishing & Facing</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {activeData.furnishingStatus || '—'} •{' '}
// //                   {activeData.facing || '—'}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* 3. Pricing & Owner */}
// //           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// //             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// //               3. Pricing & Client / Owner Info
// //             </h3>
// //             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
// //               <div>
// //                 <p className="text-[#595957]">
// //                   {isSale ? 'Expected Price' : 'Monthly Rent'}
// //                 </p>
// //                 <p className="mt-0.5 font-bold text-[#731A15]">
// //                   {isSale
// //                     ? formatCurrency(activeData.expectedPrice)
// //                     : `${formatCurrency(activeData.monthlyRent)}/mo`}
// //                 </p>
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Owner / Client Name</p>
// //                 {isEditing ? (
// //                   <input
// //                     className={inputClass}
// //                     value={draft.ownerName || ''}
// //                     onChange={(e) =>
// //                       handleFieldChange('ownerName', e.target.value)
// //                     }
// //                   />
// //                 ) : (
// //                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                     {ownerName || '—'}
// //                   </p>
// //                 )}
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Owner Phone</p>
// //                 {isEditing ? (
// //                   <input
// //                     className={inputClass}
// //                     value={draft.ownerPhone || ''}
// //                     onChange={(e) =>
// //                       handleFieldChange('ownerPhone', e.target.value)
// //                     }
// //                   />
// //                 ) : (
// //                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                     {ownerPhone || '—'}{' '}
// //                     {phoneVerified && (
// //                       <span className="ml-1 text-[10px] text-emerald-700">
// //                         (Verified)
// //                       </span>
// //                     )}
// //                   </p>
// //                 )}
// //               </div>
// //               <div>
// //                 <p className="text-[#595957]">Source / Email / Alt Phone</p>
// //                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
// //                   {propertySource || '—'}
// //                   {ownerEmail ? ` • ${ownerEmail}` : ''}
// //                   {alternatePhone ? ` • ${alternatePhone}` : ''}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* 4. Photos */}
// //           {photoEntries.length > 0 && (
// //             <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
// //               <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
// //                 Uploaded Room Photos
// //               </h3>
// //               <div className="space-y-3">
// //                 {photoEntries.map(([slotKey, value]) => {
// //                   const list = Array.isArray(value)
// //                     ? value
// //                     : value && typeof value === 'object' && value.url
// //                     ? [value]
// //                     : [];
// //                   if (!list.length) return null;

// //                   return (
// //                     <div key={slotKey}>
// //                       <p className="mb-1.5 text-xs font-bold text-[#2B2B2A]">
// //                         {slotKey.replace(/_/g, ' ')}
// //                       </p>
// //                       <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
// //                         {list.map((photo, idx) => {
// //                           const key = `${slotKey}_${idx}`;
// //                           const url =
// //                             typeof photo === 'string' ? photo : photo?.url;
// //                           if (!url || brokenPhotos[key]) return null;

// //                           return (
// //                             <img
// //                               key={key}
// //                               src={url}
// //                               alt={photo?.name || slotKey}
// //                               onError={() =>
// //                                 setBrokenPhotos((prev) => ({
// //                                   ...prev,
// //                                   [key]: true,
// //                                 }))
// //                               }
// //                               className="h-24 w-full rounded-xl border border-[#E8DFD1] object-cover"
// //                             />
// //                           );
// //                         })}
// //                       </div>
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>
// //           )}

// //           {/* Edit Footer */}
// //           {isEditing && (
// //             <div className="flex items-center justify-end gap-2 border-t border-[#E8DFD1] pt-4">
// //               <button
// //                 type="button"
// //                 onClick={handleCancelEdit}
// //                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
// //               >
// //                 <RotateCcw className="h-3.5 w-3.5" />
// //                 <span>Cancel</span>
// //               </button>
// //               <button
// //                 type="button"
// //                 onClick={handleSaveChanges}
// //                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
// //               >
// //                 <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
// //                 <span>Save Changes</span>
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }





// import React, { useState, useEffect } from 'react';
// import {
//   X,
//   CheckCircle2,
//   XCircle,
//   Send,
//   Pencil,
//   Save,
//   RotateCcw,
//   UserCheck,
// } from 'lucide-react';
// import { formatCurrency } from '../../utils/formatters';
// import { calculatePricePerSqFt } from '../../utils/calculations';
// import StatusBadge from '../common/StatusBadge';

// export default function PropertyInspectorModal({
//   record,
//   employees = [],
//   permissions,
//   initialEditMode = false,
//   onClose,
//   onUpdateStatus,
//   onSaveEdit,
//   onReassignListing,
//   onMarkReassignedCompleted,
// }) {
//   const [isEditing, setIsEditing] = useState(initialEditMode);
//   const [draft, setDraft] = useState(null);
//   const [brokenPhotos, setBrokenPhotos] = useState({});
//   const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
//   const [reassignNote, setReassignNote] = useState('');

//   useEffect(() => {
//     if (record) {
//       setDraft({ ...record });
//       setIsEditing(Boolean(initialEditMode));
//       setBrokenPhotos({});
//       setSelectedEmployeeId(
//         record.assignedEmployeeId || record.reassignedToEmployeeId || ''
//       );
//       setReassignNote('');
//     } else {
//       setDraft(null);
//       setIsEditing(false);
//       setBrokenPhotos({});
//       setSelectedEmployeeId('');
//       setReassignNote('');
//     }
//   }, [record, initialEditMode]);

//   if (!record || !draft) return null;

//   const canVerify = permissions?.verifyProperty === 'Yes';
//   const canPublish = permissions?.publishProperty === 'Yes';
//   const canEdit =
//     permissions?.editProperty === 'Yes' || permissions?.editProperty === 'Limited';

//   const activeData = isEditing ? draft : record;
//   const isSale = activeData.listingType === 'For Sale';

//   const photosSource =
//     activeData.photos && typeof activeData.photos === 'object'
//       ? activeData.photos
//       : activeData.raw?.photos && typeof activeData.raw.photos === 'object'
//       ? activeData.raw.photos
//       : {};
//   const photoEntries = Object.entries(photosSource);

//   const ownerName = activeData.ownerName || activeData.raw?.ownerName || '';
//   const ownerEmail = activeData.ownerEmail || activeData.raw?.ownerEmail || '';
//   const ownerPhone = activeData.ownerPhone || activeData.raw?.ownerPhone || '';
//   const alternatePhone =
//     activeData.alternatePhone || activeData.raw?.alternatePhone || '';
//   const propertySource =
//     activeData.propertySource || activeData.raw?.propertySource || '';
//   const phoneVerified = Boolean(
//     activeData.phoneVerified ?? activeData.raw?.phoneVerified
//   );

//   const employeeName =
//     activeData.createdByEmployeeName ||
//     activeData.raw?.createdByEmployeeName ||
//     activeData.createdByEmployeeEmail ||
//     activeData.raw?.createdByEmployeeEmail ||
//     '—';
//   const assignedTl =
//     activeData.assignedTlName ||
//     activeData.raw?.assignedTlName ||
//     activeData.assignedTlEmail ||
//     activeData.raw?.assignedTlEmail ||
//     '—';
//   const visitingCustomer =
//     activeData.visitingCustomerName ||
//     activeData.raw?.visitingCustomerName ||
//     '—';

//   const activeReassignment =
//     activeData.reassignment ||
//     (activeData.reassignedToEmployeeName
//       ? {
//           id: activeData.reassignmentId || null,
//           listingId: activeData.id,
//           employeeId: activeData.reassignedToEmployeeId || '',
//           employeeName: activeData.reassignedToEmployeeName,
//           employeeEmail: activeData.reassignedToEmployeeEmail || '',
//           assignedBy: activeData.reassignedBy || 'Admin',
//           reassignedAt: activeData.reassignedAt,
//           completedAt: activeData.reassignedCompletedAt || null,
//           completedBy: activeData.reassignedCompletedBy || null,
//           status: activeData.reassignmentStatus || 'Reassigned',
//           note: activeData.reassignNote || '',
//         }
//       : null);

//   const handleFieldChange = (field, value) => {
//     setDraft((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSaveChanges = () => {
//     if (!onSaveEdit) {
//       setIsEditing(false);
//       return;
//     }

//     const updatedPricePerSqFt = calculatePricePerSqFt(draft);
//     const primaryPriceNumeric =
//       draft.listingType === 'For Sale'
//         ? Number(String(draft.expectedPrice ?? '').replace(/,/g, '')) || 0
//         : Number(String(draft.monthlyRent ?? '').replace(/,/g, '')) || 0;

//     const { id, submittedAt, submittedAtLabel, ...editablePayload } = draft;

//     onSaveEdit(
//       record.id,
//       {
//         ...editablePayload,
//         pricePerSqFt: updatedPricePerSqFt,
//         primaryPriceNumeric,
//       },
//       'Edited Collected Listing'
//     );

//     setIsEditing(false);
//   };

//   const handleCancelEdit = () => {
//     setDraft({ ...record });
//     setIsEditing(false);
//   };

//   const inputClass =
//     'mt-1 w-full rounded-lg border border-[#D8CEBE] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]';

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
//       <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
//         {/* Header */}
//         <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
//           <div>
//             <div className="flex flex-wrap items-center gap-2">
//               <span className="font-mono text-xs font-bold text-[#731A15]">
//                 {activeData.id}
//               </span>
//               <StatusBadge status={activeData.verificationStatus} />
//               <StatusBadge status={activeData.listingStatus} />
//               <StatusBadge status={activeData.availability || 'Available'} />
//             </div>
//             <h2 className="mt-1 text-lg font-extrabold text-[#1E1E1D]">
//               {activeData.configuration || 'Listing'} •{' '}
//               {activeData.projectName || activeData.societyName || 'Property'}
//             </h2>
//           </div>

//           <div className="flex items-center gap-2">
//             {canEdit && !isEditing && (
//               <button
//                 type="button"
//                 onClick={() => setIsEditing(true)}
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] hover:bg-[#FAF7F2]"
//               >
//                 <Pencil className="h-3.5 w-3.5 text-[#9B7B34]" />
//                 <span>Edit Listing</span>
//               </button>
//             )}
//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           </div>
//         </div>

//         <div className="space-y-5 p-6">
//           {/* Moderation Action Bar */}
//           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
//             <div className="flex flex-wrap items-center gap-2">
//               {canVerify && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       onUpdateStatus(
//                         record.id,
//                         { verificationStatus: 'Verified' },
//                         'Marked Listing Verified'
//                       )
//                     }
//                     className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
//                   >
//                     <CheckCircle2 className="h-3.5 w-3.5" />
//                     <span>Mark Verified</span>
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       onUpdateStatus(
//                         record.id,
//                         {
//                           verificationStatus: 'Rejected',
//                           listingStatus: 'Rejected',
//                         },
//                         'Rejected Listing'
//                       )
//                     }
//                     className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
//                   >
//                     <XCircle className="h-3.5 w-3.5" />
//                     <span>Reject</span>
//                   </button>
//                 </>
//               )}

//               {canPublish && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     onUpdateStatus(
//                       record.id,
//                       {
//                         listingStatus: 'Live',
//                         verificationStatus: 'Verified',
//                       },
//                       'Approved & Published Live'
//                     )
//                   }
//                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//                 >
//                   <Send className="h-3.5 w-3.5 text-[#9B7B34]" />
//                   <span>Approve & Publish Live</span>
//                 </button>
//               )}
//             </div>

//             <div className="flex items-center gap-2">
//               <label className="text-xs font-bold text-[#595957]">
//                 Availability:
//               </label>
//               <select
//                 value={activeData.availability || 'Available'}
//                 onChange={(e) =>
//                   onUpdateStatus(
//                     record.id,
//                     { availability: e.target.value },
//                     `Updated Availability to ${e.target.value}`
//                   )
//                 }
//                 className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-1.5 text-xs font-bold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//               >
//                 <option value="Available">Available</option>
//                 <option value="Booked">Booked</option>
//                 <option value="Sold">Sold</option>
//                 <option value="Rented">Rented</option>
//               </select>
//             </div>
//           </div>

//           {/* Reassign to Employee Bar */}
//           {typeof onReassignListing === 'function' && (
//             <div className="rounded-2xl border border-[#9B7B34]/40 bg-[#FAF7F2] p-4">
//               <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#731A15]">
//                 <UserCheck className="h-4 w-4 text-[#9B7B34]" />
//                 <span>Reassign Task to Employee</span>
//               </div>

//               <div className="flex flex-wrap items-center gap-2">
//                 <select
//                   value={selectedEmployeeId}
//                   onChange={(e) => setSelectedEmployeeId(e.target.value)}
//                   className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                 >
//                   <option value="">Select Employee...</option>
//                   {employees.map((emp) => (
//                     <option key={emp.id} value={emp.id}>
//                       {emp.name} ({emp.id})
//                     </option>
//                   ))}
//                 </select>

//                 <input
//                   type="text"
//                   value={reassignNote}
//                   onChange={(e) => setReassignNote(e.target.value)}
//                   placeholder="Optional note (e.g. re-verify room photos)"
//                   className="min-w-[200px] flex-1 rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                 />

//                 <button
//                   type="button"
//                   disabled={!selectedEmployeeId}
//                   onClick={() => {
//                     const emp = employees.find((e) => e.id === selectedEmployeeId);
//                     if (!emp) return;
//                     onReassignListing(record, emp, reassignNote.trim());
//                     setReassignNote('');
//                   }}
//                   className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Reassign
//                 </button>
//               </div>

//               {activeReassignment && (
//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-[11px] text-[#2B2B2A]">
//                   <div>
//                     <span className="font-bold text-[#731A15]">
//                       {activeReassignment.status === 'Completed'
//                         ? 'Completed:'
//                         : 'Reassigned:'}
//                     </span>{' '}
//                     {activeReassignment.employeeName}
//                     {activeReassignment.employeeId
//                       ? ` (${activeReassignment.employeeId})`
//                       : ''}
//                     {activeReassignment.note ? (
//                       <span className="ml-2 text-[#595957]">
//                         • Note: {activeReassignment.note}
//                       </span>
//                     ) : null}
//                   </div>

//                   <div className="flex flex-wrap items-center gap-2">
//                     <span className="text-[#595957]">
//                       By {activeReassignment.assignedBy}
//                       {activeReassignment.reassignedAt
//                         ? ` • ${new Date(
//                             activeReassignment.reassignedAt
//                           ).toLocaleString()}`
//                         : ''}
//                     </span>
//                     {activeReassignment.status !== 'Completed' &&
//                       typeof onMarkReassignedCompleted === 'function' && (
//                         <button
//                           type="button"
//                           onClick={() =>
//                             onMarkReassignedCompleted({
//                               ...activeReassignment,
//                               listingId: activeReassignment.listingId || record.id,
//                             })
//                           }
//                           className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-800"
//                         >
//                           Mark Completed
//                         </button>
//                       )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Submission Attribution */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               Submission Attribution
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
//               <div>
//                 <p className="text-[#595957]">Submitted By</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{employeeName}</p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Assigned TL</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{assignedTl}</p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Visiting Customer</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {visitingCustomer}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 1. Property Details & Location */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               1. Property Details & Location
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">Project / Society Name</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.projectName || ''}
//                     onChange={(e) =>
//                       handleFieldChange('projectName', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.projectName || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Listing Type</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.listingType || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Category / Sub-Type</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.propertyCategory || '—'} •{' '}
//                   {activeData.propertySubType || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Floor / Wing</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   Floor {activeData.floorNumber || '—'}/
//                   {activeData.totalFloors || '—'} • {activeData.wing || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Locality</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.locality || ''}
//                     onChange={(e) =>
//                       handleFieldChange('locality', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.locality || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">City</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.city || ''}
//                     onChange={(e) => handleFieldChange('city', e.target.value)}
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.city || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Pin Code</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.pinCode || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Address & Landmark</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.address || activeData.landmark || '—'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 2. Configuration & Specifications */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               2. Configuration & Specifications
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">Configuration</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.configuration || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Carpet / Built-up / Super</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.carpetArea || '—'} /{' '}
//                   {activeData.builtUpArea || '—'} /{' '}
//                   {activeData.superBuiltUpArea || '—'} sq. ft.
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Rooms</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.bedrooms || 0} Bed • {activeData.bathrooms || 0}{' '}
//                   Bath • {activeData.balconies || 0} Balc
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Furnishing & Facing</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.furnishingStatus || '—'} •{' '}
//                   {activeData.facing || '—'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 3. Pricing & Owner */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               3. Pricing & Client / Owner Info
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">
//                   {isSale ? 'Expected Price' : 'Monthly Rent'}
//                 </p>
//                 <p className="mt-0.5 font-bold text-[#731A15]">
//                   {isSale
//                     ? formatCurrency(activeData.expectedPrice)
//                     : `${formatCurrency(activeData.monthlyRent)}/mo`}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Owner / Client Name</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.ownerName || ''}
//                     onChange={(e) =>
//                       handleFieldChange('ownerName', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {ownerName || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Owner Phone</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.ownerPhone || ''}
//                     onChange={(e) =>
//                       handleFieldChange('ownerPhone', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {ownerPhone || '—'}{' '}
//                     {phoneVerified && (
//                       <span className="ml-1 text-[10px] text-emerald-700">
//                         (Verified)
//                       </span>
//                     )}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Source / Email / Alt Phone</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {propertySource || '—'}
//                   {ownerEmail ? ` • ${ownerEmail}` : ''}
//                   {alternatePhone ? ` • ${alternatePhone}` : ''}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 4. Photos */}
//           {photoEntries.length > 0 && (
//             <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//               <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//                 Uploaded Room Photos
//               </h3>
//               <div className="space-y-3">
//                 {photoEntries.map(([slotKey, value]) => {
//                   const list = Array.isArray(value)
//                     ? value
//                     : value && typeof value === 'object' && value.url
//                     ? [value]
//                     : [];
//                   if (!list.length) return null;

//                   return (
//                     <div key={slotKey}>
//                       <p className="mb-1.5 text-xs font-bold text-[#2B2B2A]">
//                         {slotKey.replace(/_/g, ' ')}
//                       </p>
//                       <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
//                         {list.map((photo, idx) => {
//                           const key = `${slotKey}_${idx}`;
//                           const url =
//                             typeof photo === 'string' ? photo : photo?.url;
//                           if (!url || brokenPhotos[key]) return null;

//                           return (
//                             <img
//                               key={key}
//                               src={url}
//                               alt={photo?.name || slotKey}
//                               onError={() =>
//                                 setBrokenPhotos((prev) => ({
//                                   ...prev,
//                                   [key]: true,
//                                 }))
//                               }
//                               className="h-24 w-full rounded-xl border border-[#E8DFD1] object-cover"
//                             />
//                           );
//                         })}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Edit Footer */}
//           {isEditing && (
//             <div className="flex items-center justify-end gap-2 border-t border-[#E8DFD1] pt-4">
//               <button
//                 type="button"
//                 onClick={handleCancelEdit}
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
//               >
//                 <RotateCcw className="h-3.5 w-3.5" />
//                 <span>Cancel</span>
//               </button>
//               <button
//                 type="button"
//                 onClick={handleSaveChanges}
//                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//               >
//                 <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
//                 <span>Save Changes</span>
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from 'react';
// import {
//   X,
//   CheckCircle2,
//   XCircle,
//   Send,
//   Pencil,
//   Save,
//   RotateCcw,
//   UserCheck,
// } from 'lucide-react';
// import { formatCurrency } from '../../utils/formatters';
// import { calculatePricePerSqFt } from '../../utils/calculations';
// import StatusBadge from '../common/StatusBadge';

// function maskPhone(phone) {
//   if (!phone) return '—';
//   const digits = String(phone).replace(/\D/g, '');
//   if (digits.length < 4) return '****';
//   if (digits.length <= 6) {
//     return `${digits.slice(0, 2)}${'*'.repeat(digits.length - 2)}`;
//   }
//   return `${digits.slice(0, 4)}${'*'.repeat(Math.max(2, digits.length - 6))}${digits.slice(-2)}`;
// }

// function maskEmail(email) {
//   if (!email || !String(email).includes('@')) return '—';
//   const [local, domain] = String(email).trim().split('@');
//   if (!local || !domain) return '—';
//   const start = local.slice(0, 2);
//   const end = local.length > 3 ? local.slice(-1) : '';
//   const stars = '*'.repeat(Math.max(2, local.length - start.length - end.length));
//   return `${start}${stars}${end}@${domain}`;
// }

// export default function PropertyInspectorModal({
//   record,
//   employees = [],
//   permissions,
//   initialEditMode = false,
//   onClose,
//   onUpdateStatus,
//   onSaveEdit,
//   onReassignListing,
//   onMarkReassignedCompleted,
// }) {
//   const [isEditing, setIsEditing] = useState(initialEditMode);
//   const [draft, setDraft] = useState(null);
//   const [brokenPhotos, setBrokenPhotos] = useState({});
//   const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
//   const [reassignNote, setReassignNote] = useState('');

//   useEffect(() => {
//     if (record) {
//       setDraft({ ...record });
//       setIsEditing(Boolean(initialEditMode));
//       setBrokenPhotos({});
//       setSelectedEmployeeId(
//         record.assignedEmployeeId || record.reassignedToEmployeeId || ''
//       );
//       setReassignNote('');
//     } else {
//       setDraft(null);
//       setIsEditing(false);
//       setBrokenPhotos({});
//       setSelectedEmployeeId('');
//       setReassignNote('');
//     }
//   }, [record, initialEditMode]);

//   if (!record || !draft) return null;

//   const canVerify = permissions?.verifyProperty === 'Yes';
//   const canPublish = permissions?.publishProperty === 'Yes';
//   const canEdit =
//     permissions?.editProperty === 'Yes' || permissions?.editProperty === 'Limited';

//   const activeData = isEditing ? draft : record;
//   const isSale = activeData.listingType === 'For Sale';

//   const photosSource =
//     activeData.photos && typeof activeData.photos === 'object'
//       ? activeData.photos
//       : activeData.raw?.photos && typeof activeData.raw.photos === 'object'
//       ? activeData.raw.photos
//       : {};
//   const photoEntries = Object.entries(photosSource);

//   const ownerName = activeData.ownerName || activeData.raw?.ownerName || '';
//   const ownerEmail = activeData.ownerEmail || activeData.raw?.ownerEmail || '';
//   const ownerPhone = activeData.ownerPhone || activeData.raw?.ownerPhone || '';
//   const alternatePhone =
//     activeData.alternatePhone || activeData.raw?.alternatePhone || '';
//   const propertySource =
//     activeData.propertySource || activeData.raw?.propertySource || '';
//   const phoneVerified = Boolean(
//     activeData.phoneVerified ?? activeData.raw?.phoneVerified
//   );

//   const employeeName =
//     activeData.createdByEmployeeName ||
//     activeData.raw?.createdByEmployeeName ||
//     activeData.createdByEmployeeEmail ||
//     activeData.raw?.createdByEmployeeEmail ||
//     '—';
//   const assignedTl =
//     activeData.assignedTlName ||
//     activeData.raw?.assignedTlName ||
//     activeData.assignedTlEmail ||
//     activeData.raw?.assignedTlEmail ||
//     '—';
//   const visitingCustomer =
//     activeData.visitingCustomerName ||
//     activeData.raw?.visitingCustomerName ||
//     '—';

//   const activeReassignment =
//     activeData.reassignment ||
//     (activeData.reassignedToEmployeeName
//       ? {
//           id: activeData.reassignmentId || null,
//           listingId: activeData.id,
//           employeeId: activeData.reassignedToEmployeeId || '',
//           employeeName: activeData.reassignedToEmployeeName,
//           employeeEmail: activeData.reassignedToEmployeeEmail || '',
//           assignedBy: activeData.reassignedBy || 'Admin',
//           reassignedAt: activeData.reassignedAt,
//           completedAt: activeData.reassignedCompletedAt || null,
//           completedBy: activeData.reassignedCompletedBy || null,
//           status: activeData.reassignmentStatus || 'Reassigned',
//           note: activeData.reassignNote || '',
//         }
//       : null);

//   const handleFieldChange = (field, value) => {
//     setDraft((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleSaveChanges = () => {
//     if (!onSaveEdit) {
//       setIsEditing(false);
//       return;
//     }

//     const updatedPricePerSqFt = calculatePricePerSqFt(draft);
//     const primaryPriceNumeric =
//       draft.listingType === 'For Sale'
//         ? Number(String(draft.expectedPrice ?? '').replace(/,/g, '')) || 0
//         : Number(String(draft.monthlyRent ?? '').replace(/,/g, '')) || 0;

//     const { id, submittedAt, submittedAtLabel, ...editablePayload } = draft;

//     onSaveEdit(
//       record.id,
//       {
//         ...editablePayload,
//         pricePerSqFt: updatedPricePerSqFt,
//         primaryPriceNumeric,
//       },
//       'Edited Collected Listing'
//     );

//     setIsEditing(false);
//   };

//   const handleCancelEdit = () => {
//     setDraft({ ...record });
//     setIsEditing(false);
//   };

//   const handleReassignSubmit = () => {
//     const emp = employees.find((e) => e.id === selectedEmployeeId);
//     if (!emp || typeof onReassignListing !== 'function') return;

//     const cleanNote = reassignNote.trim();
//     onReassignListing(record, emp, cleanNote);
//     setReassignNote('');

//     window.dispatchEvent(
//       new CustomEvent('zerobriks:reassignments-updated', {
//         detail: {
//           listingId: record.id,
//           employeeId: emp.id,
//           employeeEmail: emp.email || '',
//           note: cleanNote,
//         },
//       })
//     );
//   };

//   const inputClass =
//     'mt-1 w-full rounded-lg border border-[#D8CEBE] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]';

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
//       <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
//         {/* Header */}
//         <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
//           <div>
//             <div className="flex flex-wrap items-center gap-2">
//               <span className="font-mono text-xs font-bold text-[#731A15]">
//                 {activeData.id}
//               </span>
//               <StatusBadge status={activeData.verificationStatus} />
//               <StatusBadge status={activeData.listingStatus} />
//               <StatusBadge status={activeData.availability || 'Available'} />
//             </div>
//             <h2 className="mt-1 text-lg font-extrabold text-[#1E1E1D]">
//               {activeData.configuration || 'Listing'} •{' '}
//               {activeData.projectName || activeData.societyName || 'Property'}
//             </h2>
//           </div>

//           <div className="flex items-center gap-2">
//             {canEdit && !isEditing && (
//               <button
//                 type="button"
//                 onClick={() => setIsEditing(true)}
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] hover:bg-[#FAF7F2]"
//               >
//                 <Pencil className="h-3.5 w-3.5 text-[#9B7B34]" />
//                 <span>Edit Listing</span>
//               </button>
//             )}
//             <button
//               type="button"
//               onClick={onClose}
//               className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           </div>
//         </div>

//         <div className="space-y-5 p-6">
//           {/* Moderation Action Bar */}
//           <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
//             <div className="flex flex-wrap items-center gap-2">
//               {canVerify && (
//                 <>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       onUpdateStatus(
//                         record.id,
//                         { verificationStatus: 'Verified' },
//                         'Marked Listing Verified'
//                       )
//                     }
//                     className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
//                   >
//                     <CheckCircle2 className="h-3.5 w-3.5" />
//                     <span>Mark Verified</span>
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       onUpdateStatus(
//                         record.id,
//                         {
//                           verificationStatus: 'Rejected',
//                           listingStatus: 'Rejected',
//                         },
//                         'Rejected Listing'
//                       )
//                     }
//                     className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
//                   >
//                     <XCircle className="h-3.5 w-3.5" />
//                     <span>Reject</span>
//                   </button>
//                 </>
//               )}

//               {canPublish && (
//                 <button
//                   type="button"
//                   onClick={() =>
//                     onUpdateStatus(
//                       record.id,
//                       {
//                         listingStatus: 'Live',
//                         verificationStatus: 'Verified',
//                       },
//                       'Approved & Published Live'
//                     )
//                   }
//                   className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//                 >
//                   <Send className="h-3.5 w-3.5 text-[#9B7B34]" />
//                   <span>Approve &amp; Publish Live</span>
//                 </button>
//               )}
//             </div>

//             <div className="flex items-center gap-2">
//               <label className="text-xs font-bold text-[#595957]">
//                 Availability:
//               </label>
//               <select
//                 value={activeData.availability || 'Available'}
//                 onChange={(e) =>
//                   onUpdateStatus(
//                     record.id,
//                     { availability: e.target.value },
//                     `Updated Availability to ${e.target.value}`
//                   )
//                 }
//                 className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-1.5 text-xs font-bold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//               >
//                 <option value="Available">Available</option>
//                 <option value="Booked">Booked</option>
//                 <option value="Sold">Sold</option>
//                 <option value="Rented">Rented</option>
//               </select>
//             </div>
//           </div>

//           {/* Reassign to Employee Bar */}
//           {typeof onReassignListing === 'function' && (
//             <div className="rounded-2xl border border-[#9B7B34]/40 bg-[#FAF7F2] p-4">
//               <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#731A15]">
//                 <UserCheck className="h-4 w-4 text-[#9B7B34]" />
//                 <span>Reassign Task to Employee</span>
//               </div>

//               <div className="flex flex-wrap items-center gap-2">
//                 <select
//                   value={selectedEmployeeId}
//                   onChange={(e) => setSelectedEmployeeId(e.target.value)}
//                   className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                 >
//                   <option value="">Select Employee...</option>
//                   {employees.map((emp) => (
//                     <option key={emp.id} value={emp.id}>
//                       {emp.name} ({emp.id})
//                     </option>
//                   ))}
//                 </select>

//                 <input
//                   type="text"
//                   value={reassignNote}
//                   onChange={(e) => setReassignNote(e.target.value)}
//                   placeholder="Optional note (e.g. re-verify room photos)"
//                   className="min-w-[200px] flex-1 rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                 />

//                 <button
//                   type="button"
//                   disabled={!selectedEmployeeId}
//                   onClick={handleReassignSubmit}
//                   className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Reassign
//                 </button>
//               </div>

//               {activeReassignment && (
//                 <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-[11px] text-[#2B2B2A]">
//                   <div>
//                     <span className="font-bold text-[#731A15]">
//                       {activeReassignment.status === 'Completed'
//                         ? 'Completed:'
//                         : 'Reassigned:'}
//                     </span>{' '}
//                     {activeReassignment.employeeName}
//                     {activeReassignment.employeeId
//                       ? ` (${activeReassignment.employeeId})`
//                       : ''}
//                     {activeReassignment.note ? (
//                       <span className="ml-2 text-[#595957]">
//                         - Note: {activeReassignment.note}
//                       </span>
//                     ) : null}
//                   </div>

//                   <div className="flex flex-wrap items-center gap-2">
//                     <span className="text-[#595957]">
//                       By {activeReassignment.assignedBy}
//                       {activeReassignment.reassignedAt
//                         ? ` • ${new Date(
//                             activeReassignment.reassignedAt
//                           ).toLocaleString()}`
//                         : ''}
//                     </span>
//                     {activeReassignment.status !== 'Completed' &&
//                       typeof onMarkReassignedCompleted === 'function' && (
//                         <button
//                           type="button"
//                           onClick={() => {
//                             onMarkReassignedCompleted({
//                               ...activeReassignment,
//                               listingId: activeReassignment.listingId || record.id,
//                             });
//                             window.dispatchEvent(
//                               new CustomEvent('zerobriks:reassignments-updated', {
//                                 detail: { listingId: record.id, status: 'Completed' },
//                               })
//                             );
//                           }}
//                           className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-800"
//                         >
//                           Mark Completed
//                         </button>
//                       )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Submission Attribution */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               Submission Attribution
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
//               <div>
//                 <p className="text-[#595957]">Submitted By</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{employeeName}</p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Assigned TL</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">{assignedTl}</p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Visiting Customer</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {visitingCustomer}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 1. Property Details & Location */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               1. Property Details &amp; Location
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">Project / Society Name</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.projectName || ''}
//                     onChange={(e) =>
//                       handleFieldChange('projectName', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.projectName || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Listing Type</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.listingType || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Category / Sub-Type</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.propertyCategory || '—'} •{' '}
//                   {activeData.propertySubType || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Floor / Wing</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   Floor {activeData.floorNumber || '—'}/
//                   {activeData.totalFloors || '—'} • {activeData.wing || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Locality</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.locality || ''}
//                     onChange={(e) =>
//                       handleFieldChange('locality', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.locality || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">City</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.city || ''}
//                     onChange={(e) => handleFieldChange('city', e.target.value)}
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {activeData.city || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Pin Code</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.pinCode || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Address &amp; Landmark</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.address || activeData.landmark || '—'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 2. Configuration & Specifications */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               2. Configuration &amp; Specifications
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">Configuration</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.configuration || '—'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Carpet / Built-up / Super</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.carpetArea || '—'} /{' '}
//                   {activeData.builtUpArea || '—'} /{' '}
//                   {activeData.superBuiltUpArea || '—'} sq. ft.
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Rooms</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.bedrooms || 0} Bed • {activeData.bathrooms || 0}{' '}
//                   Bath • {activeData.balconies || 0} Balc
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Furnishing &amp; Facing</p>
//                 <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                   {activeData.furnishingStatus || '—'} •{' '}
//                   {activeData.facing || '—'}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* 3. Pricing & Owner (Masked in View Mode) */}
//           <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//             <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//               3. Pricing &amp; Client / Owner Info
//             </h3>
//             <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
//               <div>
//                 <p className="text-[#595957]">
//                   {isSale ? 'Expected Price' : 'Monthly Rent'}
//                 </p>
//                 <p className="mt-0.5 font-bold text-[#731A15]">
//                   {isSale
//                     ? formatCurrency(activeData.expectedPrice)
//                     : `${formatCurrency(activeData.monthlyRent)}/mo`}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-[#595957]">Owner / Client Name</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.ownerName || ''}
//                     onChange={(e) =>
//                       handleFieldChange('ownerName', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {ownerName || '—'}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Owner Phone (Masked)</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.ownerPhone || ''}
//                     onChange={(e) =>
//                       handleFieldChange('ownerPhone', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-mono font-bold text-[#2B2B2A]">
//                     {maskPhone(ownerPhone)}{' '}
//                     {phoneVerified && (
//                       <span className="ml-1 font-sans text-[10px] text-emerald-700">
//                         (Verified)
//                       </span>
//                     )}
//                   </p>
//                 )}
//               </div>
//               <div>
//                 <p className="text-[#595957]">Source / Email (Masked) / Alt Phone</p>
//                 {isEditing ? (
//                   <input
//                     className={inputClass}
//                     value={draft.ownerEmail || ''}
//                     onChange={(e) =>
//                       handleFieldChange('ownerEmail', e.target.value)
//                     }
//                   />
//                 ) : (
//                   <p className="mt-0.5 font-bold text-[#2B2B2A]">
//                     {propertySource || '—'}
//                     {ownerEmail ? ` • ${maskEmail(ownerEmail)}` : ''}
//                     {alternatePhone ? ` • ${maskPhone(alternatePhone)}` : ''}
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* 4. Photos */}
//           {photoEntries.length > 0 && (
//             <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
//               <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
//                 Uploaded Room Photos
//               </h3>
//               <div className="space-y-3">
//                 {photoEntries.map(([slotKey, value]) => {
//                   const list = Array.isArray(value)
//                     ? value
//                     : value && typeof value === 'object' && value.url
//                     ? [value]
//                     : [];
//                   if (!list.length) return null;

//                   return (
//                     <div key={slotKey}>
//                       <p className="mb-1.5 text-xs font-bold text-[#2B2B2A]">
//                         {slotKey.replace(/_/g, ' ')}
//                       </p>
//                       <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
//                         {list.map((photo, idx) => {
//                           const key = `${slotKey}_${idx}`;
//                           const url =
//                             typeof photo === 'string' ? photo : photo?.url;
//                           if (!url || brokenPhotos[key]) return null;

//                           return (
//                             <img
//                               key={key}
//                               src={url}
//                               alt={photo?.name || slotKey}
//                               onError={() =>
//                                 setBrokenPhotos((prev) => ({
//                                   ...prev,
//                                   [key]: true,
//                                 }))
//                               }
//                               className="h-24 w-full rounded-xl border border-[#E8DFD1] object-cover"
//                             />
//                           );
//                         })}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* Edit Footer */}
//           {isEditing && (
//             <div className="flex items-center justify-end gap-2 border-t border-[#E8DFD1] pt-4">
//               <button
//                 type="button"
//                 onClick={handleCancelEdit}
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
//               >
//                 <RotateCcw className="h-3.5 w-3.5" />
//                 <span>Cancel</span>
//               </button>
//               <button
//                 type="button"
//                 onClick={handleSaveChanges}
//                 className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
//               >
//                 <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
//                 <span>Save Changes</span>
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  Send,
  Pencil,
  Save,
  RotateCcw,
  UserCheck,
  ImageOff,
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { calculatePricePerSqFt } from '../../utils/calculations';
import StatusBadge from '../common/StatusBadge';

function maskPhone(phone) {
  if (!phone) return '—';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 4) return '****';
  if (digits.length <= 6) {
    return `${digits.slice(0, 2)}${'*'.repeat(digits.length - 2)}`;
  }
  return `${digits.slice(0, 4)}${'*'.repeat(Math.max(2, digits.length - 6))}${digits.slice(-2)}`;
}

function maskEmail(email) {
  if (!email || !String(email).includes('@')) return '—';
  const [local, domain] = String(email).trim().split('@');
  if (!local || !domain) return '—';
  const start = local.slice(0, 2);
  const end = local.length > 3 ? local.slice(-1) : '';
  const stars = '*'.repeat(Math.max(2, local.length - start.length - end.length));
  return `${start}${stars}${end}@${domain}`;
}

function resolvePhotoUrl(photo) {
  if (!photo) return '';
  if (typeof photo === 'string') return photo.trim();
  const candidate =
    photo.url ||
    photo.src ||
    photo.dataUrl ||
    photo.preview ||
    photo.imageUrl ||
    photo.base64 ||
    '';
  return typeof candidate === 'string' ? candidate.trim() : '';
}

function resolveIsAdminViewer(viewerRole, isAdminView, permissions) {
  if (typeof isAdminView === 'boolean') return isAdminView;
  if (viewerRole) {
    const role = String(viewerRole).toLowerCase();
    return role === 'admin' || role === 'super_admin' || role === 'superadmin';
  }
  if (
    permissions?.verifyProperty === 'Yes' ||
    permissions?.publishProperty === 'Yes'
  ) {
    return true;
  }
  try {
    const rawAdmin =
      sessionStorage.getItem('zerobriks_admin_session_v1') ||
      localStorage.getItem('zerobriks_admin_session_v1');
    if (rawAdmin) {
      const parsed = JSON.parse(rawAdmin);
      const role = String(parsed?.role || '').toLowerCase();
      if (role === 'admin' || role === 'super_admin' || role === 'superadmin') {
        return true;
      }
      if (parsed?.email) return true;
    }
  } catch {
    // Ignore storage errors
  }
  return false;
}

export default function PropertyInspectorModal({
  record,
  employees = [],
  permissions,
  viewerRole,
  isAdminView,
  initialEditMode = false,
  onClose,
  onUpdateStatus,
  onSaveEdit,
  onReassignListing,
  onMarkReassignedCompleted,
}) {
  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [draft, setDraft] = useState(null);
  const [brokenPhotos, setBrokenPhotos] = useState({});
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [reassignNote, setReassignNote] = useState('');

  useEffect(() => {
    if (record) {
      setDraft({ ...record });
      setIsEditing(Boolean(initialEditMode));
      setBrokenPhotos({});
      setSelectedEmployeeId(
        record.assignedEmployeeId || record.reassignedToEmployeeId || ''
      );
      setReassignNote('');
    } else {
      setDraft(null);
      setIsEditing(false);
      setBrokenPhotos({});
      setSelectedEmployeeId('');
      setReassignNote('');
    }
  }, [record, initialEditMode]);

  if (!record || !draft) return null;

  const canViewRawContact = resolveIsAdminViewer(
    viewerRole,
    isAdminView,
    permissions
  );

  const canVerify = permissions?.verifyProperty === 'Yes';
  const canPublish = permissions?.publishProperty === 'Yes';
  const canEdit =
    permissions?.editProperty === 'Yes' || permissions?.editProperty === 'Limited';

  const activeData = isEditing ? draft : record;
  const isSale = activeData.listingType === 'For Sale';

  const photosSource =
    activeData.photos && typeof activeData.photos === 'object'
      ? activeData.photos
      : activeData.raw?.photos && typeof activeData.raw.photos === 'object'
      ? activeData.raw.photos
      : {};
  const photoEntries = Array.isArray(photosSource)
    ? [['uploaded_photos', photosSource]]
    : Object.entries(photosSource);

  const ownerName = activeData.ownerName || activeData.raw?.ownerName || '';
  const ownerEmail = activeData.ownerEmail || activeData.raw?.ownerEmail || '';
  const ownerPhone = activeData.ownerPhone || activeData.raw?.ownerPhone || '';
  const alternatePhone =
    activeData.alternatePhone || activeData.raw?.alternatePhone || '';
  const propertySource =
    activeData.propertySource || activeData.raw?.propertySource || '';
  const phoneVerified = Boolean(
    activeData.phoneVerified ?? activeData.raw?.phoneVerified
  );

  const displayOwnerPhone = canViewRawContact
    ? ownerPhone || '—'
    : maskPhone(ownerPhone);
  const displayOwnerEmail = canViewRawContact
    ? ownerEmail || '—'
    : maskEmail(ownerEmail);
  const displayAlternatePhone = alternatePhone
    ? canViewRawContact
      ? alternatePhone
      : maskPhone(alternatePhone)
    : '';

  const employeeName =
    activeData.createdByEmployeeName ||
    activeData.raw?.createdByEmployeeName ||
    activeData.createdByEmployeeEmail ||
    activeData.raw?.createdByEmployeeEmail ||
    '—';
  const assignedTl =
    activeData.assignedTlName ||
    activeData.raw?.assignedTlName ||
    activeData.assignedTlEmail ||
    activeData.raw?.assignedTlEmail ||
    '—';
  const visitingCustomer =
    activeData.visitingCustomerName ||
    activeData.raw?.visitingCustomerName ||
    '—';

  const activeReassignment =
    activeData.reassignment ||
    (activeData.reassignedToEmployeeName
      ? {
          id: activeData.reassignmentId || null,
          listingId: activeData.id,
          employeeId: activeData.reassignedToEmployeeId || '',
          employeeName: activeData.reassignedToEmployeeName,
          employeeEmail: activeData.reassignedToEmployeeEmail || '',
          assignedBy: activeData.reassignedBy || 'Admin',
          reassignedAt: activeData.reassignedAt,
          completedAt: activeData.reassignedCompletedAt || null,
          completedBy: activeData.reassignedCompletedBy || null,
          status: activeData.reassignmentStatus || 'Reassigned',
          note: activeData.reassignNote || '',
        }
      : null);

  const handleFieldChange = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveChanges = () => {
    if (!onSaveEdit) {
      setIsEditing(false);
      return;
    }

    const updatedPricePerSqFt = calculatePricePerSqFt(draft);
    const primaryPriceNumeric =
      draft.listingType === 'For Sale'
        ? Number(String(draft.expectedPrice ?? '').replace(/,/g, '')) || 0
        : Number(String(draft.monthlyRent ?? '').replace(/,/g, '')) || 0;

    const { id, submittedAt, submittedAtLabel, ...editablePayload } = draft;

    onSaveEdit(
      record.id,
      {
        ...editablePayload,
        pricePerSqFt: updatedPricePerSqFt,
        primaryPriceNumeric,
      },
      'Edited Collected Listing'
    );

    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setDraft({ ...record });
    setIsEditing(false);
  };

  const handleReassignSubmit = () => {
    const emp = employees.find((e) => e.id === selectedEmployeeId);
    if (!emp || typeof onReassignListing !== 'function') return;

    const cleanNote = reassignNote.trim();
    onReassignListing(record, emp, cleanNote);
    setReassignNote('');

    window.dispatchEvent(
      new CustomEvent('zerobriks:reassignments-updated', {
        detail: {
          listingId: record.id,
          employeeId: emp.id,
          employeeEmail: emp.email || '',
          note: cleanNote,
        },
      })
    );
  };

  const inputClass =
    'mt-1 w-full rounded-lg border border-[#D8CEBE] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#731A15]">
                {activeData.id}
              </span>
              <StatusBadge status={activeData.verificationStatus} />
              <StatusBadge status={activeData.listingStatus} />
              <StatusBadge status={activeData.availability || 'Available'} />
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-[#1E1E1D]">
              {activeData.configuration || 'Listing'} •{' '}
              {activeData.projectName || activeData.societyName || 'Property'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {canEdit && !isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] hover:bg-[#FAF7F2]"
              >
                <Pencil className="h-3.5 w-3.5 text-[#9B7B34]" />
                <span>Edit Listing</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          {/* Moderation Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              {canVerify && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateStatus(
                        record.id,
                        { verificationStatus: 'Verified' },
                        'Marked Listing Verified'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Mark Verified</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onUpdateStatus(
                        record.id,
                        {
                          verificationStatus: 'Rejected',
                          listingStatus: 'Rejected',
                        },
                        'Rejected Listing'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Reject</span>
                  </button>
                </>
              )}

              {canPublish && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(
                      record.id,
                      {
                        listingStatus: 'Live',
                        verificationStatus: 'Verified',
                      },
                      'Approved & Published Live'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
                >
                  <Send className="h-3.5 w-3.5 text-[#9B7B34]" />
                  <span>Approve &amp; Publish Live</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-[#595957]">
                Availability:
              </label>
              <select
                value={activeData.availability || 'Available'}
                onChange={(e) =>
                  onUpdateStatus(
                    record.id,
                    { availability: e.target.value },
                    `Updated Availability to ${e.target.value}`
                  )
                }
                className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-1.5 text-xs font-bold text-[#2B2B2A] outline-none focus:border-[#731A15]"
              >
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Sold">Sold</option>
                <option value="Rented">Rented</option>
              </select>
            </div>
          </div>

          {/* Reassign to Employee Bar */}
          {typeof onReassignListing === 'function' && (
            <div className="rounded-2xl border border-[#9B7B34]/40 bg-[#FAF7F2] p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#731A15]">
                <UserCheck className="h-4 w-4 text-[#9B7B34]" />
                <span>Reassign Task to Employee</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#731A15]"
                >
                  <option value="">Select Employee...</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.id})
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={reassignNote}
                  onChange={(e) => setReassignNote(e.target.value)}
                  placeholder="Optional note (e.g. re-verify room photos)"
                  className="min-w-[200px] flex-1 rounded-xl border border-[#D8CEBE] bg-white px-3 py-2 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
                />

                <button
                  type="button"
                  disabled={!selectedEmployeeId}
                  onClick={handleReassignSubmit}
                  className="rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#5B120F] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Reassign
                </button>
              </div>

              {activeReassignment && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-[11px] text-[#2B2B2A]">
                  <div>
                    <span className="font-bold text-[#731A15]">
                      {activeReassignment.status === 'Completed'
                        ? 'Completed:'
                        : 'Reassigned:'}
                    </span>{' '}
                    {activeReassignment.employeeName}
                    {activeReassignment.employeeId
                      ? ` (${activeReassignment.employeeId})`
                      : ''}
                    {activeReassignment.note ? (
                      <span className="ml-2 text-[#595957]">
                        - Note: {activeReassignment.note}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#595957]">
                      By {activeReassignment.assignedBy}
                      {activeReassignment.reassignedAt
                        ? ` • ${new Date(
                            activeReassignment.reassignedAt
                          ).toLocaleString()}`
                        : ''}
                    </span>
                    {activeReassignment.status !== 'Completed' &&
                      typeof onMarkReassignedCompleted === 'function' && (
                        <button
                          type="button"
                          onClick={() => {
                            onMarkReassignedCompleted({
                              ...activeReassignment,
                              listingId: activeReassignment.listingId || record.id,
                            });
                            window.dispatchEvent(
                              new CustomEvent('zerobriks:reassignments-updated', {
                                detail: { listingId: record.id, status: 'Completed' },
                              })
                            );
                          }}
                          className="rounded-lg bg-emerald-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-800"
                        >
                          Mark Completed
                        </button>
                      )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Submission Attribution */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
              Submission Attribution
            </h3>
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[#595957]">Submitted By</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">{employeeName}</p>
              </div>
              <div>
                <p className="text-[#595957]">Assigned TL</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">{assignedTl}</p>
              </div>
              <div>
                <p className="text-[#595957]">Visiting Customer</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {visitingCustomer}
                </p>
              </div>
            </div>
          </div>

          {/* 1. Property Details & Location */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
              1. Property Details &amp; Location
            </h3>
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-[#595957]">Project / Society Name</p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.projectName || ''}
                    onChange={(e) =>
                      handleFieldChange('projectName', e.target.value)
                    }
                  />
                ) : (
                  <p className="mt-0.5 font-bold text-[#2B2B2A]">
                    {activeData.projectName || '—'}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[#595957]">Listing Type</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.listingType || '—'}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Category / Sub-Type</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.propertyCategory || '—'} •{' '}
                  {activeData.propertySubType || '—'}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Floor / Wing</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  Floor {activeData.floorNumber || '—'}/
                  {activeData.totalFloors || '—'} • {activeData.wing || '—'}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Locality</p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.locality || ''}
                    onChange={(e) =>
                      handleFieldChange('locality', e.target.value)
                    }
                  />
                ) : (
                  <p className="mt-0.5 font-bold text-[#2B2B2A]">
                    {activeData.locality || '—'}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[#595957]">City</p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.city || ''}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                  />
                ) : (
                  <p className="mt-0.5 font-bold text-[#2B2B2A]">
                    {activeData.city || '—'}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[#595957]">Pin Code</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.pinCode || '—'}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Address &amp; Landmark</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.address || activeData.landmark || '—'}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Configuration & Specifications */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
              2. Configuration &amp; Specifications
            </h3>
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-[#595957]">Configuration</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.configuration || '—'}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Carpet / Built-up / Super</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.carpetArea || '—'} /{' '}
                  {activeData.builtUpArea || '—'} /{' '}
                  {activeData.superBuiltUpArea || '—'} sq. ft.
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Rooms</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.bedrooms || 0} Bed • {activeData.bathrooms || 0}{' '}
                  Bath • {activeData.balconies || 0} Balc
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Furnishing &amp; Facing</p>
                <p className="mt-0.5 font-bold text-[#2B2B2A]">
                  {activeData.furnishingStatus || '—'} •{' '}
                  {activeData.facing || '—'}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Pricing & Owner (Visible to Admin, Masked for Employee) */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
              3. Pricing &amp; Client / Owner Info
            </h3>
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-[#595957]">
                  {isSale ? 'Expected Price' : 'Monthly Rent'}
                </p>
                <p className="mt-0.5 font-bold text-[#731A15]">
                  {isSale
                    ? formatCurrency(activeData.expectedPrice)
                    : `${formatCurrency(activeData.monthlyRent)}/mo`}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Owner / Client Name</p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.ownerName || ''}
                    onChange={(e) =>
                      handleFieldChange('ownerName', e.target.value)
                    }
                  />
                ) : (
                  <p className="mt-0.5 font-bold text-[#2B2B2A]">
                    {ownerName || '—'}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[#595957]">
                  {canViewRawContact ? 'Owner Phone' : 'Owner Phone (Masked)'}
                </p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.ownerPhone || ''}
                    onChange={(e) =>
                      handleFieldChange('ownerPhone', e.target.value)
                    }
                  />
                ) : (
                  <p className="mt-0.5 font-mono font-bold text-[#2B2B2A]">
                    {displayOwnerPhone}{' '}
                    {phoneVerified && (
                      <span className="ml-1 font-sans text-[10px] text-emerald-700">
                        (Verified)
                      </span>
                    )}
                  </p>
                )}
              </div>
              <div>
                <p className="text-[#595957]">
                  {canViewRawContact
                    ? 'Source / Email / Alt Phone'
                    : 'Source / Email (Masked) / Alt Phone'}
                </p>
                {isEditing ? (
                  <input
                    className={inputClass}
                    value={draft.ownerEmail || ''}
                    onChange={(e) =>
                      handleFieldChange('ownerEmail', e.target.value)
                    }
                  />
                ) : (
                  <p className="mt-0.5 font-bold text-[#2B2B2A]">
                    {propertySource || '—'}
                    {ownerEmail ? ` • ${displayOwnerEmail}` : ''}
                    {displayAlternatePhone ? ` • ${displayAlternatePhone}` : ''}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 4. Photos */}
          {photoEntries.length > 0 && (
            <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
              <h3 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#9B7B34]">
                Uploaded Room Photos
              </h3>
              <div className="space-y-3">
                {photoEntries.map(([slotKey, value]) => {
                  const list = Array.isArray(value)
                    ? value
                    : value && typeof value === 'object'
                    ? [value]
                    : [];
                  if (!list.length) return null;

                  return (
                    <div key={slotKey}>
                      <p className="mb-1.5 text-xs font-bold text-[#2B2B2A]">
                        {slotKey.replace(/_/g, ' ')}
                      </p>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {list.map((photo, idx) => {
                          const key = `${slotKey}_${idx}`;
                          const url = resolvePhotoUrl(photo);

                          if (!url || brokenPhotos[key]) {
                            return (
                              <div
                                key={key}
                                className="flex h-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#E8DFD1] bg-[#FAF7F2] px-2 text-center text-[10px] text-[#595957]"
                              >
                                <ImageOff className="h-4 w-4 text-[#9B7B34]" />
                                <span>
                                  {photo?.name || slotKey} (no image data)
                                </span>
                              </div>
                            );
                          }

                          return (
                            <img
                              key={key}
                              src={url}
                              alt={photo?.name || slotKey}
                              onError={() =>
                                setBrokenPhotos((prev) => ({
                                  ...prev,
                                  [key]: true,
                                }))
                              }
                              className="h-24 w-full rounded-xl border border-[#E8DFD1] object-cover"
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Edit Footer */}
          {isEditing && (
            <div className="flex items-center justify-end gap-2 border-t border-[#E8DFD1] pt-4">
              <button
                type="button"
                onClick={handleCancelEdit}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-white px-4 py-2 text-xs font-bold text-[#595957] hover:bg-[#FAF7F2]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Cancel</span>
              </button>
              <button
                type="button"
                onClick={handleSaveChanges}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-4 py-2 text-xs font-bold text-white hover:bg-[#5B120F]"
              >
                <Save className="h-3.5 w-3.5 text-[#9B7B34]" />
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}