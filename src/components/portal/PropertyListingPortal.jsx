// import React, { useState, useMemo, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
// import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// import {
//   calculateWfhScore,
//   calculatePricePerSqFt,
//   calculateLoanSummary,
//   calculateCompletionPercent,
// } from '../../utils/calculations';
// import { validateStep } from '../../utils/validators';
// import PortalSidebar from './PortalSidebar';
// import LivePreviewModal from './LivePreviewModal';
// import SubmissionSuccess from './SubmissionSuccess';
// import Step1DetailsLocation from './steps/Step1DetailsLocation';
// import Step2SpecsLayout from './steps/Step2SpecsLayout';
// import Step3PricingLoan from './steps/Step3PricingLoan';
// import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// import Step5MediaPublish from './steps/Step5MediaPublish';

// export default function PropertyListingPortal({
//   showPreview,
//   setShowPreview,
//   onLastSavedChange,
//   onSubmitListing,
//   onOpenAdmin,
// }) {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
//   const [stepErrors, setStepErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSubmittedId, setLastSubmittedId] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       const now = new Date();
//       onLastSavedChange(
//         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       );
//     }, 600);
//     return () => clearTimeout(timer);
//   }, [formData, onLastSavedChange]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper =
//       val && !Number.isNaN(numeric) && numeric > 0
//         ? String(Math.round(numeric * 1.2))
//         : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: { url: ev.target.result, name: file.name },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       delete nextPhotos[categoryKey];
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
//     });
//     updateField('photos', sampleMap);
//   };

//   const resolvedConfiguration = useMemo(() => {
//     if (formData.configuration === 'Custom') {
//       return (formData.customConfig || '').trim() || 'Custom';
//     }
//     return formData.configuration;
//   }, [formData.configuration, formData.customConfig]);

//   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
//   const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
//   const loanSummary = useMemo(
//     () =>
//       calculateLoanSummary(
//         formData.loanAmount,
//         formData.loanInterestRate,
//         formData.loanTenureYears
//       ),
//     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
//   );
//   const completionPercent = useMemo(
//     () => calculateCompletionPercent(formData),
//     [formData]
//   );

//   const handleSelectStep = (targetStep) => {
//     if (targetStep < currentStep) {
//       setStepErrors({});
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     if (targetStep === currentStep) return;

//     const errors = validateStep(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handleNext = () => {
//     const errors = validateStep(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setStepErrors({});
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     const errors1 = validateStep(1, formData);
//     const errors2 = validateStep(2, formData);
//     const errors3 = validateStep(3, formData);
//     if (Object.keys(errors1).length > 0) {
//       setStepErrors(errors1);
//       setCurrentStep(1);
//       return;
//     }
//     if (Object.keys(errors2).length > 0) {
//       setStepErrors(errors2);
//       setCurrentStep(2);
//       return;
//     }
//     if (Object.keys(errors3).length > 0) {
//       setStepErrors(errors3);
//       setCurrentStep(3);
//       return;
//     }

//     const createdId = onSubmitListing(formData, resolvedConfiguration);
//     setLastSubmittedId(createdId);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setCurrentStep(1);
//     setStepErrors({});
//     setIsSubmitted(false);
//     setLastSubmittedId(null);
//   };

//   return (
//     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//       {isSubmitted ? (
//         <SubmissionSuccess
//           lastSubmittedId={lastSubmittedId}
//           formData={formData}
//           resolvedConfiguration={resolvedConfiguration}
//           onOpenAdmin={onOpenAdmin}
//           onResetForm={handleResetForm}
//         />
//       ) : (
//         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
//           <div className="lg:col-span-4">
//             <PortalSidebar
//               currentStep={currentStep}
//               onSelectStep={handleSelectStep}
//               onStepChange={handleSelectStep}
//               completionPercent={completionPercent}
//               readiness={completionPercent}
//             />
//           </div>

//           <section className="lg:col-span-8">
//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
//               {currentStep === 1 && (
//                 <Step1DetailsLocation
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                 />
//               )}

//               {currentStep === 2 && (
//                 <Step2SpecsLayout
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
//                   handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
//                 />
//               )}

//               {currentStep === 3 && (
//                 <Step3PricingLoan
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   pricePerSqFt={pricePerSqFt}
//                   loanSummary={loanSummary}
//                 />
//               )}

//               {currentStep === 4 && (
//                 <Step4AmenitiesInsights
//                   formData={formData}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {currentStep === 5 && (
//                 <Step5MediaPublish
//                   formData={formData}
//                   updateField={updateField}
//                   handlePhotoUpload={handlePhotoUpload}
//                   handleRemovePhoto={handleRemovePhoto}
//                   handleLoadSamplePhotos={handleLoadSamplePhotos}
//                   resolvedConfiguration={resolvedConfiguration}
//                   pricePerSqFt={pricePerSqFt}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {/* Wizard Footer Navigation */}
//               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
//                     currentStep === 1
//                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
//                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
//                   }`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                   <span>Previous</span>
//                 </button>

//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
//                     <span>Submit Property to Admin Panel</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>
//         </div>
//       )}

//       <LivePreviewModal
//         isOpen={showPreview}
//         onClose={() => setShowPreview(false)}
//         formData={formData}
//         resolvedConfiguration={resolvedConfiguration}
//         wfhScore={wfhScore}
//         pricePerSqFt={pricePerSqFt}
//         loanSummary={loanSummary}
//       />
//     </main>
//   );
// }




// import React, { useState, useMemo, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, CheckCircle2, PlusCircle } from 'lucide-react';
// import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// import {
//   calculateWfhScore,
//   calculatePricePerSqFt,
//   calculateLoanSummary,
//   calculateCompletionPercent,
// } from '../../utils/calculations';
// import { validateStep } from '../../utils/validators';
// import PortalLoginGate from './PortalLoginGate';
// import PortalSidebar from './PortalSidebar';
// import LivePreviewModal from './LivePreviewModal';
// import SubmissionSuccess from './SubmissionSuccess';
// import Step1DetailsLocation from './steps/Step1DetailsLocation';
// import Step2SpecsLayout from './steps/Step2SpecsLayout';
// import Step3PricingLoan from './steps/Step3PricingLoan';
// import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// import Step5MediaPublish from './steps/Step5MediaPublish';

// const AUTH_STORAGE_KEY = 'zerobriks_portal_auth_v1';

// export default function PropertyListingPortal({
//   showPreview,
//   setShowPreview,
//   onLastSavedChange,
//   onSubmitListing,
//   onOpenAdmin,
// }) {
//   const [portalUser, setPortalUser] = useState(() => {
//     try {
//       const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
//       return raw ? JSON.parse(raw) : null;
//     } catch {
//       return null;
//     }
//   });

//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
//   const [stepErrors, setStepErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSubmittedId, setLastSubmittedId] = useState(null);

//   useEffect(() => {
//     if (!portalUser) return;
//     const timer = setTimeout(() => {
//       const now = new Date();
//       onLastSavedChange(
//         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       );
//     }, 600);
//     return () => clearTimeout(timer);
//   }, [formData, onLastSavedChange, portalUser]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper =
//       val && !Number.isNaN(numeric) && numeric > 0
//         ? String(Math.round(numeric * 1.2))
//         : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: { url: ev.target.result, name: file.name },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       delete nextPhotos[categoryKey];
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
//     });
//     updateField('photos', sampleMap);
//   };

//   const resolvedConfiguration = useMemo(() => {
//     if (formData.configuration === 'Custom') {
//       return (formData.customConfig || '').trim() || 'Custom';
//     }
//     return formData.configuration;
//   }, [formData.configuration, formData.customConfig]);

//   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
//   const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
//   const loanSummary = useMemo(
//     () =>
//       calculateLoanSummary(
//         formData.loanAmount,
//         formData.loanInterestRate,
//         formData.loanTenureYears
//       ),
//     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
//   );
//   const completionPercent = useMemo(
//     () => calculateCompletionPercent(formData),
//     [formData]
//   );

//   const handleSelectStep = (targetStep) => {
//     if (targetStep < currentStep) {
//       setStepErrors({});
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     if (targetStep === currentStep) return;

//     const errors = validateStep(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handleNext = () => {
//     const errors = validateStep(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setStepErrors({});
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     const errors1 = validateStep(1, formData);
//     const errors2 = validateStep(2, formData);
//     const errors3 = validateStep(3, formData);
//     if (Object.keys(errors1).length > 0) {
//       setStepErrors(errors1);
//       setCurrentStep(1);
//       return;
//     }
//     if (Object.keys(errors2).length > 0) {
//       setStepErrors(errors2);
//       setCurrentStep(2);
//       return;
//     }
//     if (Object.keys(errors3).length > 0) {
//       setStepErrors(errors3);
//       setCurrentStep(3);
//       return;
//     }

//     const createdId = onSubmitListing(formData, resolvedConfiguration);
//     setLastSubmittedId(createdId);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setCurrentStep(1);
//     setStepErrors({});
//     setIsSubmitted(false);
//     setLastSubmittedId(null);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   if (!portalUser) {
//     return (
//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//         <PortalLoginGate onAuthenticated={(userInfo) => setPortalUser(userInfo)} />
//       </main>
//     );
//   }

//   return (
//     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//       {/* Signed-in Session Bar */}
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-4 py-2.5 text-xs">
//         <p className="text-[#595957]">
//           Signed in as{' '}
//           <span className="font-bold text-[#731A15]">{portalUser.email}</span>
//         </p>
//         <button
//           type="button"
//           onClick={handleResetForm}
//           className="inline-flex items-center gap-1.5 rounded-lg border border-[#731A15] bg-[#731A15] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
//         >
//           <PlusCircle className="h-3.5 w-3.5" />
//           <span>Add Property</span>
//         </button>
//       </div>

//       {isSubmitted ? (
//         <SubmissionSuccess
//           lastSubmittedId={lastSubmittedId}
//           formData={formData}
//           resolvedConfiguration={resolvedConfiguration}
//           onOpenAdmin={onOpenAdmin}
//           onResetForm={handleResetForm}
//         />
//       ) : (
//         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
//           <div className="lg:col-span-4">
//             <PortalSidebar
//               currentStep={currentStep}
//               onSelectStep={handleSelectStep}
//               onStepChange={handleSelectStep}
//               completionPercent={completionPercent}
//               readiness={completionPercent}
//             />
//           </div>

//           <section className="lg:col-span-8">
//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
//               {currentStep === 1 && (
//                 <Step1DetailsLocation
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                 />
//               )}

//               {currentStep === 2 && (
//                 <Step2SpecsLayout
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
//                   handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
//                 />
//               )}

//               {currentStep === 3 && (
//                 <Step3PricingLoan
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   pricePerSqFt={pricePerSqFt}
//                   loanSummary={loanSummary}
//                 />
//               )}

//               {currentStep === 4 && (
//                 <Step4AmenitiesInsights
//                   formData={formData}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {currentStep === 5 && (
//                 <Step5MediaPublish
//                   formData={formData}
//                   updateField={updateField}
//                   handlePhotoUpload={handlePhotoUpload}
//                   handleRemovePhoto={handleRemovePhoto}
//                   handleLoadSamplePhotos={handleLoadSamplePhotos}
//                   resolvedConfiguration={resolvedConfiguration}
//                   pricePerSqFt={pricePerSqFt}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {/* Wizard Footer Navigation */}
//               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
//                     currentStep === 1
//                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
//                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
//                   }`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                   <span>Previous</span>
//                 </button>

//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
//                     <span>Submit Property to Admin Panel</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>
//         </div>
//       )}

//       <LivePreviewModal
//         isOpen={showPreview}
//         onClose={() => setShowPreview(false)}
//         formData={formData}
//         resolvedConfiguration={resolvedConfiguration}
//         wfhScore={wfhScore}
//         pricePerSqFt={pricePerSqFt}
//         loanSummary={loanSummary}
//       />
//     </main>
//   );
// }


// import React, { useState, useMemo, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, CheckCircle2, PlusCircle } from 'lucide-react';
// import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// import {
//   calculateWfhScore,
//   calculatePricePerSqFt,
//   calculateLoanSummary,
//   calculateCompletionPercent,
// } from '../../utils/calculations';
// import { validateStep } from '../../utils/validators';
// import PortalLoginGate from './PortalLoginGate';
// import PortalSidebar from './PortalSidebar';
// import LivePreviewModal from './LivePreviewModal';
// import SubmissionSuccess from './SubmissionSuccess';
// import Step1DetailsLocation from './steps/Step1DetailsLocation';
// import Step2SpecsLayout from './steps/Step2SpecsLayout';
// import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
// import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// import Step5MediaPublish from './steps/Step5MediaPublish';

// const AUTH_STORAGE_KEY = 'zerobriks_portal_auth_v1';

// export default function PropertyListingPortal({
//   showPreview,
//   setShowPreview,
//   onLastSavedChange,
//   onSubmitListing,
//   onOpenAdmin,
//   onAuthChange,
// }) {
//   const [portalUser, setPortalUser] = useState(() => {
//     try {
//       const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
//       return raw ? JSON.parse(raw) : null;
//     } catch {
//       return null;
//     }
//   });

//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
//   const [stepErrors, setStepErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSubmittedId, setLastSubmittedId] = useState(null);

//   useEffect(() => {
//     if (!portalUser) return;
//     const timer = setTimeout(() => {
//       const now = new Date();
//       onLastSavedChange(
//         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       );
//     }, 600);
//     return () => clearTimeout(timer);
//   }, [formData, onLastSavedChange, portalUser]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper =
//       val && !Number.isNaN(numeric) && numeric > 0
//         ? String(Math.round(numeric * 1.2))
//         : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: { url: ev.target.result, name: file.name },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       delete nextPhotos[categoryKey];
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
//     });
//     updateField('photos', sampleMap);
//   };

//   const resolvedConfiguration = useMemo(() => {
//     if (formData.configuration === 'Custom') {
//       return (formData.customConfig || '').trim() || 'Custom';
//     }
//     return formData.configuration;
//   }, [formData.configuration, formData.customConfig]);

//   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
//   const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
//   const loanSummary = useMemo(
//     () =>
//       calculateLoanSummary(
//         formData.loanAmount,
//         formData.loanInterestRate,
//         formData.loanTenureYears
//       ),
//     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
//   );
//   const completionPercent = useMemo(
//     () => calculateCompletionPercent(formData),
//     [formData]
//   );

//   const getValidatedStepErrors = (stepNum, data) => {
//     const baseErrors = validateStep(stepNum, data) || {};
//     if (stepNum === 3) {
//       return validateOwnerDetails(data, baseErrors);
//     }
//     return baseErrors;
//   };

//   const handleSelectStep = (targetStep) => {
//     if (targetStep < currentStep) {
//       setStepErrors({});
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     if (targetStep === currentStep) return;

//     if (currentStep < 3 && targetStep > 3) {
//       const errors3 = getValidatedStepErrors(3, formData);
//       if (Object.keys(errors3).length > 0) {
//         setStepErrors(errors3);
//         setCurrentStep(3);
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//         return;
//       }
//     }

//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handleNext = () => {
//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setStepErrors({});
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     const errors1 = getValidatedStepErrors(1, formData);
//     const errors2 = getValidatedStepErrors(2, formData);
//     const errors3 = getValidatedStepErrors(3, formData);
//     if (Object.keys(errors1).length > 0) {
//       setStepErrors(errors1);
//       setCurrentStep(1);
//       return;
//     }
//     if (Object.keys(errors2).length > 0) {
//       setStepErrors(errors2);
//       setCurrentStep(2);
//       return;
//     }
//     if (Object.keys(errors3).length > 0) {
//       setStepErrors(errors3);
//       setCurrentStep(3);
//       return;
//     }

//     const createdId = onSubmitListing(formData, resolvedConfiguration);
//     setLastSubmittedId(createdId);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setCurrentStep(1);
//     setStepErrors({});
//     setIsSubmitted(false);
//     setLastSubmittedId(null);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   if (!portalUser) {
//     return (
//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//         <PortalLoginGate
//           onAuthenticated={(userInfo) => {
//             setPortalUser(userInfo);
//             onAuthChange?.(true);
//           }}
//         />
//       </main>
//     );
//   }

//   return (
//     <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//       {/* Signed-in Session Bar */}
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FFFDF9] px-4 py-2.5 text-xs">
//         <p className="text-[#595957]">
//           Signed in as{' '}
//           <span className="font-bold text-[#731A15]">{portalUser.email}</span>
//         </p>
//         <button
//           type="button"
//           onClick={handleResetForm}
//           className="inline-flex items-center gap-1.5 rounded-lg border border-[#731A15] bg-[#731A15] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
//         >
//           <PlusCircle className="h-3.5 w-3.5" />
//           <span>Add Property</span>
//         </button>
//       </div>

//       {isSubmitted ? (
//         <SubmissionSuccess
//           lastSubmittedId={lastSubmittedId}
//           formData={formData}
//           resolvedConfiguration={resolvedConfiguration}
//           onOpenAdmin={onOpenAdmin}
//           onResetForm={handleResetForm}
//         />
//       ) : (
//         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
//           <div className="lg:col-span-4">
//             <PortalSidebar
//               currentStep={currentStep}
//               onSelectStep={handleSelectStep}
//               onStepChange={handleSelectStep}
//               completionPercent={completionPercent}
//               readiness={completionPercent}
//             />
//           </div>

//           <section className="lg:col-span-8">
//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
//               {currentStep === 1 && (
//                 <Step1DetailsLocation
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                 />
//               )}

//               {currentStep === 2 && (
//                 <Step2SpecsLayout
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
//                   handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
//                 />
//               )}

//               {currentStep === 3 && (
//                 <Step3PricingLoan
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   pricePerSqFt={pricePerSqFt}
//                   loanSummary={loanSummary}
//                 />
//               )}

//               {currentStep === 4 && (
//                 <Step4AmenitiesInsights
//                   formData={formData}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {currentStep === 5 && (
//                 <Step5MediaPublish
//                   formData={formData}
//                   updateField={updateField}
//                   handlePhotoUpload={handlePhotoUpload}
//                   handleRemovePhoto={handleRemovePhoto}
//                   handleLoadSamplePhotos={handleLoadSamplePhotos}
//                   resolvedConfiguration={resolvedConfiguration}
//                   pricePerSqFt={pricePerSqFt}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {/* Wizard Footer Navigation */}
//               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
//                     currentStep === 1
//                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
//                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
//                   }`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                   <span>Previous</span>
//                 </button>

//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
//                     <span>Submit Property to Admin Panel</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>
//         </div>
//       )}

//       <LivePreviewModal
//         isOpen={showPreview}
//         onClose={() => setShowPreview(false)}
//         formData={formData}
//         resolvedConfiguration={resolvedConfiguration}
//         wfhScore={wfhScore}
//         pricePerSqFt={pricePerSqFt}
//         loanSummary={loanSummary}
//       />
//     </main>
//   );
// }





// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   ChevronLeft,
//   ChevronRight,
//   CheckCircle2,
//   PlusCircle,
//   UserCheck,
//   Users,
//   Target,
//   MapPin,
//   Edit3,
//   Check,
//   TrendingUp,
//   Hourglass,
// } from 'lucide-react';
// import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// import {
//   calculateWfhScore,
//   calculatePricePerSqFt,
//   calculateLoanSummary,
//   calculateCompletionPercent,
// } from '../../utils/calculations';
// import { validateStep } from '../../utils/validators';
// import PortalLoginGate from './PortalLoginGate';
// import PortalSidebar from './PortalSidebar';
// import LivePreviewModal from './LivePreviewModal';
// import SubmissionSuccess from './SubmissionSuccess';
// import Step1DetailsLocation from './steps/Step1DetailsLocation';
// import Step2SpecsLayout from './steps/Step2SpecsLayout';
// import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
// import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// import Step5MediaPublish from './steps/Step5MediaPublish';

// const AUTH_STORAGE_KEY = 'zerobriks_portal_auth_v1';
// const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

// export default function PropertyListingPortal({
//   showPreview,
//   setShowPreview,
//   onLastSavedChange,
//   onSubmitListing,
//   onOpenAdmin,
//   onAuthChange,
//   achievedCount,
// }) {
//   const [portalUser, setPortalUser] = useState(() => {
//     try {
//       const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
//       return raw ? JSON.parse(raw) : null;
//     } catch {
//       return null;
//     }
//   });

//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
//   const [stepErrors, setStepErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSubmittedId, setLastSubmittedId] = useState(null);
//   const [sessionSubmissions, setSessionSubmissions] = useState(0);

//   // Visiting customer name state (scoped per logged-in employee)
//   const employeeKey = portalUser?.id || portalUser?.email || 'default';
//   const [visitingCustomer, setVisitingCustomer] = useState('');
//   const [editingCustomer, setEditingCustomer] = useState(false);

//   useEffect(() => {
//     if (!portalUser) return;
//     try {
//       const saved = sessionStorage.getItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`);
//       setVisitingCustomer(saved || '');
//     } catch {
//       // Ignore sessionStorage restrictions
//     }
//   }, [portalUser, employeeKey]);

//   const handleSaveVisitingCustomer = (value) => {
//     const clean = String(value || '').trim();
//     setVisitingCustomer(clean);
//     setEditingCustomer(false);
//     try {
//       sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
//     } catch {
//       // Ignore sessionStorage restrictions
//     }
//   };

//   useEffect(() => {
//     if (!portalUser) return;
//     const timer = setTimeout(() => {
//       const now = new Date();
//       onLastSavedChange(
//         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       );
//     }, 600);
//     return () => clearTimeout(timer);
//   }, [formData, onLastSavedChange, portalUser]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper =
//       val && !Number.isNaN(numeric) && numeric > 0
//         ? String(Math.round(numeric * 1.2))
//         : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: { url: ev.target.result, name: file.name },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       delete nextPhotos[categoryKey];
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
//     });
//     updateField('photos', sampleMap);
//   };

//   const resolvedConfiguration = useMemo(() => {
//     if (formData.configuration === 'Custom') {
//       return (formData.customConfig || '').trim() || 'Custom';
//     }
//     return formData.configuration;
//   }, [formData.configuration, formData.customConfig]);

//   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
//   const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
//   const loanSummary = useMemo(
//     () =>
//       calculateLoanSummary(
//         formData.loanAmount,
//         formData.loanInterestRate,
//         formData.loanTenureYears
//       ),
//     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
//   );
//   const completionPercent = useMemo(
//     () => calculateCompletionPercent(formData),
//     [formData]
//   );

//   const getValidatedStepErrors = (stepNum, data) => {
//     const baseErrors = validateStep(stepNum, data) || {};
//     if (stepNum === 3) {
//       return validateOwnerDetails(data, baseErrors);
//     }
//     return baseErrors;
//   };

//   const handleSelectStep = (targetStep) => {
//     if (targetStep < currentStep) {
//       setStepErrors({});
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     if (targetStep === currentStep) return;

//     if (currentStep < 3 && targetStep > 3) {
//       const errors3 = getValidatedStepErrors(3, formData);
//       if (Object.keys(errors3).length > 0) {
//         setStepErrors(errors3);
//         setCurrentStep(3);
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//         return;
//       }
//     }

//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handleNext = () => {
//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setStepErrors({});
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     const errors1 = getValidatedStepErrors(1, formData);
//     const errors2 = getValidatedStepErrors(2, formData);
//     const errors3 = getValidatedStepErrors(3, formData);
//     if (Object.keys(errors1).length > 0) {
//       setStepErrors(errors1);
//       setCurrentStep(1);
//       return;
//     }
//     if (Object.keys(errors2).length > 0) {
//       setStepErrors(errors2);
//       setCurrentStep(2);
//       return;
//     }
//     if (Object.keys(errors3).length > 0) {
//       setStepErrors(errors3);
//       setCurrentStep(3);
//       return;
//     }

//     const payload = {
//       ...formData,
//       createdByEmployeeId: portalUser?.id || '',
//       createdByEmployeeName: portalUser?.name || portalUser?.email || '',
//       createdByEmployeeEmail: portalUser?.email || '',
//       assignedTlName: portalUser?.assignedTlName || '',
//       assignedTlEmail: portalUser?.assignedTlEmail || '',
//       visitingCustomerName: visitingCustomer || formData.ownerName || '',
//     };

//     const createdId = onSubmitListing(payload, resolvedConfiguration);
//     setLastSubmittedId(createdId);
//     setSessionSubmissions((c) => c + 1);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setCurrentStep(1);
//     setStepErrors({});
//     setIsSubmitted(false);
//     setLastSubmittedId(null);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   if (!portalUser) {
//     return (
//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//         <PortalLoginGate
//           onAuthenticated={(userInfo) => {
//             setPortalUser(userInfo);
//             onAuthChange?.(true);
//           }}
//         />
//       </main>
//     );
//   }

//   const employeeDisplayName =
//     portalUser.name || (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
//   const tlDisplayName =
//     portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

//   const targetTotal = Math.max(1, Number(portalUser.target ?? 15) || 15);
//   const achievedTotal = Math.max(
//     0,
//     Number(
//       typeof achievedCount === 'number'
//         ? achievedCount
//         : (portalUser.achieved ?? 0) + sessionSubmissions
//     ) || 0
//   );
//   const remainingTotal = Math.max(0, targetTotal - achievedTotal);
//   const targetProgressPercent = Math.min(100, Math.round((achievedTotal / targetTotal) * 100));

//   return (
//     <main className="mx-auto max-w-7xl px-4 pt-20 pb-7 sm:px-6 lg:px-8">
//       {/* Executive Profile, Target & Field Visit Strip */}
//       <div className="mb-5 overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-xs">
//         <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
//           {/* Employee Identity & TL */}
//           <div className="flex flex-wrap items-center gap-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#731A15] text-white shadow-2xs">
//                 <UserCheck className="h-5 w-5 text-[#FAF7F2]" />
//               </div>
//               <div>
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="text-sm font-extrabold text-[#1E1E1D]">
//                     {employeeDisplayName}
//                   </span>
//                   {portalUser.id && (
//                     <span className="rounded-md border border-[#E8DFD1] bg-[#FAF7F2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#731A15]">
//                       {portalUser.id}
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-[11px] font-medium text-[#595957]">
//                   {portalUser.email}
//                 </p>
//               </div>
//             </div>

//             <span className="hidden h-8 w-px bg-[#E8DFD1] sm:block" />

//             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs">
//               <Users className="h-3.5 w-3.5 text-[#9B7B34]" />
//               <span className="font-medium text-[#595957]">Reporting TL:</span>
//               <span className="font-bold text-[#2B2B2A]">{tlDisplayName}</span>
//             </div>
//           </div>

//           {/* Right Controls: Visiting Customer + Add Property */}
//           <div className="flex flex-wrap items-center gap-2.5">
//             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs">
//               <MapPin className="h-3.5 w-3.5 shrink-0 text-[#731A15]" />
//               <span className="font-medium text-[#595957]">Visiting:</span>
//               {editingCustomer || !visitingCustomer ? (
//                 <div className="flex items-center gap-1.5">
//                   <input
//                     type="text"
//                     value={visitingCustomer}
//                     onChange={(e) => setVisitingCustomer(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === 'Enter') {
//                         e.preventDefault();
//                         handleSaveVisitingCustomer(visitingCustomer);
//                       }
//                     }}
//                     placeholder="Customer name"
//                     className="w-36 rounded-lg border border-[#D9CFC1] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => handleSaveVisitingCustomer(visitingCustomer)}
//                     className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
//                   >
//                     <Check className="h-3 w-3" />
//                     <span>Save</span>
//                   </button>
//                 </div>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={() => setEditingCustomer(true)}
//                   className="inline-flex items-center gap-1.5 font-bold text-[#731A15] transition hover:underline"
//                 >
//                   <span>{visitingCustomer}</span>
//                   <Edit3 className="h-3 w-3 text-[#9B7B34]" />
//                 </button>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={handleResetForm}
//               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#5A0311]"
//             >
//               <PlusCircle className="h-3.5 w-3.5 text-[#9B7B34]" />
//               <span>Add Property</span>
//             </button>
//           </div>
//         </div>

//         {/* Target Breakdown & Progress Row */}
//         <div className="grid grid-cols-1 gap-3 border-t border-[#E8DFD1] bg-[#FAF7F2]/80 px-5 py-3 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <Target className="h-4 w-4 text-[#731A15]" />
//               <span className="font-semibold text-[#595957]">Target</span>
//             </div>
//             <span className="text-sm font-extrabold text-[#1E1E1D]">{targetTotal}</span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <TrendingUp className="h-4 w-4 text-emerald-700" />
//               <span className="font-semibold text-[#595957]">Achieved</span>
//             </div>
//             <span className="text-sm font-extrabold text-emerald-700">{achievedTotal}</span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <Hourglass className="h-4 w-4 text-[#9B7B34]" />
//               <span className="font-semibold text-[#595957]">Remaining</span>
//             </div>
//             <span className="text-sm font-extrabold text-[#731A15]">{remainingTotal}</span>
//           </div>

//           <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
//             <div className="flex items-center justify-between text-[11px] font-bold">
//               <span className="uppercase tracking-wider text-[#595957]">Target Attainment</span>
//               <span className="text-[#731A15]">{targetProgressPercent}%</span>
//             </div>
//             <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DFD1]">
//               <div
//                 className="h-full rounded-full bg-[#731A15] transition-all duration-300"
//                 style={{ width: `${targetProgressPercent}%` }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {isSubmitted ? (
//         <SubmissionSuccess
//           lastSubmittedId={lastSubmittedId}
//           formData={formData}
//           resolvedConfiguration={resolvedConfiguration}
//           onOpenAdmin={onOpenAdmin}
//           onResetForm={handleResetForm}
//         />
//       ) : (
//         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
//           <div className="lg:col-span-4">
//             <PortalSidebar
//               currentStep={currentStep}
//               onSelectStep={handleSelectStep}
//               onStepChange={handleSelectStep}
//               completionPercent={completionPercent}
//               readiness={completionPercent}
//             />
//           </div>

//           <section className="lg:col-span-8">
//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
//               {currentStep === 1 && (
//                 <Step1DetailsLocation
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                 />
//               )}

//               {currentStep === 2 && (
//                 <Step2SpecsLayout
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
//                   handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
//                 />
//               )}

//               {currentStep === 3 && (
//                 <Step3PricingLoan
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   pricePerSqFt={pricePerSqFt}
//                   loanSummary={loanSummary}
//                 />
//               )}

//               {currentStep === 4 && (
//                 <Step4AmenitiesInsights
//                   formData={formData}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {currentStep === 5 && (
//                 <Step5MediaPublish
//                   formData={formData}
//                   updateField={updateField}
//                   handlePhotoUpload={handlePhotoUpload}
//                   handleRemovePhoto={handleRemovePhoto}
//                   handleLoadSamplePhotos={handleLoadSamplePhotos}
//                   resolvedConfiguration={resolvedConfiguration}
//                   pricePerSqFt={pricePerSqFt}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {/* Wizard Footer Navigation */}
//               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
//                     currentStep === 1
//                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
//                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
//                   }`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                   <span>Previous</span>
//                 </button>

//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
//                     <span>Submit Property to Admin Panel</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>
//         </div>
//       )}

//       <LivePreviewModal
//         isOpen={showPreview}
//         onClose={() => setShowPreview(false)}
//         formData={formData}
//         resolvedConfiguration={resolvedConfiguration}
//         wfhScore={wfhScore}
//         pricePerSqFt={pricePerSqFt}
//         loanSummary={loanSummary}
//       />
//     </main>
//   );
// }

import React, { useState, useMemo, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  PlusCircle,
  UserCheck,
  Users,
  Target,
  MapPin,
  Edit3,
  Check,
  TrendingUp,
  Hourglass,
} from 'lucide-react';
import { STORAGE_KEY_PORTAL_SESSION } from '../../constants/storageKeys';
import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
import {
  STORAGE_KEY_EMPLOYEE_TARGETS,
  DEFAULT_EMPLOYEE_TARGET,
  getAssignedTargetForEmployee,
} from '../../services/employeeTargetService';
import {
  calculateWfhScore,
  calculatePricePerSqFt,
  calculateLoanSummary,
  calculateCompletionPercent,
} from '../../utils/calculations';
import { validateStep } from '../../utils/validators';
import PortalLoginGate from './PortalLoginGate';
import PortalSidebar from './PortalSidebar';
import LivePreviewModal from './LivePreviewModal';
import SubmissionSuccess from './SubmissionSuccess';
import Step1DetailsLocation from './steps/Step1DetailsLocation';
import Step2SpecsLayout from './steps/Step2SpecsLayout';
import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
import Step5MediaPublish from './steps/Step5MediaPublish';

const AUTH_STORAGE_FALLBACK_KEY = 'zerobriks_portal_auth_v1';
const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

const readPortalUser = () => {
  try {
    const raw =
      sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
      sessionStorage.getItem(AUTH_STORAGE_FALLBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function PropertyListingPortal({
  showPreview,
  setShowPreview,
  onLastSavedChange,
  onSubmitListing,
  onOpenAdmin,
  onAuthChange,
  achievedCount,
  assignedTarget,
}) {
  const [portalUser, setPortalUser] = useState(() => readPortalUser());
  const [liveAssignedTarget, setLiveAssignedTarget] = useState(() =>
    getAssignedTargetForEmployee(readPortalUser(), DEFAULT_EMPLOYEE_TARGET)
  );

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
  const [stepErrors, setStepErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState(null);
  const [sessionSubmissions, setSessionSubmissions] = useState(0);

  // Visiting customer name state (scoped per logged-in employee)
  const employeeKey = portalUser?.id || portalUser?.email || 'default';
  const [visitingCustomer, setVisitingCustomer] = useState('');
  const [editingCustomer, setEditingCustomer] = useState(false);

  useEffect(() => {
    const syncUserAndTarget = () => {
      const nextUser = readPortalUser();
      setPortalUser(nextUser);
      setLiveAssignedTarget(getAssignedTargetForEmployee(nextUser, DEFAULT_EMPLOYEE_TARGET));
    };

    const handleStorage = (e) => {
      if (
        !e.key ||
        e.key === STORAGE_KEY_PORTAL_SESSION ||
        e.key === AUTH_STORAGE_FALLBACK_KEY ||
        e.key === STORAGE_KEY_EMPLOYEE_TARGETS
      ) {
        syncUserAndTarget();
      }
    };

    syncUserAndTarget();
    window.addEventListener('storage', handleStorage);
    window.addEventListener('zerobriks:targets-updated', syncUserAndTarget);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('zerobriks:targets-updated', syncUserAndTarget);
    };
  }, [assignedTarget]);

  useEffect(() => {
    if (!portalUser) return;
    try {
      const saved = sessionStorage.getItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`);
      setVisitingCustomer(saved || '');
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, [portalUser, employeeKey]);

  const handleSaveVisitingCustomer = (value) => {
    const clean = String(value || '').trim();
    setVisitingCustomer(clean);
    setEditingCustomer(false);
    try {
      sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
    } catch {
      // Ignore sessionStorage restrictions
    }
  };

  useEffect(() => {
    if (!portalUser) return;
    const timer = setTimeout(() => {
      const now = new Date();
      onLastSavedChange(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    }, 600);
    return () => clearTimeout(timer);
  }, [formData, onLastSavedChange, portalUser]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (stepErrors[field]) {
      setStepErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleBuiltUpAreaChange = (val) => {
    const numeric = Number(val);
    const calculatedSuper =
      val && !Number.isNaN(numeric) && numeric > 0
        ? String(Math.round(numeric * 1.2))
        : '';
    setFormData((prev) => ({
      ...prev,
      builtUpArea: val,
      superBuiltUpArea: calculatedSuper,
    }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = list.includes(item);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== item) : [...list, item],
      };
    });
  };

  const handleAddFurnishingFromDropdown = (item) => {
    if (!item) return;
    updateField('selectedFurnishingDropdown', item);
    if (!formData.furnishingItems.includes(item)) {
      updateField('furnishingItems', [...formData.furnishingItems, item]);
    }
  };

  const handlePhotoUpload = (categoryKey, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setFormData((prev) => ({
        ...prev,
        photos: {
          ...prev.photos,
          [categoryKey]: { url: ev.target.result, name: file.name },
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = (categoryKey) => {
    setFormData((prev) => {
      const nextPhotos = { ...prev.photos };
      delete nextPhotos[categoryKey];
      return { ...prev, photos: nextPhotos };
    });
  };

  const handleLoadSamplePhotos = () => {
    const sampleMap = {};
    PHOTO_CATEGORIES.forEach((cat) => {
      sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
    });
    updateField('photos', sampleMap);
  };

  const resolvedConfiguration = useMemo(() => {
    if (formData.configuration === 'Custom') {
      return (formData.customConfig || '').trim() || 'Custom';
    }
    return formData.configuration;
  }, [formData.configuration, formData.customConfig]);

  const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
  const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
  const loanSummary = useMemo(
    () =>
      calculateLoanSummary(
        formData.loanAmount,
        formData.loanInterestRate,
        formData.loanTenureYears
      ),
    [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
  );
  const completionPercent = useMemo(
    () => calculateCompletionPercent(formData),
    [formData]
  );

  const getValidatedStepErrors = (stepNum, data) => {
    const baseErrors = validateStep(stepNum, data) || {};
    if (stepNum === 3) {
      return validateOwnerDetails(data, baseErrors);
    }
    return baseErrors;
  };

  const handleSelectStep = (targetStep) => {
    if (targetStep < currentStep) {
      setStepErrors({});
      setCurrentStep(targetStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetStep === currentStep) return;

    if (currentStep < 3 && targetStep > 3) {
      const errors3 = getValidatedStepErrors(3, formData);
      if (Object.keys(errors3).length > 0) {
        setStepErrors(errors3);
        setCurrentStep(3);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    const errors = getValidatedStepErrors(currentStep, formData);
    setStepErrors(errors);
    if (Object.keys(errors).length === 0) {
      setCurrentStep(targetStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    const errors = getValidatedStepErrors(currentStep, formData);
    setStepErrors(errors);
    if (Object.keys(errors).length === 0) {
      setCurrentStep((prev) => Math.min(5, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setStepErrors({});
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    const errors1 = getValidatedStepErrors(1, formData);
    const errors2 = getValidatedStepErrors(2, formData);
    const errors3 = getValidatedStepErrors(3, formData);
    if (Object.keys(errors1).length > 0) {
      setStepErrors(errors1);
      setCurrentStep(1);
      return;
    }
    if (Object.keys(errors2).length > 0) {
      setStepErrors(errors2);
      setCurrentStep(2);
      return;
    }
    if (Object.keys(errors3).length > 0) {
      setStepErrors(errors3);
      setCurrentStep(3);
      return;
    }

    const activeUser = portalUser || readPortalUser() || {};

    const payload = {
      ...formData,
      createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
      createdByEmployeeName:
        activeUser.name || activeUser.employeeName || activeUser.email || '',
      createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
      assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
      assignedTlEmail: activeUser.assignedTlEmail || '',
      visitingCustomerName: visitingCustomer || formData.ownerName || '',
    };

    const createdId = onSubmitListing(payload, resolvedConfiguration);
    setLastSubmittedId(createdId);
    setSessionSubmissions((c) => c + 1);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setFormData({ ...INITIAL_DATA });
    setCurrentStep(1);
    setStepErrors({});
    setIsSubmitted(false);
    setLastSubmittedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!portalUser) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <PortalLoginGate
          onAuthenticated={(userInfo) => {
            const resolvedUser = userInfo || readPortalUser();
            setPortalUser(resolvedUser);
            setLiveAssignedTarget(
              getAssignedTargetForEmployee(resolvedUser, DEFAULT_EMPLOYEE_TARGET)
            );
            onAuthChange?.(true);
          }}
        />
      </main>
    );
  }

  const employeeDisplayName =
    portalUser.name || (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
  const tlDisplayName =
    portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

  const effectiveTarget =
    typeof assignedTarget === 'number' ? assignedTarget : liveAssignedTarget;
  const targetTotal = Math.max(0, Number(effectiveTarget ?? portalUser.target ?? DEFAULT_EMPLOYEE_TARGET) || 0);
  const achievedTotal = Math.max(
    0,
    Number(
      typeof achievedCount === 'number'
        ? achievedCount
        : (portalUser.achieved ?? 0) + sessionSubmissions
    ) || 0
  );
  const remainingTotal = Math.max(0, targetTotal - achievedTotal);
  const targetProgressPercent =
    targetTotal > 0 ? Math.min(100, Math.round((achievedTotal / targetTotal) * 100)) : 0;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-20 pb-7 sm:px-6 lg:px-8">
      {/* Executive Profile, Target & Field Visit Strip */}
      <div className="mb-5 overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-xs">
        <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Employee Identity & TL */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#731A15] text-white shadow-2xs">
                <UserCheck className="h-5 w-5 text-[#FAF7F2]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[#1E1E1D]">
                    {employeeDisplayName}
                  </span>
                  {portalUser.id && (
                    <span className="rounded-md border border-[#E8DFD1] bg-[#FAF7F2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#731A15]">
                      {portalUser.id}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-medium text-[#595957]">
                  {portalUser.email}
                </p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-[#E8DFD1] sm:block" />

            <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs">
              <Users className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span className="font-medium text-[#595957]">Reporting TL:</span>
              <span className="font-bold text-[#2B2B2A]">{tlDisplayName}</span>
            </div>
          </div>

          {/* Right Controls: Visiting Customer + Add Property */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#731A15]" />
              <span className="font-medium text-[#595957]">Visiting:</span>
              {editingCustomer || !visitingCustomer ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={visitingCustomer}
                    onChange={(e) => setVisitingCustomer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveVisitingCustomer(visitingCustomer);
                      }
                    }}
                    placeholder="Customer name"
                    className="w-36 rounded-lg border border-[#D9CFC1] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveVisitingCustomer(visitingCustomer)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
                  >
                    <Check className="h-3 w-3" />
                    <span>Save</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingCustomer(true)}
                  className="inline-flex items-center gap-1.5 font-bold text-[#731A15] transition hover:underline"
                >
                  <span>{visitingCustomer}</span>
                  <Edit3 className="h-3 w-3 text-[#9B7B34]" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#5A0311]"
            >
              <PlusCircle className="h-3.5 w-3.5 text-[#9B7B34]" />
              <span>Add Property</span>
            </button>
          </div>
        </div>

        {/* Target Breakdown & Progress Row */}
        <div className="grid grid-cols-1 gap-3 border-t border-[#E8DFD1] bg-[#FAF7F2]/80 px-5 py-3 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
          <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs">
              <Target className="h-4 w-4 text-[#731A15]" />
              <span className="font-semibold text-[#595957]">Target</span>
            </div>
            <span className="text-sm font-extrabold text-[#1E1E1D]">{targetTotal}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs">
              <TrendingUp className="h-4 w-4 text-emerald-700" />
              <span className="font-semibold text-[#595957]">Achieved</span>
            </div>
            <span className="text-sm font-extrabold text-emerald-700">{achievedTotal}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs">
              <Hourglass className="h-4 w-4 text-[#9B7B34]" />
              <span className="font-semibold text-[#595957]">Remaining</span>
            </div>
            <span className="text-sm font-extrabold text-[#731A15]">{remainingTotal}</span>
          </div>

          <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="uppercase tracking-wider text-[#595957]">Target Attainment</span>
              <span className="text-[#731A15]">{targetProgressPercent}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DFD1]">
              <div
                className="h-full rounded-full bg-[#731A15] transition-all duration-300"
                style={{ width: `${targetProgressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {isSubmitted ? (
        <SubmissionSuccess
          lastSubmittedId={lastSubmittedId}
          formData={formData}
          resolvedConfiguration={resolvedConfiguration}
          onOpenAdmin={onOpenAdmin}
          onResetForm={handleResetForm}
        />
      ) : (
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <PortalSidebar
              currentStep={currentStep}
              onSelectStep={handleSelectStep}
              onStepChange={handleSelectStep}
              completionPercent={completionPercent}
              readiness={completionPercent}
            />
          </div>

          <section className="lg:col-span-8">
            <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
              {currentStep === 1 && (
                <Step1DetailsLocation
                  formData={formData}
                  stepErrors={stepErrors}
                  updateField={updateField}
                />
              )}

              {currentStep === 2 && (
                <Step2SpecsLayout
                  formData={formData}
                  stepErrors={stepErrors}
                  updateField={updateField}
                  toggleArrayItem={toggleArrayItem}
                  handleBuiltUpAreaChange={handleBuiltUpAreaChange}
                  handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
                />
              )}

              {currentStep === 3 && (
                <Step3PricingLoan
                  formData={formData}
                  stepErrors={stepErrors}
                  updateField={updateField}
                  pricePerSqFt={pricePerSqFt}
                  loanSummary={loanSummary}
                />
              )}

              {currentStep === 4 && (
                <Step4AmenitiesInsights
                  formData={formData}
                  updateField={updateField}
                  toggleArrayItem={toggleArrayItem}
                  wfhScore={wfhScore}
                />
              )}

              {currentStep === 5 && (
                <Step5MediaPublish
                  formData={formData}
                  updateField={updateField}
                  handlePhotoUpload={handlePhotoUpload}
                  handleRemovePhoto={handleRemovePhoto}
                  handleLoadSamplePhotos={handleLoadSamplePhotos}
                  resolvedConfiguration={resolvedConfiguration}
                  pricePerSqFt={pricePerSqFt}
                  wfhScore={wfhScore}
                />
              )}

              {/* Wizard Footer Navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    currentStep === 1
                      ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
                      : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {currentStep < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
                  >
                    <span>Save & Continue</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
                    <span>Submit Property to Admin Panel</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      <LivePreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        formData={formData}
        resolvedConfiguration={resolvedConfiguration}
        wfhScore={wfhScore}
        pricePerSqFt={pricePerSqFt}
        loanSummary={loanSummary}
      />
    </main>
  );
}


// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   ChevronLeft,
//   ChevronRight,
//   CheckCircle2,
//   PlusCircle,
//   UserCheck,
//   Users,
//   Target,
//   MapPin,
//   Edit3,
//   Check,
//   TrendingUp,
//   Hourglass,
// } from 'lucide-react';
// import { STORAGE_KEY_PORTAL_SESSION } from '../../constants/storageKeys';
// import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// import {
//   calculateWfhScore,
//   calculatePricePerSqFt,
//   calculateLoanSummary,
//   calculateCompletionPercent,
// } from '../../utils/calculations';
// import { validateStep } from '../../utils/validators';
// import PortalLoginGate from './PortalLoginGate';
// import PortalSidebar from './PortalSidebar';
// import LivePreviewModal from './LivePreviewModal';
// import SubmissionSuccess from './SubmissionSuccess';
// import Step1DetailsLocation from './steps/Step1DetailsLocation';
// import Step2SpecsLayout from './steps/Step2SpecsLayout';
// import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
// import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// import Step5MediaPublish from './steps/Step5MediaPublish';

// const AUTH_STORAGE_FALLBACK_KEY = 'zerobriks_portal_auth_v1';
// const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

// const readPortalUser = () => {
//   try {
//     const raw =
//       sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
//       sessionStorage.getItem(AUTH_STORAGE_FALLBACK_KEY);
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// };

// export default function PropertyListingPortal({
//   showPreview,
//   setShowPreview,
//   onLastSavedChange,
//   onSubmitListing,
//   onOpenAdmin,
//   onAuthChange,
//   achievedCount,
// }) {
//   const [portalUser, setPortalUser] = useState(() => readPortalUser());

//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
//   const [stepErrors, setStepErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [lastSubmittedId, setLastSubmittedId] = useState(null);
//   const [sessionSubmissions, setSessionSubmissions] = useState(0);

//   // Visiting customer name state (scoped per logged-in employee)
//   const employeeKey = portalUser?.id || portalUser?.email || 'default';
//   const [visitingCustomer, setVisitingCustomer] = useState('');
//   const [editingCustomer, setEditingCustomer] = useState(false);

//   useEffect(() => {
//     const syncUser = () => setPortalUser(readPortalUser());
//     window.addEventListener('storage', syncUser);
//     return () => window.removeEventListener('storage', syncUser);
//   }, []);

//   useEffect(() => {
//     if (!portalUser) return;
//     try {
//       const saved = sessionStorage.getItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`);
//       setVisitingCustomer(saved || '');
//     } catch {
//       // Ignore sessionStorage restrictions
//     }
//   }, [portalUser, employeeKey]);

//   const handleSaveVisitingCustomer = (value) => {
//     const clean = String(value || '').trim();
//     setVisitingCustomer(clean);
//     setEditingCustomer(false);
//     try {
//       sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
//     } catch {
//       // Ignore sessionStorage restrictions
//     }
//   };

//   useEffect(() => {
//     if (!portalUser) return;
//     const timer = setTimeout(() => {
//       const now = new Date();
//       onLastSavedChange(
//         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//       );
//     }, 600);
//     return () => clearTimeout(timer);
//   }, [formData, onLastSavedChange, portalUser]);

//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     if (stepErrors[field]) {
//       setStepErrors((prev) => {
//         const next = { ...prev };
//         delete next[field];
//         return next;
//       });
//     }
//   };

//   const handleBuiltUpAreaChange = (val) => {
//     const numeric = Number(val);
//     const calculatedSuper =
//       val && !Number.isNaN(numeric) && numeric > 0
//         ? String(Math.round(numeric * 1.2))
//         : '';
//     setFormData((prev) => ({
//       ...prev,
//       builtUpArea: val,
//       superBuiltUpArea: calculatedSuper,
//     }));
//   };

//   const toggleArrayItem = (field, item) => {
//     setFormData((prev) => {
//       const list = Array.isArray(prev[field]) ? prev[field] : [];
//       const exists = list.includes(item);
//       return {
//         ...prev,
//         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
//       };
//     });
//   };

//   const handleAddFurnishingFromDropdown = (item) => {
//     if (!item) return;
//     updateField('selectedFurnishingDropdown', item);
//     if (!formData.furnishingItems.includes(item)) {
//       updateField('furnishingItems', [...formData.furnishingItems, item]);
//     }
//   };

//   const handlePhotoUpload = (categoryKey, file) => {
//     if (!file) return;
//     const reader = new FileReader();
//     reader.onload = (ev) => {
//       setFormData((prev) => ({
//         ...prev,
//         photos: {
//           ...prev.photos,
//           [categoryKey]: { url: ev.target.result, name: file.name },
//         },
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       delete nextPhotos[categoryKey];
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = () => {
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = { url: cat.sample, name: `${cat.key}_sample.jpg` };
//     });
//     updateField('photos', sampleMap);
//   };

//   const resolvedConfiguration = useMemo(() => {
//     if (formData.configuration === 'Custom') {
//       return (formData.customConfig || '').trim() || 'Custom';
//     }
//     return formData.configuration;
//   }, [formData.configuration, formData.customConfig]);

//   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
//   const pricePerSqFt = useMemo(() => calculatePricePerSqFt(formData), [formData]);
//   const loanSummary = useMemo(
//     () =>
//       calculateLoanSummary(
//         formData.loanAmount,
//         formData.loanInterestRate,
//         formData.loanTenureYears
//       ),
//     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
//   );
//   const completionPercent = useMemo(
//     () => calculateCompletionPercent(formData),
//     [formData]
//   );

//   const getValidatedStepErrors = (stepNum, data) => {
//     const baseErrors = validateStep(stepNum, data) || {};
//     if (stepNum === 3) {
//       return validateOwnerDetails(data, baseErrors);
//     }
//     return baseErrors;
//   };

//   const handleSelectStep = (targetStep) => {
//     if (targetStep < currentStep) {
//       setStepErrors({});
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//       return;
//     }
//     if (targetStep === currentStep) return;

//     if (currentStep < 3 && targetStep > 3) {
//       const errors3 = getValidatedStepErrors(3, formData);
//       if (Object.keys(errors3).length > 0) {
//         setStepErrors(errors3);
//         setCurrentStep(3);
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//         return;
//       }
//     }

//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep(targetStep);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handleNext = () => {
//     const errors = getValidatedStepErrors(currentStep, formData);
//     setStepErrors(errors);
//     if (Object.keys(errors).length === 0) {
//       setCurrentStep((prev) => Math.min(5, prev + 1));
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   };

//   const handlePrev = () => {
//     setStepErrors({});
//     setCurrentStep((prev) => Math.max(1, prev - 1));
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFinalSubmit = () => {
//     const errors1 = getValidatedStepErrors(1, formData);
//     const errors2 = getValidatedStepErrors(2, formData);
//     const errors3 = getValidatedStepErrors(3, formData);
//     if (Object.keys(errors1).length > 0) {
//       setStepErrors(errors1);
//       setCurrentStep(1);
//       return;
//     }
//     if (Object.keys(errors2).length > 0) {
//       setStepErrors(errors2);
//       setCurrentStep(2);
//       return;
//     }
//     if (Object.keys(errors3).length > 0) {
//       setStepErrors(errors3);
//       setCurrentStep(3);
//       return;
//     }

//     const activeUser = portalUser || readPortalUser() || {};

//     const payload = {
//       ...formData,
//       createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
//       createdByEmployeeName:
//         activeUser.name || activeUser.employeeName || activeUser.email || '',
//       createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
//       assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
//       assignedTlEmail: activeUser.assignedTlEmail || '',
//       visitingCustomerName: visitingCustomer || formData.ownerName || '',
//     };

//     const createdId = onSubmitListing(payload, resolvedConfiguration);
//     setLastSubmittedId(createdId);
//     setSessionSubmissions((c) => c + 1);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setCurrentStep(1);
//     setStepErrors({});
//     setIsSubmitted(false);
//     setLastSubmittedId(null);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   if (!portalUser) {
//     return (
//       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
//         <PortalLoginGate
//           onAuthenticated={(userInfo) => {
//             setPortalUser(userInfo || readPortalUser());
//             onAuthChange?.(true);
//           }}
//         />
//       </main>
//     );
//   }

//   const employeeDisplayName =
//     portalUser.name || (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
//   const tlDisplayName =
//     portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

//   const targetTotal = Math.max(1, Number(portalUser.target ?? 15) || 15);
//   const achievedTotal = Math.max(
//     0,
//     Number(
//       typeof achievedCount === 'number'
//         ? achievedCount
//         : (portalUser.achieved ?? 0) + sessionSubmissions
//     ) || 0
//   );
//   const remainingTotal = Math.max(0, targetTotal - achievedTotal);
//   const targetProgressPercent = Math.min(100, Math.round((achievedTotal / targetTotal) * 100));

//   return (
//     <main className="mx-auto max-w-7xl px-4 pt-20 pb-7 sm:px-6 lg:px-8">
//       {/* Executive Profile, Target & Field Visit Strip */}
//       <div className="mb-5 overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-xs">
//         <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
//           {/* Employee Identity & TL */}
//           <div className="flex flex-wrap items-center gap-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#731A15] text-white shadow-2xs">
//                 <UserCheck className="h-5 w-5 text-[#FAF7F2]" />
//               </div>
//               <div>
//                 <div className="flex flex-wrap items-center gap-2">
//                   <span className="text-sm font-extrabold text-[#1E1E1D]">
//                     {employeeDisplayName}
//                   </span>
//                   {portalUser.id && (
//                     <span className="rounded-md border border-[#E8DFD1] bg-[#FAF7F2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#731A15]">
//                       {portalUser.id}
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-[11px] font-medium text-[#595957]">
//                   {portalUser.email}
//                 </p>
//               </div>
//             </div>

//             <span className="hidden h-8 w-px bg-[#E8DFD1] sm:block" />

//             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs">
//               <Users className="h-3.5 w-3.5 text-[#9B7B34]" />
//               <span className="font-medium text-[#595957]">Reporting TL:</span>
//               <span className="font-bold text-[#2B2B2A]">{tlDisplayName}</span>
//             </div>
//           </div>

//           {/* Right Controls: Visiting Customer + Add Property */}
//           <div className="flex flex-wrap items-center gap-2.5">
//             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs">
//               <MapPin className="h-3.5 w-3.5 shrink-0 text-[#731A15]" />
//               <span className="font-medium text-[#595957]">Visiting:</span>
//               {editingCustomer || !visitingCustomer ? (
//                 <div className="flex items-center gap-1.5">
//                   <input
//                     type="text"
//                     value={visitingCustomer}
//                     onChange={(e) => setVisitingCustomer(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === 'Enter') {
//                         e.preventDefault();
//                         handleSaveVisitingCustomer(visitingCustomer);
//                       }
//                     }}
//                     placeholder="Customer name"
//                     className="w-36 rounded-lg border border-[#D9CFC1] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => handleSaveVisitingCustomer(visitingCustomer)}
//                     className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
//                   >
//                     <Check className="h-3 w-3" />
//                     <span>Save</span>
//                   </button>
//                 </div>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={() => setEditingCustomer(true)}
//                   className="inline-flex items-center gap-1.5 font-bold text-[#731A15] transition hover:underline"
//                 >
//                   <span>{visitingCustomer}</span>
//                   <Edit3 className="h-3 w-3 text-[#9B7B34]" />
//                 </button>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={handleResetForm}
//               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#5A0311]"
//             >
//               <PlusCircle className="h-3.5 w-3.5 text-[#9B7B34]" />
//               <span>Add Property</span>
//             </button>
//           </div>
//         </div>

//         {/* Target Breakdown & Progress Row */}
//         <div className="grid grid-cols-1 gap-3 border-t border-[#E8DFD1] bg-[#FAF7F2]/80 px-5 py-3 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <Target className="h-4 w-4 text-[#731A15]" />
//               <span className="font-semibold text-[#595957]">Target</span>
//             </div>
//             <span className="text-sm font-extrabold text-[#1E1E1D]">{targetTotal}</span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <TrendingUp className="h-4 w-4 text-emerald-700" />
//               <span className="font-semibold text-[#595957]">Achieved</span>
//             </div>
//             <span className="text-sm font-extrabold text-emerald-700">{achievedTotal}</span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <Hourglass className="h-4 w-4 text-[#9B7B34]" />
//               <span className="font-semibold text-[#595957]">Remaining</span>
//             </div>
//             <span className="text-sm font-extrabold text-[#731A15]">{remainingTotal}</span>
//           </div>

//           <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
//             <div className="flex items-center justify-between text-[11px] font-bold">
//               <span className="uppercase tracking-wider text-[#595957]">Target Attainment</span>
//               <span className="text-[#731A15]">{targetProgressPercent}%</span>
//             </div>
//             <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DFD1]">
//               <div
//                 className="h-full rounded-full bg-[#731A15] transition-all duration-300"
//                 style={{ width: `${targetProgressPercent}%` }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {isSubmitted ? (
//         <SubmissionSuccess
//           lastSubmittedId={lastSubmittedId}
//           formData={formData}
//           resolvedConfiguration={resolvedConfiguration}
//           onOpenAdmin={onOpenAdmin}
//           onResetForm={handleResetForm}
//         />
//       ) : (
//         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
//           <div className="lg:col-span-4">
//             <PortalSidebar
//               currentStep={currentStep}
//               onSelectStep={handleSelectStep}
//               onStepChange={handleSelectStep}
//               completionPercent={completionPercent}
//               readiness={completionPercent}
//             />
//           </div>

//           <section className="lg:col-span-8">
//             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
//               {currentStep === 1 && (
//                 <Step1DetailsLocation
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                 />
//               )}

//               {currentStep === 2 && (
//                 <Step2SpecsLayout
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
//                   handleAddFurnishingFromDropdown={handleAddFurnishingFromDropdown}
//                 />
//               )}

//               {currentStep === 3 && (
//                 <Step3PricingLoan
//                   formData={formData}
//                   stepErrors={stepErrors}
//                   updateField={updateField}
//                   pricePerSqFt={pricePerSqFt}
//                   loanSummary={loanSummary}
//                 />
//               )}

//               {currentStep === 4 && (
//                 <Step4AmenitiesInsights
//                   formData={formData}
//                   updateField={updateField}
//                   toggleArrayItem={toggleArrayItem}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {currentStep === 5 && (
//                 <Step5MediaPublish
//                   formData={formData}
//                   updateField={updateField}
//                   handlePhotoUpload={handlePhotoUpload}
//                   handleRemovePhoto={handleRemovePhoto}
//                   handleLoadSamplePhotos={handleLoadSamplePhotos}
//                   resolvedConfiguration={resolvedConfiguration}
//                   pricePerSqFt={pricePerSqFt}
//                   wfhScore={wfhScore}
//                 />
//               )}

//               {/* Wizard Footer Navigation */}
//               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
//                 <button
//                   type="button"
//                   onClick={handlePrev}
//                   disabled={currentStep === 1}
//                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
//                     currentStep === 1
//                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
//                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
//                   }`}
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                   <span>Previous</span>
//                 </button>

//                 {currentStep < 5 ? (
//                   <button
//                     type="button"
//                     onClick={handleNext}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <span>Save & Continue</span>
//                     <ChevronRight className="h-4 w-4" />
//                   </button>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleFinalSubmit}
//                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
//                     <span>Submit Property to Admin Panel</span>
//                   </button>
//                 )}
//               </div>
//             </div>
//           </section>
//         </div>
//       )}

//       <LivePreviewModal
//         isOpen={showPreview}
//         onClose={() => setShowPreview(false)}
//         formData={formData}
//         resolvedConfiguration={resolvedConfiguration}
//         wfhScore={wfhScore}
//         pricePerSqFt={pricePerSqFt}
//         loanSummary={loanSummary}
//       />
//     </main>
//   );
// }