


// // // import React, { useState, useMemo, useEffect } from 'react';
// // // import {
// // //   ChevronLeft,
// // //   ChevronRight,
// // //   CheckCircle2,
// // //   PlusCircle,
// // //   UserCheck,
// // //   Users,
// // //   Target,
// // //   MapPin,
// // //   Edit3,
// // //   Check,
// // //   TrendingUp,
// // //   Hourglass,
// // //   ClipboardList,
// // // } from 'lucide-react';
// // // import { STORAGE_KEY_PORTAL_SESSION } from '../../constants/storageKeys';
// // // import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// // // import ReassignedTasksSheet, {
// // //   maskPhone,
// // //   maskEmail,
// // // } from './ReassignedTasksSheet';
// // // import {
// // //   STORAGE_KEY_EMPLOYEE_TARGETS,
// // //   DEFAULT_EMPLOYEE_TARGET,
// // //   getAssignedTargetForEmployee,
// // // } from '../../services/employeeTargetService';
// // // import * as taskReassignmentModule from '../../utils/taskReassignment';
// // // import {
// // //   calculateWfhScore,
// // //   calculatePricePerSqFt,
// // //   calculateLoanSummary,
// // //   calculateCompletionPercent,
// // // } from '../../utils/calculations';
// // // import { validateStep } from '../../utils/validators';
// // // import PortalLoginGate from './PortalLoginGate';
// // // import PortalSidebar from './PortalSidebar';
// // // import LivePreviewModal from './LivePreviewModal';
// // // import SubmissionSuccess from './SubmissionSuccess';
// // // import Step1DetailsLocation from './steps/Step1DetailsLocation';
// // // import Step2SpecsLayout from './steps/Step2SpecsLayout';
// // // import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
// // // import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// // // import Step5MediaPublish from './steps/Step5MediaPublish';

// // // const AUTH_STORAGE_FALLBACK_KEY = 'zerobriks_portal_auth_v1';
// // // const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

// // // const loadReassignedTasks =
// // //   taskReassignmentModule.loadReassignedTasks || (() => []);

// // // const readPortalUser = () => {
// // //   try {
// // //     const raw =
// // //       sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
// // //       sessionStorage.getItem(AUTH_STORAGE_FALLBACK_KEY);
// // //     return raw ? JSON.parse(raw) : null;
// // //   } catch {
// // //     return null;
// // //   }
// // // };

// // // export default function PropertyListingPortal({
// // //   showPreview,
// // //   setShowPreview,
// // //   onLastSavedChange,
// // //   onSubmitListing,
// // //   onOpenAdmin,
// // //   onAuthChange,
// // //   achievedCount,
// // //   assignedTarget,
// // // }) {
// // //   const [portalUser, setPortalUser] = useState(() => readPortalUser());
// // //   const [liveAssignedTarget, setLiveAssignedTarget] = useState(() =>
// // //     getAssignedTargetForEmployee(readPortalUser(), DEFAULT_EMPLOYEE_TARGET)
// // //   );
// // //   const [reassignedTasks, setReassignedTasks] = useState(() =>
// // //     loadReassignedTasks()
// // //   );
// // //   const [activeTaskId, setActiveTaskId] = useState(null);

// // //   const [currentStep, setCurrentStep] = useState(1);
// // //   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
// // //   const [stepErrors, setStepErrors] = useState({});
// // //   const [isSubmitted, setIsSubmitted] = useState(false);
// // //   const [lastSubmittedId, setLastSubmittedId] = useState(null);
// // //   const [sessionSubmissions, setSessionSubmissions] = useState(0);

// // //   // Visiting customer name state (scoped per logged-in employee)
// // //   const employeeKey = portalUser?.id || portalUser?.email || 'default';
// // //   const [visitingCustomer, setVisitingCustomer] = useState('');
// // //   const [editingCustomer, setEditingCustomer] = useState(false);

// // //   useEffect(() => {
// // //     const syncUserAndTarget = () => {
// // //       const nextUser = readPortalUser();
// // //       setPortalUser(nextUser);
// // //       setLiveAssignedTarget(
// // //         getAssignedTargetForEmployee(nextUser, DEFAULT_EMPLOYEE_TARGET)
// // //       );
// // //     };

// // //     const handleStorage = (e) => {
// // //       if (
// // //         !e.key ||
// // //         e.key === STORAGE_KEY_PORTAL_SESSION ||
// // //         e.key === AUTH_STORAGE_FALLBACK_KEY ||
// // //         e.key === STORAGE_KEY_EMPLOYEE_TARGETS
// // //       ) {
// // //         syncUserAndTarget();
// // //       }
// // //     };

// // //     syncUserAndTarget();
// // //     window.addEventListener('storage', handleStorage);
// // //     window.addEventListener('zerobriks:targets-updated', syncUserAndTarget);
// // //     return () => {
// // //       window.removeEventListener('storage', handleStorage);
// // //       window.removeEventListener('zerobriks:targets-updated', syncUserAndTarget);
// // //     };
// // //   }, [assignedTarget]);

// // //   useEffect(() => {
// // //     const syncTasks = () => setReassignedTasks(loadReassignedTasks());
// // //     window.addEventListener('zerobriks:reassignments-updated', syncTasks);
// // //     window.addEventListener('storage', syncTasks);
// // //     return () => {
// // //       window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
// // //       window.removeEventListener('storage', syncTasks);
// // //     };
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!portalUser) return;
// // //     try {
// // //       const saved = sessionStorage.getItem(
// // //         `${VISIT_STORAGE_PREFIX}${employeeKey}`
// // //       );
// // //       setVisitingCustomer(saved || '');
// // //     } catch {
// // //       // Ignore sessionStorage restrictions
// // //     }
// // //   }, [portalUser, employeeKey]);

// // //   const myReassignedTasks = useMemo(() => {
// // //     if (!portalUser) return [];
// // //     const email = (portalUser.email || '').toLowerCase();
// // //     const id = portalUser.id;
// // //     return reassignedTasks.filter(
// // //       (t) =>
// // //         (id && t.employeeId === id) || (email && t.employeeEmail === email)
// // //     );
// // //   }, [portalUser, reassignedTasks]);

// // //   const handleOpenTask = (task) => {
// // //     setActiveTaskId(task.id);
// // //     setIsSubmitted(false);
// // //     setCurrentStep(1);
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       city: task.city || prev.city,
// // //       locality: task.locality || prev.locality,
// // //       listingType: task.listingType || prev.listingType,
// // //     }));
// // //     window.scrollTo({ top: document.body.scrollHeight * 0.35, behavior: 'smooth' });
// // //   };

// // //   const handleMarkTaskCompleted = (task) => {
// // //     const completedBy =
// // //       portalUser?.name || portalUser?.email || 'Employee Portal';
// // //     if (typeof taskReassignmentModule.markReassignedTaskCompleted === 'function') {
// // //       taskReassignmentModule.markReassignedTaskCompleted({
// // //         taskId: task.id,
// // //         listingId: task.listingId,
// // //         completedBy,
// // //       });
// // //       setReassignedTasks(loadReassignedTasks());
// // //       return;
// // //     }

// // //     const updated = loadReassignedTasks().map((t) =>
// // //       t.id === task.id
// // //         ? {
// // //             ...t,
// // //             status: 'Completed',
// // //             completedAt: new Date().toISOString(),
// // //             completedBy,
// // //           }
// // //         : t
// // //     );
// // //     try {
// // //       localStorage.setItem(
// // //         taskReassignmentModule.REASSIGNED_TASKS_STORAGE_KEY ||
// // //           'zerobriks_reassigned_tasks_v1',
// // //         JSON.stringify(updated)
// // //       );
// // //     } catch {
// // //       // Ignore storage errors
// // //     }
// // //     setReassignedTasks(updated);
// // //   };

// // //   const handleSaveVisitingCustomer = (value) => {
// // //     const clean = String(value || '').trim();
// // //     setVisitingCustomer(clean);
// // //     setEditingCustomer(false);
// // //     try {
// // //       sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
// // //     } catch {
// // //       // Ignore sessionStorage restrictions
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     if (!portalUser) return;
// // //     const timer = setTimeout(() => {
// // //       const now = new Date();
// // //       onLastSavedChange(
// // //         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
// // //       );
// // //     }, 600);
// // //     return () => clearTimeout(timer);
// // //   }, [formData, onLastSavedChange, portalUser]);

// // //   const updateField = (field, value) => {
// // //     setFormData((prev) => ({ ...prev, [field]: value }));
// // //     if (stepErrors[field]) {
// // //       setStepErrors((prev) => {
// // //         const next = { ...prev };
// // //         delete next[field];
// // //         return next;
// // //       });
// // //     }
// // //   };

// // //   const handleBuiltUpAreaChange = (val) => {
// // //     const numeric = Number(val);
// // //     const calculatedSuper =
// // //       val && !Number.isNaN(numeric) && numeric > 0
// // //         ? String(Math.round(numeric * 1.2))
// // //         : '';
// // //     setFormData((prev) => ({
// // //       ...prev,
// // //       builtUpArea: val,
// // //       superBuiltUpArea: calculatedSuper,
// // //     }));
// // //   };

// // //   const toggleArrayItem = (field, item) => {
// // //     setFormData((prev) => {
// // //       const list = Array.isArray(prev[field]) ? prev[field] : [];
// // //       const exists = list.includes(item);
// // //       return {
// // //         ...prev,
// // //         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
// // //       };
// // //     });
// // //   };

// // //   const handleAddFurnishingFromDropdown = (item) => {
// // //     if (!item) return;
// // //     updateField('selectedFurnishingDropdown', item);
// // //     if (!formData.furnishingItems.includes(item)) {
// // //       updateField('furnishingItems', [...formData.furnishingItems, item]);
// // //     }
// // //   };

// // //   const handlePhotoUpload = (categoryKey, file) => {
// // //     if (!file) return;
// // //     const reader = new FileReader();
// // //     reader.onload = (ev) => {
// // //       const newEntry = {
// // //         id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
// // //         url: ev.target.result,
// // //         name: file.name,
// // //       };
// // //       setFormData((prev) => {
// // //         const existing = prev.photos?.[categoryKey];
// // //         const list = Array.isArray(existing)
// // //           ? existing
// // //           : existing
// // //           ? [existing]
// // //           : [];
// // //         return {
// // //           ...prev,
// // //           photos: {
// // //             ...prev.photos,
// // //             [categoryKey]: [...list, newEntry],
// // //           },
// // //         };
// // //       });
// // //     };
// // //     reader.readAsDataURL(file);
// // //   };

// // //   const handleRemovePhoto = (categoryKey, itemId) => {
// // //     setFormData((prev) => {
// // //       const nextPhotos = { ...prev.photos };
// // //       if (!itemId) {
// // //         delete nextPhotos[categoryKey];
// // //         return { ...prev, photos: nextPhotos };
// // //       }
// // //       const existing = nextPhotos[categoryKey];
// // //       if (Array.isArray(existing)) {
// // //         const filtered = existing.filter((p) => p?.id !== itemId);
// // //         if (filtered.length > 0) nextPhotos[categoryKey] = filtered;
// // //         else delete nextPhotos[categoryKey];
// // //       } else {
// // //         delete nextPhotos[categoryKey];
// // //       }
// // //       return { ...prev, photos: nextPhotos };
// // //     });
// // //   };

// // //   const handleLoadSamplePhotos = (customMap) => {
// // //     if (customMap && typeof customMap === 'object') {
// // //       updateField('photos', customMap);
// // //       return;
// // //     }
// // //     const sampleMap = {};
// // //     PHOTO_CATEGORIES.forEach((cat) => {
// // //       sampleMap[cat.key] = [
// // //         {
// // //           id: `sample_${cat.key}`,
// // //           url: cat.sample,
// // //           name: `${cat.key}_sample.jpg`,
// // //           isSample: true,
// // //         },
// // //       ];
// // //     });
// // //     updateField('photos', sampleMap);
// // //   };

// // //   const resolvedConfiguration = useMemo(() => {
// // //     if (formData.configuration === 'Custom') {
// // //       return (formData.customConfig || '').trim() || 'Custom';
// // //     }
// // //     return formData.configuration;
// // //   }, [formData.configuration, formData.customConfig]);

// // //   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
// // //   const pricePerSqFt = useMemo(
// // //     () => calculatePricePerSqFt(formData),
// // //     [formData]
// // //   );
// // //   const loanSummary = useMemo(
// // //     () =>
// // //       calculateLoanSummary(
// // //         formData.loanAmount,
// // //         formData.loanInterestRate,
// // //         formData.loanTenureYears
// // //       ),
// // //     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
// // //   );
// // //   const completionPercent = useMemo(
// // //     () => calculateCompletionPercent(formData),
// // //     [formData]
// // //   );

// // //   const getValidatedStepErrors = (stepNum, data) => {
// // //     const baseErrors = validateStep(stepNum, data) || {};
// // //     if (stepNum === 3) {
// // //       return validateOwnerDetails(data, baseErrors);
// // //     }
// // //     return baseErrors;
// // //   };

// // //   const handleSelectStep = (targetStep) => {
// // //     if (targetStep < currentStep) {
// // //       setStepErrors({});
// // //       setCurrentStep(targetStep);
// // //       window.scrollTo({ top: 0, behavior: 'smooth' });
// // //       return;
// // //     }
// // //     if (targetStep === currentStep) return;

// // //     if (currentStep < 3 && targetStep > 3) {
// // //       const errors3 = getValidatedStepErrors(3, formData);
// // //       if (Object.keys(errors3).length > 0) {
// // //         setStepErrors(errors3);
// // //         setCurrentStep(3);
// // //         window.scrollTo({ top: 0, behavior: 'smooth' });
// // //         return;
// // //       }
// // //     }

// // //     const errors = getValidatedStepErrors(currentStep, formData);
// // //     setStepErrors(errors);
// // //     if (Object.keys(errors).length === 0) {
// // //       setCurrentStep(targetStep);
// // //       window.scrollTo({ top: 0, behavior: 'smooth' });
// // //     }
// // //   };

// // //   const handleNext = () => {
// // //     const errors = getValidatedStepErrors(currentStep, formData);
// // //     setStepErrors(errors);
// // //     if (Object.keys(errors).length === 0) {
// // //       setCurrentStep((prev) => Math.min(5, prev + 1));
// // //       window.scrollTo({ top: 0, behavior: 'smooth' });
// // //     }
// // //   };

// // //   const handlePrev = () => {
// // //     setStepErrors({});
// // //     setCurrentStep((prev) => Math.max(1, prev - 1));
// // //     window.scrollTo({ top: 0, behavior: 'smooth' });
// // //   };

// // //   const handleFinalSubmit = () => {
// // //     const errors1 = getValidatedStepErrors(1, formData);
// // //     const errors2 = getValidatedStepErrors(2, formData);
// // //     const errors3 = getValidatedStepErrors(3, formData);
// // //     if (Object.keys(errors1).length > 0) {
// // //       setStepErrors(errors1);
// // //       setCurrentStep(1);
// // //       return;
// // //     }
// // //     if (Object.keys(errors2).length > 0) {
// // //       setStepErrors(errors2);
// // //       setCurrentStep(2);
// // //       return;
// // //     }
// // //     if (Object.keys(errors3).length > 0) {
// // //       setStepErrors(errors3);
// // //       setCurrentStep(3);
// // //       return;
// // //     }

// // //     const activeUser = portalUser || readPortalUser() || {};

// // //     const payload = {
// // //       ...formData,
// // //       createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
// // //       createdByEmployeeName:
// // //         activeUser.name || activeUser.employeeName || activeUser.email || '',
// // //       createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
// // //       assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
// // //       assignedTlEmail: activeUser.assignedTlEmail || '',
// // //       visitingCustomerName: visitingCustomer || formData.ownerName || '',
// // //     };

// // //     const createdId = onSubmitListing(payload, resolvedConfiguration);
// // //     setLastSubmittedId(createdId);
// // //     setSessionSubmissions((c) => c + 1);
// // //     setIsSubmitted(true);
// // //     window.scrollTo({ top: 0, behavior: 'smooth' });
// // //   };

// // //   const handleResetForm = () => {
// // //     setFormData({ ...INITIAL_DATA });
// // //     setCurrentStep(1);
// // //     setStepErrors({});
// // //     setIsSubmitted(false);
// // //     setLastSubmittedId(null);
// // //     window.scrollTo({ top: 0, behavior: 'smooth' });
// // //   };

// // //   if (!portalUser) {
// // //     return (
// // //       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
// // //         <PortalLoginGate
// // //           onAuthenticated={(userInfo) => {
// // //             const resolvedUser = userInfo || readPortalUser();
// // //             setPortalUser(resolvedUser);
// // //             setLiveAssignedTarget(
// // //               getAssignedTargetForEmployee(
// // //                 resolvedUser,
// // //                 DEFAULT_EMPLOYEE_TARGET
// // //               )
// // //             );
// // //             onAuthChange?.(true);
// // //           }}
// // //         />
// // //       </main>
// // //     );
// // //   }

// // //   const employeeDisplayName =
// // //     portalUser.name ||
// // //     (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
// // //   const tlDisplayName =
// // //     portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

// // //   const effectiveTarget =
// // //     typeof assignedTarget === 'number' ? assignedTarget : liveAssignedTarget;
// // //   const targetTotal = Math.max(
// // //     0,
// // //     Number(
// // //       effectiveTarget ?? portalUser.target ?? DEFAULT_EMPLOYEE_TARGET
// // //     ) || 0
// // //   );
// // //   const achievedTotal = Math.max(
// // //     0,
// // //     Number(
// // //       typeof achievedCount === 'number'
// // //         ? achievedCount
// // //         : (portalUser.achieved ?? 0) + sessionSubmissions
// // //     ) || 0
// // //   );
// // //   const remainingTotal = Math.max(0, targetTotal - achievedTotal);
// // //   const targetProgressPercent =
// // //     targetTotal > 0
// // //       ? Math.min(100, Math.round((achievedTotal / targetTotal) * 100))
// // //       : 0;

// // //   return (
// // //     <main className="mx-auto max-w-7xl px-4 pt-20 pb-7 sm:px-6 lg:px-8">
// // //       {/* Executive Profile, Target & Field Visit Strip */}
// // //       <div className="mb-5 overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-xs">
// // //         <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
// // //           {/* Employee Identity & TL */}
// // //           <div className="flex flex-wrap items-center gap-4">
// // //             <div className="flex items-center gap-3">
// // //               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#731A15] text-white shadow-2xs">
// // //                 <UserCheck className="h-5 w-5 text-[#FAF7F2]" />
// // //               </div>
// // //               <div>
// // //                 <div className="flex flex-wrap items-center gap-2">
// // //                   <span className="text-sm font-extrabold text-[#1E1E1D]">
// // //                     {employeeDisplayName}
// // //                   </span>
// // //                   {portalUser.id && (
// // //                     <span className="rounded-md border border-[#E8DFD1] bg-[#FAF7F2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#731A15]">
// // //                       {portalUser.id}
// // //                     </span>
// // //                   )}
// // //                 </div>
// // //                 <p className="text-[11px] font-medium text-[#595957]">
// // //                   {portalUser.email}
// // //                 </p>
// // //               </div>
// // //             </div>

// // //             <span className="hidden h-8 w-px bg-[#E8DFD1] sm:block" />

// // //             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs">
// // //               <Users className="h-3.5 w-3.5 text-[#9B7B34]" />
// // //               <span className="font-medium text-[#595957]">Reporting TL:</span>
// // //               <span className="font-bold text-[#2B2B2A]">{tlDisplayName}</span>
// // //             </div>
// // //           </div>

// // //           {/* Right Controls: Visiting Customer + Add Property */}
// // //           <div className="flex flex-wrap items-center gap-2.5">
// // //             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs">
// // //               <MapPin className="h-3.5 w-3.5 shrink-0 text-[#731A15]" />
// // //               <span className="font-medium text-[#595957]">Visiting:</span>
// // //               {editingCustomer || !visitingCustomer ? (
// // //                 <div className="flex items-center gap-1.5">
// // //                   <input
// // //                     type="text"
// // //                     value={visitingCustomer}
// // //                     onChange={(e) => setVisitingCustomer(e.target.value)}
// // //                     onKeyDown={(e) => {
// // //                       if (e.key === 'Enter') {
// // //                         e.preventDefault();
// // //                         handleSaveVisitingCustomer(visitingCustomer);
// // //                       }
// // //                     }}
// // //                     placeholder="Customer name"
// // //                     className="w-36 rounded-lg border border-[#D9CFC1] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
// // //                   />
// // //                   <button
// // //                     type="button"
// // //                     onClick={() => handleSaveVisitingCustomer(visitingCustomer)}
// // //                     className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
// // //                   >
// // //                     <Check className="h-3 w-3" />
// // //                     <span>Save</span>
// // //                   </button>
// // //                 </div>
// // //               ) : (
// // //                 <button
// // //                   type="button"
// // //                   onClick={() => setEditingCustomer(true)}
// // //                   className="inline-flex items-center gap-1.5 font-bold text-[#731A15] transition hover:underline"
// // //                 >
// // //                   <span>{visitingCustomer}</span>
// // //                   <Edit3 className="h-3 w-3 text-[#9B7B34]" />
// // //                 </button>
// // //               )}
// // //             </div>

// // //             <button
// // //               type="button"
// // //               onClick={handleResetForm}
// // //               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#5A0311]"
// // //             >
// // //               <PlusCircle className="h-3.5 w-3.5 text-[#9B7B34]" />
// // //               <span>Add Property</span>
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Target Breakdown & Progress Row */}
// // //         <div className="grid grid-cols-1 gap-3 border-t border-[#E8DFD1] bg-[#FAF7F2]/80 px-5 py-3 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
// // //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// // //             <div className="flex items-center gap-2 text-xs">
// // //               <Target className="h-4 w-4 text-[#731A15]" />
// // //               <span className="font-semibold text-[#595957]">Target</span>
// // //             </div>
// // //             <span className="text-sm font-extrabold text-[#1E1E1D]">
// // //               {targetTotal}
// // //             </span>
// // //           </div>

// // //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// // //             <div className="flex items-center gap-2 text-xs">
// // //               <TrendingUp className="h-4 w-4 text-emerald-700" />
// // //               <span className="font-semibold text-[#595957]">Achieved</span>
// // //             </div>
// // //             <span className="text-sm font-extrabold text-emerald-700">
// // //               {achievedTotal}
// // //             </span>
// // //           </div>

// // //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// // //             <div className="flex items-center gap-2 text-xs">
// // //               <Hourglass className="h-4 w-4 text-[#9B7B34]" />
// // //               <span className="font-semibold text-[#595957]">Remaining</span>
// // //             </div>
// // //             <span className="text-sm font-extrabold text-[#731A15]">
// // //               {remainingTotal}
// // //             </span>
// // //           </div>

// // //           <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
// // //             <div className="flex items-center justify-between text-[11px] font-bold">
// // //               <span className="uppercase tracking-wider text-[#595957]">
// // //                 Target Attainment
// // //               </span>
// // //               <span className="text-[#731A15]">{targetProgressPercent}%</span>
// // //             </div>
// // //             <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DFD1]">
// // //               <div
// // //                 className="h-full rounded-full bg-[#731A15] transition-all duration-300"
// // //                 style={{ width: `${targetProgressPercent}%` }}
// // //               />
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Reassigned Tasks & Client Information */}
// // //         {myReassignedTasks.length > 0 && (
// // //           <>
// // //             <div className="border-t border-[#E8DFD1] bg-[#FFFDF9] px-5 py-4">
// // //               <div className="mb-2.5 flex items-center justify-between">
// // //                 <div className="flex items-center gap-1.5">
// // //                   <ClipboardList className="h-4 w-4 text-[#731A15]" />
// // //                   <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
// // //                     Reassigned Tasks ({myReassignedTasks.length})
// // //                   </h3>
// // //                 </div>
// // //                 <span className="text-[11px] text-[#595957]">
// // //                   Synced from Admin Panel • Masked
// // //                 </span>
// // //               </div>

// // //               <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
// // //                 {myReassignedTasks.map((task) => (
// // //                   <div
// // //                     key={task.id}
// // //                     className="rounded-xl border border-[#9B7B34]/40 bg-[#FAF7F2] p-3.5 text-xs"
// // //                   >
// // //                     <div className="flex items-center justify-between gap-2">
// // //                       <span className="font-mono text-[11px] font-extrabold text-[#731A15]">
// // //                         {task.listingCode}
// // //                       </span>
// // //                       <span
// // //                         className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
// // //                           task.status === 'Completed'
// // //                             ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
// // //                             : 'border-[#E8DFD1] bg-white text-[#9B7B34]'
// // //                         }`}
// // //                       >
// // //                         {task.status}
// // //                       </span>
// // //                     </div>
// // //                     <p className="mt-1 font-bold text-[#1E1E1D]">
// // //                       {task.listingTitle}
// // //                     </p>
// // //                     <p className="text-[11px] text-[#595957]">
// // //                       {task.listingType} •{' '}
// // //                       {[task.locality, task.city].filter(Boolean).join(', ')}
// // //                     </p>
// // //                     <div className="mt-2.5 space-y-0.5 border-t border-[#E8DFD1] pt-2 text-[11px] text-[#2B2B2A]">
// // //                       <p>
// // //                         <span className="font-semibold">Client:</span>{' '}
// // //                         {task.clientInfo?.ownerName || '—'}
// // //                       </p>
// // //                       <p>
// // //                         <span className="font-semibold">Phone:</span>{' '}
// // //                         {maskPhone(task.clientInfo?.ownerPhone)}
// // //                       </p>
// // //                       <p>
// // //                         <span className="font-semibold">Email:</span>{' '}
// // //                         {maskEmail(task.clientInfo?.ownerEmail)}
// // //                       </p>
// // //                       <p>
// // //                         <span className="font-semibold">Visiting Customer:</span>{' '}
// // //                         {task.clientInfo?.visitingCustomer || '—'}
// // //                       </p>
// // //                       {task.note && (
// // //                         <p className="text-[#731A15]">
// // //                           <span className="font-semibold">Note:</span>{' '}
// // //                           {task.note}
// // //                         </p>
// // //                       )}
// // //                       {task.status === 'Completed' && task.completedAt && (
// // //                         <p className="font-semibold text-emerald-700">
// // //                           Completed on{' '}
// // //                           {new Date(task.completedAt).toLocaleString()}
// // //                         </p>
// // //                       )}
// // //                     </div>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             <ReassignedTasksSheet
// // //               tasks={myReassignedTasks}
// // //               activeTaskId={activeTaskId}
// // //               onOpenTask={handleOpenTask}
// // //               onMarkCompleted={handleMarkTaskCompleted}
// // //             />
// // //           </>
// // //         )}
// // //       </div>

// // //       {isSubmitted ? (
// // //         <SubmissionSuccess
// // //           lastSubmittedId={lastSubmittedId}
// // //           formData={formData}
// // //           resolvedConfiguration={resolvedConfiguration}
// // //           onOpenAdmin={onOpenAdmin}
// // //           onResetForm={handleResetForm}
// // //         />
// // //       ) : (
// // //         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
// // //           <div className="lg:col-span-4">
// // //             <PortalSidebar
// // //               currentStep={currentStep}
// // //               onSelectStep={handleSelectStep}
// // //               onStepChange={handleSelectStep}
// // //               completionPercent={completionPercent}
// // //               readiness={completionPercent}
// // //             />
// // //           </div>

// // //           <section className="lg:col-span-8">
// // //             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
// // //               {currentStep === 1 && (
// // //                 <Step1DetailsLocation
// // //                   formData={formData}
// // //                   stepErrors={stepErrors}
// // //                   updateField={updateField}
// // //                 />
// // //               )}

// // //               {currentStep === 2 && (
// // //                 <Step2SpecsLayout
// // //                   formData={formData}
// // //                   stepErrors={stepErrors}
// // //                   updateField={updateField}
// // //                   toggleArrayItem={toggleArrayItem}
// // //                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
// // //                   handleAddFurnishingFromDropdown={
// // //                     handleAddFurnishingFromDropdown
// // //                   }
// // //                 />
// // //               )}

// // //               {currentStep === 3 && (
// // //                 <Step3PricingLoan
// // //                   formData={formData}
// // //                   stepErrors={stepErrors}
// // //                   updateField={updateField}
// // //                   pricePerSqFt={pricePerSqFt}
// // //                   loanSummary={loanSummary}
// // //                 />
// // //               )}

// // //               {currentStep === 4 && (
// // //                 <Step4AmenitiesInsights
// // //                   formData={formData}
// // //                   updateField={updateField}
// // //                   toggleArrayItem={toggleArrayItem}
// // //                   wfhScore={wfhScore}
// // //                 />
// // //               )}

// // //               {currentStep === 5 && (
// // //                 <Step5MediaPublish
// // //                   formData={formData}
// // //                   updateField={updateField}
// // //                   handlePhotoUpload={handlePhotoUpload}
// // //                   handleRemovePhoto={handleRemovePhoto}
// // //                   handleLoadSamplePhotos={handleLoadSamplePhotos}
// // //                   resolvedConfiguration={resolvedConfiguration}
// // //                   pricePerSqFt={pricePerSqFt}
// // //                   wfhScore={wfhScore}
// // //                 />
// // //               )}

// // //               {/* Wizard Footer Navigation */}
// // //               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
// // //                 <button
// // //                   type="button"
// // //                   onClick={handlePrev}
// // //                   disabled={currentStep === 1}
// // //                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
// // //                     currentStep === 1
// // //                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
// // //                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
// // //                   }`}
// // //                 >
// // //                   <ChevronLeft className="h-4 w-4" />
// // //                   <span>Previous</span>
// // //                 </button>

// // //                 {currentStep < 5 ? (
// // //                   <button
// // //                     type="button"
// // //                     onClick={handleNext}
// // //                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// // //                   >
// // //                     <span>Save &amp; Continue</span>
// // //                     <ChevronRight className="h-4 w-4" />
// // //                   </button>
// // //                 ) : (
// // //                   <button
// // //                     type="button"
// // //                     onClick={handleFinalSubmit}
// // //                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// // //                   >
// // //                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
// // //                     <span>Submit Property to Admin Panel</span>
// // //                   </button>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </section>
// // //         </div>
// // //       )}

// // //       <LivePreviewModal
// // //         isOpen={showPreview}
// // //         onClose={() => setShowPreview(false)}
// // //         formData={formData}
// // //         resolvedConfiguration={resolvedConfiguration}
// // //         wfhScore={wfhScore}
// // //         pricePerSqFt={pricePerSqFt}
// // //         loanSummary={loanSummary}
// // //       />
// // //     </main>
// // //   );
// // // }


// // import React, { useState, useMemo, useEffect } from 'react';
// // import {
// //   ChevronLeft,
// //   ChevronRight,
// //   CheckCircle2,
// //   PlusCircle,
// //   UserCheck,
// //   Users,
// //   Target,
// //   MapPin,
// //   Edit3,
// //   Check,
// //   TrendingUp,
// //   Hourglass,
// // } from 'lucide-react';
// // import { STORAGE_KEY_PORTAL_SESSION } from '../../constants/storageKeys';
// // import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
// // import ReassignedTasksSheet, {
// //   maskPhone,
// //   maskEmail,
// // } from './ReassignedTasksSheet';
// // import {
// //   STORAGE_KEY_EMPLOYEE_TARGETS,
// //   DEFAULT_EMPLOYEE_TARGET,
// //   getAssignedTargetForEmployee,
// // } from '../../services/employeeTargetService';
// // import * as taskReassignmentModule from '../../utils/taskReassignment';
// // import {
// //   calculateWfhScore,
// //   calculatePricePerSqFt,
// //   calculateLoanSummary,
// //   calculateCompletionPercent,
// // } from '../../utils/calculations';
// // import { validateStep } from '../../utils/validators';
// // import PortalLoginGate from './PortalLoginGate';
// // import PortalSidebar from './PortalSidebar';
// // import LivePreviewModal from './LivePreviewModal';
// // import SubmissionSuccess from './SubmissionSuccess';
// // import Step1DetailsLocation from './steps/Step1DetailsLocation';
// // import Step2SpecsLayout from './steps/Step2SpecsLayout';
// // import Step3PricingLoan, { validateOwnerDetails } from './steps/Step3PricingLoan';
// // import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
// // import Step5MediaPublish from './steps/Step5MediaPublish';

// // const AUTH_STORAGE_FALLBACK_KEY = 'zerobriks_portal_auth_v1';
// // const VISIT_STORAGE_PREFIX = 'zerobriks_visit_customer_';

// // const loadReassignedTasks =
// //   taskReassignmentModule.loadReassignedTasks || (() => []);

// // const readPortalUser = () => {
// //   try {
// //     const raw =
// //       sessionStorage.getItem(STORAGE_KEY_PORTAL_SESSION) ||
// //       sessionStorage.getItem(AUTH_STORAGE_FALLBACK_KEY);
// //     return raw ? JSON.parse(raw) : null;
// //   } catch {
// //     return null;
// //   }
// // };

// // export default function PropertyListingPortal({
// //   showPreview,
// //   setShowPreview,
// //   onLastSavedChange,
// //   onSubmitListing,
// //   onOpenAdmin,
// //   onAuthChange,
// //   achievedCount,
// //   assignedTarget,
// // }) {
// //   const [portalUser, setPortalUser] = useState(() => readPortalUser());
// //   const [liveAssignedTarget, setLiveAssignedTarget] = useState(() =>
// //     getAssignedTargetForEmployee(readPortalUser(), DEFAULT_EMPLOYEE_TARGET)
// //   );
// //   const [reassignedTasks, setReassignedTasks] = useState(() =>
// //     loadReassignedTasks()
// //   );
// //   const [activeTaskId, setActiveTaskId] = useState(null);

// //   const [currentStep, setCurrentStep] = useState(1);
// //   const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
// //   const [stepErrors, setStepErrors] = useState({});
// //   const [isSubmitted, setIsSubmitted] = useState(false);
// //   const [lastSubmittedId, setLastSubmittedId] = useState(null);
// //   const [sessionSubmissions, setSessionSubmissions] = useState(0);

// //   // Visiting customer name state (scoped per logged-in employee)
// //   const employeeKey = portalUser?.id || portalUser?.email || 'default';
// //   const [visitingCustomer, setVisitingCustomer] = useState('');
// //   const [editingCustomer, setEditingCustomer] = useState(false);

// //   useEffect(() => {
// //     const syncUserAndTarget = () => {
// //       const nextUser = readPortalUser();
// //       setPortalUser(nextUser);
// //       setLiveAssignedTarget(
// //         getAssignedTargetForEmployee(nextUser, DEFAULT_EMPLOYEE_TARGET)
// //       );
// //     };

// //     const handleStorage = (e) => {
// //       if (
// //         !e.key ||
// //         e.key === STORAGE_KEY_PORTAL_SESSION ||
// //         e.key === AUTH_STORAGE_FALLBACK_KEY ||
// //         e.key === STORAGE_KEY_EMPLOYEE_TARGETS
// //       ) {
// //         syncUserAndTarget();
// //       }
// //     };

// //     syncUserAndTarget();
// //     window.addEventListener('storage', handleStorage);
// //     window.addEventListener('zerobriks:targets-updated', syncUserAndTarget);
// //     return () => {
// //       window.removeEventListener('storage', handleStorage);
// //       window.removeEventListener('zerobriks:targets-updated', syncUserAndTarget);
// //     };
// //   }, [assignedTarget]);

// //   useEffect(() => {
// //     const syncTasks = () => setReassignedTasks(loadReassignedTasks());
// //     window.addEventListener('zerobriks:reassignments-updated', syncTasks);
// //     window.addEventListener('storage', syncTasks);
// //     return () => {
// //       window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
// //       window.removeEventListener('storage', syncTasks);
// //     };
// //   }, []);

// //   useEffect(() => {
// //     if (!portalUser) return;
// //     try {
// //       const saved = sessionStorage.getItem(
// //         `${VISIT_STORAGE_PREFIX}${employeeKey}`
// //       );
// //       setVisitingCustomer(saved || '');
// //     } catch {
// //       // Ignore sessionStorage restrictions
// //     }
// //   }, [portalUser, employeeKey]);

// //   const myReassignedTasks = useMemo(() => {
// //     if (!portalUser) return [];
// //     const email = (portalUser.email || '').toLowerCase();
// //     const id = portalUser.id;
// //     return reassignedTasks.filter(
// //       (t) =>
// //         (id && t.employeeId === id) || (email && t.employeeEmail === email)
// //     );
// //   }, [portalUser, reassignedTasks]);

// //   const activeTask = useMemo(
// //     () => myReassignedTasks.find((t) => t.id === activeTaskId) || null,
// //     [myReassignedTasks, activeTaskId]
// //   );

// //   const handleOpenTask = (task) => {
// //     setActiveTaskId(task.id);
// //     setIsSubmitted(false);
// //     setCurrentStep(1);
// //     const client = task.clientInfo || {};
// //     setFormData((prev) => ({
// //       ...prev,
// //       city: task.city || prev.city,
// //       locality: task.locality || prev.locality,
// //       listingType: task.listingType || prev.listingType,
// //       ownerName: client.ownerName || prev.ownerName,
// //       ownerPhone: client.ownerPhone || prev.ownerPhone,
// //       ownerEmail: client.ownerEmail || prev.ownerEmail,
// //     }));
// //     if (client.visitingCustomer) {
// //       setVisitingCustomer(client.visitingCustomer);
// //     }
// //     window.scrollTo({
// //       top: document.body.scrollHeight * 0.35,
// //       behavior: 'smooth',
// //     });
// //   };

// //   const handleMarkTaskCompleted = (task) => {
// //     const completedBy =
// //       portalUser?.name || portalUser?.email || 'Employee Portal';
// //     if (typeof taskReassignmentModule.markReassignedTaskCompleted === 'function') {
// //       taskReassignmentModule.markReassignedTaskCompleted({
// //         taskId: task.id,
// //         listingId: task.listingId,
// //         completedBy,
// //       });
// //       setReassignedTasks(loadReassignedTasks());
// //       return;
// //     }

// //     const updated = loadReassignedTasks().map((t) =>
// //       t.id === task.id
// //         ? {
// //             ...t,
// //             status: 'Completed',
// //             completedAt: new Date().toISOString(),
// //             completedBy,
// //           }
// //         : t
// //     );
// //     try {
// //       localStorage.setItem(
// //         taskReassignmentModule.REASSIGNED_TASKS_STORAGE_KEY ||
// //           'zerobriks_reassigned_tasks_v1',
// //         JSON.stringify(updated)
// //       );
// //       window.dispatchEvent(
// //         new CustomEvent(
// //           taskReassignmentModule.REASSIGNMENTS_UPDATED_EVENT ||
// //             'zerobriks:reassignments-updated',
// //           { detail: { tasks: updated } }
// //         )
// //       );
// //     } catch {
// //       // Ignore storage errors
// //     }
// //     setReassignedTasks(updated);
// //   };

// //   const handleSaveVisitingCustomer = (value) => {
// //     const clean = String(value || '').trim();
// //     setVisitingCustomer(clean);
// //     setEditingCustomer(false);
// //     try {
// //       sessionStorage.setItem(`${VISIT_STORAGE_PREFIX}${employeeKey}`, clean);
// //     } catch {
// //       // Ignore sessionStorage restrictions
// //     }
// //   };

// //   useEffect(() => {
// //     if (!portalUser) return;
// //     const timer = setTimeout(() => {
// //       const now = new Date();
// //       onLastSavedChange(
// //         now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
// //       );
// //     }, 600);
// //     return () => clearTimeout(timer);
// //   }, [formData, onLastSavedChange, portalUser]);

// //   const updateField = (field, value) => {
// //     setFormData((prev) => ({ ...prev, [field]: value }));
// //     if (stepErrors[field]) {
// //       setStepErrors((prev) => {
// //         const next = { ...prev };
// //         delete next[field];
// //         return next;
// //       });
// //     }
// //   };

// //   const handleBuiltUpAreaChange = (val) => {
// //     const numeric = Number(val);
// //     const calculatedSuper =
// //       val && !Number.isNaN(numeric) && numeric > 0
// //         ? String(Math.round(numeric * 1.2))
// //         : '';
// //     setFormData((prev) => ({
// //       ...prev,
// //       builtUpArea: val,
// //       superBuiltUpArea: calculatedSuper,
// //     }));
// //   };

// //   const toggleArrayItem = (field, item) => {
// //     setFormData((prev) => {
// //       const list = Array.isArray(prev[field]) ? prev[field] : [];
// //       const exists = list.includes(item);
// //       return {
// //         ...prev,
// //         [field]: exists ? list.filter((i) => i !== item) : [...list, item],
// //       };
// //     });
// //   };

// //   const handleAddFurnishingFromDropdown = (item) => {
// //     if (!item) return;
// //     updateField('selectedFurnishingDropdown', item);
// //     if (!formData.furnishingItems.includes(item)) {
// //       updateField('furnishingItems', [...formData.furnishingItems, item]);
// //     }
// //   };

// //   const handlePhotoUpload = (categoryKey, file) => {
// //     if (!file) return;
// //     const reader = new FileReader();
// //     reader.onload = (ev) => {
// //       const newEntry = {
// //         id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
// //         url: ev.target.result,
// //         name: file.name,
// //       };
// //       setFormData((prev) => {
// //         const existing = prev.photos?.[categoryKey];
// //         const list = Array.isArray(existing)
// //           ? existing
// //           : existing
// //           ? [existing]
// //           : [];
// //         return {
// //           ...prev,
// //           photos: {
// //             ...prev.photos,
// //             [categoryKey]: [...list, newEntry],
// //           },
// //         };
// //       });
// //     };
// //     reader.readAsDataURL(file);
// //   };

// //   const handleRemovePhoto = (categoryKey, itemId) => {
// //     setFormData((prev) => {
// //       const nextPhotos = { ...prev.photos };
// //       if (!itemId) {
// //         delete nextPhotos[categoryKey];
// //         return { ...prev, photos: nextPhotos };
// //       }
// //       const existing = nextPhotos[categoryKey];
// //       if (Array.isArray(existing)) {
// //         const filtered = existing.filter((p) => p?.id !== itemId);
// //         if (filtered.length > 0) nextPhotos[categoryKey] = filtered;
// //         else delete nextPhotos[categoryKey];
// //       } else {
// //         delete nextPhotos[categoryKey];
// //       }
// //       return { ...prev, photos: nextPhotos };
// //     });
// //   };

// //   const handleLoadSamplePhotos = (customMap) => {
// //     if (customMap && typeof customMap === 'object') {
// //       updateField('photos', customMap);
// //       return;
// //     }
// //     const sampleMap = {};
// //     PHOTO_CATEGORIES.forEach((cat) => {
// //       sampleMap[cat.key] = [
// //         {
// //           id: `sample_${cat.key}`,
// //           url: cat.sample,
// //           name: `${cat.key}_sample.jpg`,
// //           isSample: true,
// //         },
// //       ];
// //     });
// //     updateField('photos', sampleMap);
// //   };

// //   const resolvedConfiguration = useMemo(() => {
// //     if (formData.configuration === 'Custom') {
// //       return (formData.customConfig || '').trim() || 'Custom';
// //     }
// //     return formData.configuration;
// //   }, [formData.configuration, formData.customConfig]);

// //   const wfhScore = useMemo(() => calculateWfhScore(formData), [formData]);
// //   const pricePerSqFt = useMemo(
// //     () => calculatePricePerSqFt(formData),
// //     [formData]
// //   );
// //   const loanSummary = useMemo(
// //     () =>
// //       calculateLoanSummary(
// //         formData.loanAmount,
// //         formData.loanInterestRate,
// //         formData.loanTenureYears
// //       ),
// //     [formData.loanAmount, formData.loanInterestRate, formData.loanTenureYears]
// //   );
// //   const completionPercent = useMemo(
// //     () => calculateCompletionPercent(formData),
// //     [formData]
// //   );

// //   const getValidatedStepErrors = (stepNum, data) => {
// //     const baseErrors = validateStep(stepNum, data) || {};
// //     if (stepNum === 3) {
// //       return validateOwnerDetails(data, baseErrors);
// //     }
// //     return baseErrors;
// //   };

// //   const handleSelectStep = (targetStep) => {
// //     if (targetStep < currentStep) {
// //       setStepErrors({});
// //       setCurrentStep(targetStep);
// //       window.scrollTo({ top: 0, behavior: 'smooth' });
// //       return;
// //     }
// //     if (targetStep === currentStep) return;

// //     if (currentStep < 3 && targetStep > 3) {
// //       const errors3 = getValidatedStepErrors(3, formData);
// //       if (Object.keys(errors3).length > 0) {
// //         setStepErrors(errors3);
// //         setCurrentStep(3);
// //         window.scrollTo({ top: 0, behavior: 'smooth' });
// //         return;
// //       }
// //     }

// //     const errors = getValidatedStepErrors(currentStep, formData);
// //     setStepErrors(errors);
// //     if (Object.keys(errors).length === 0) {
// //       setCurrentStep(targetStep);
// //       window.scrollTo({ top: 0, behavior: 'smooth' });
// //     }
// //   };

// //   const handleNext = () => {
// //     const errors = getValidatedStepErrors(currentStep, formData);
// //     setStepErrors(errors);
// //     if (Object.keys(errors).length === 0) {
// //       setCurrentStep((prev) => Math.min(5, prev + 1));
// //       window.scrollTo({ top: 0, behavior: 'smooth' });
// //     }
// //   };

// //   const handlePrev = () => {
// //     setStepErrors({});
// //     setCurrentStep((prev) => Math.max(1, prev - 1));
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   const handleFinalSubmit = () => {
// //     const errors1 = getValidatedStepErrors(1, formData);
// //     const errors2 = getValidatedStepErrors(2, formData);
// //     const errors3 = getValidatedStepErrors(3, formData);
// //     if (Object.keys(errors1).length > 0) {
// //       setStepErrors(errors1);
// //       setCurrentStep(1);
// //       return;
// //     }
// //     if (Object.keys(errors2).length > 0) {
// //       setStepErrors(errors2);
// //       setCurrentStep(2);
// //       return;
// //     }
// //     if (Object.keys(errors3).length > 0) {
// //       setStepErrors(errors3);
// //       setCurrentStep(3);
// //       return;
// //     }

// //     const activeUser = portalUser || readPortalUser() || {};

// //     const payload = {
// //       ...formData,
// //       reassignedTaskId: activeTask?.id || null,
// //       reassignedListingCode: activeTask?.listingCode || null,
// //       maskedOwnerPhone: maskPhone(
// //         formData.ownerPhone || activeTask?.clientInfo?.ownerPhone
// //       ),
// //       maskedOwnerEmail: maskEmail(
// //         formData.ownerEmail || activeTask?.clientInfo?.ownerEmail
// //       ),
// //       createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
// //       createdByEmployeeName:
// //         activeUser.name || activeUser.employeeName || activeUser.email || '',
// //       createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
// //       assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
// //       assignedTlEmail: activeUser.assignedTlEmail || '',
// //       visitingCustomerName: visitingCustomer || formData.ownerName || '',
// //     };

// //     const createdId = onSubmitListing?.(payload, resolvedConfiguration);

// //     // Sync submission into Admin Panel storage if the parent handler doesn't persist it
// //     try {
// //       const adminQueueKey = 'zerobriks_admin_collected_listings_v1';
// //       const existingQueue = JSON.parse(
// //         localStorage.getItem(adminQueueKey) || '[]'
// //       );
// //       const nextQueue = [
// //         {
// //           id: createdId || `ZB-${Date.now()}`,
// //           submittedAt: new Date().toISOString(),
// //           status: 'Pending',
// //           ...payload,
// //         },
// //         ...(Array.isArray(existingQueue) ? existingQueue : []),
// //       ];
// //       localStorage.setItem(adminQueueKey, JSON.stringify(nextQueue));
// //       window.dispatchEvent(
// //         new CustomEvent('zerobriks:admin-listings-updated', {
// //           detail: { listings: nextQueue },
// //         })
// //       );
// //     } catch {
// //       // Ignore storage quota/restriction errors
// //     }

// //     if (activeTask) {
// //       handleMarkTaskCompleted(activeTask);
// //     }

// //     setLastSubmittedId(createdId);
// //     setSessionSubmissions((c) => c + 1);
// //     setIsSubmitted(true);
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   const handleResetForm = () => {
// //     setFormData({ ...INITIAL_DATA });
// //     setActiveTaskId(null);
// //     setCurrentStep(1);
// //     setStepErrors({});
// //     setIsSubmitted(false);
// //     setLastSubmittedId(null);
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   if (!portalUser) {
// //     return (
// //       <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
// //         <PortalLoginGate
// //           onAuthenticated={(userInfo) => {
// //             const resolvedUser = userInfo || readPortalUser();
// //             setPortalUser(resolvedUser);
// //             setLiveAssignedTarget(
// //               getAssignedTargetForEmployee(
// //                 resolvedUser,
// //                 DEFAULT_EMPLOYEE_TARGET
// //               )
// //             );
// //             onAuthChange?.(true);
// //           }}
// //         />
// //       </main>
// //     );
// //   }

// //   const employeeDisplayName =
// //     portalUser.name ||
// //     (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
// //   const tlDisplayName =
// //     portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

// //   const effectiveTarget =
// //     typeof assignedTarget === 'number' ? assignedTarget : liveAssignedTarget;
// //   const targetTotal = Math.max(
// //     0,
// //     Number(
// //       effectiveTarget ?? portalUser.target ?? DEFAULT_EMPLOYEE_TARGET
// //     ) || 0
// //   );
// //   const achievedTotal = Math.max(
// //     0,
// //     Number(
// //       typeof achievedCount === 'number'
// //         ? achievedCount
// //         : (portalUser.achieved ?? 0) + sessionSubmissions
// //     ) || 0
// //   );
// //   const remainingTotal = Math.max(0, targetTotal - achievedTotal);
// //   const targetProgressPercent =
// //     targetTotal > 0
// //       ? Math.min(100, Math.round((achievedTotal / targetTotal) * 100))
// //       : 0;

// //   return (
// //     <main className="mx-auto max-w-7xl px-4 pt-20 pb-7 sm:px-6 lg:px-8">
// //       {/* Executive Profile, Target & Field Visit Strip */}
// //       <div className="mb-5 overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-xs">
// //         <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
// //           {/* Employee Identity & TL */}
// //           <div className="flex flex-wrap items-center gap-4">
// //             <div className="flex items-center gap-3">
// //               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#731A15] text-white shadow-2xs">
// //                 <UserCheck className="h-5 w-5 text-[#FAF7F2]" />
// //               </div>
// //               <div>
// //                 <div className="flex flex-wrap items-center gap-2">
// //                   <span className="text-sm font-extrabold text-[#1E1E1D]">
// //                     {employeeDisplayName}
// //                   </span>
// //                   {portalUser.id && (
// //                     <span className="rounded-md border border-[#E8DFD1] bg-[#FAF7F2] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#731A15]">
// //                       {portalUser.id}
// //                     </span>
// //                   )}
// //                 </div>
// //                 <p className="text-[11px] font-medium text-[#595957]">
// //                   {portalUser.email}
// //                 </p>
// //               </div>
// //             </div>

// //             <span className="hidden h-8 w-px bg-[#E8DFD1] sm:block" />

// //             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs">
// //               <Users className="h-3.5 w-3.5 text-[#9B7B34]" />
// //               <span className="font-medium text-[#595957]">Reporting TL:</span>
// //               <span className="font-bold text-[#2B2B2A]">{tlDisplayName}</span>
// //             </div>
// //           </div>

// //           {/* Right Controls: Visiting Customer + Add Property */}
// //           <div className="flex flex-wrap items-center gap-2.5">
// //             <div className="flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs">
// //               <MapPin className="h-3.5 w-3.5 shrink-0 text-[#731A15]" />
// //               <span className="font-medium text-[#595957]">Visiting:</span>
// //               {editingCustomer || !visitingCustomer ? (
// //                 <div className="flex items-center gap-1.5">
// //                   <input
// //                     type="text"
// //                     value={visitingCustomer}
// //                     onChange={(e) => setVisitingCustomer(e.target.value)}
// //                     onKeyDown={(e) => {
// //                       if (e.key === 'Enter') {
// //                         e.preventDefault();
// //                         handleSaveVisitingCustomer(visitingCustomer);
// //                       }
// //                     }}
// //                     placeholder="Customer name"
// //                     className="w-36 rounded-lg border border-[#D9CFC1] bg-[#FAF7F2] px-2 py-1 text-xs font-medium text-[#2B2B2A] outline-none focus:border-[#731A15]"
// //                   />
// //                   <button
// //                     type="button"
// //                     onClick={() => handleSaveVisitingCustomer(visitingCustomer)}
// //                     className="inline-flex items-center gap-1 rounded-lg bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
// //                   >
// //                     <Check className="h-3 w-3" />
// //                     <span>Save</span>
// //                   </button>
// //                 </div>
// //               ) : (
// //                 <button
// //                   type="button"
// //                   onClick={() => setEditingCustomer(true)}
// //                   className="inline-flex items-center gap-1.5 font-bold text-[#731A15] transition hover:underline"
// //                 >
// //                   <span>{visitingCustomer}</span>
// //                   <Edit3 className="h-3 w-3 text-[#9B7B34]" />
// //                 </button>
// //               )}
// //             </div>

// //             <button
// //               type="button"
// //               onClick={handleResetForm}
// //               className="inline-flex items-center gap-1.5 rounded-xl bg-[#731A15] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#5A0311]"
// //             >
// //               <PlusCircle className="h-3.5 w-3.5 text-[#9B7B34]" />
// //               <span>Add Property</span>
// //             </button>
// //           </div>
// //         </div>

// //         {/* Target Breakdown & Progress Row */}
// //         <div className="grid grid-cols-1 gap-3 border-t border-[#E8DFD1] bg-[#FAF7F2]/80 px-5 py-3 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
// //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// //             <div className="flex items-center gap-2 text-xs">
// //               <Target className="h-4 w-4 text-[#731A15]" />
// //               <span className="font-semibold text-[#595957]">Target</span>
// //             </div>
// //             <span className="text-sm font-extrabold text-[#1E1E1D]">
// //               {targetTotal}
// //             </span>
// //           </div>

// //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// //             <div className="flex items-center gap-2 text-xs">
// //               <TrendingUp className="h-4 w-4 text-emerald-700" />
// //               <span className="font-semibold text-[#595957]">Achieved</span>
// //             </div>
// //             <span className="text-sm font-extrabold text-emerald-700">
// //               {achievedTotal}
// //             </span>
// //           </div>

// //           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
// //             <div className="flex items-center gap-2 text-xs">
// //               <Hourglass className="h-4 w-4 text-[#9B7B34]" />
// //               <span className="font-semibold text-[#595957]">Remaining</span>
// //             </div>
// //             <span className="text-sm font-extrabold text-[#731A15]">
// //               {remainingTotal}
// //             </span>
// //           </div>

// //           <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
// //             <div className="flex items-center justify-between text-[11px] font-bold">
// //               <span className="uppercase tracking-wider text-[#595957]">
// //                 Target Attainment
// //               </span>
// //               <span className="text-[#731A15]">{targetProgressPercent}%</span>
// //             </div>
// //             <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8DFD1]">
// //               <div
// //                 className="h-full rounded-full bg-[#731A15] transition-all duration-300"
// //                 style={{ width: `${targetProgressPercent}%` }}
// //               />
// //             </div>
// //           </div>
// //         </div>

// //         {/* Reassigned Tasks Sheet Only (duplicate card grid removed) */}
// //         {myReassignedTasks.length > 0 && (
// //           <ReassignedTasksSheet
// //             tasks={myReassignedTasks}
// //             activeTaskId={activeTaskId}
// //             onOpenTask={handleOpenTask}
// //             onMarkCompleted={handleMarkTaskCompleted}
// //           />
// //         )}
// //       </div>

// //       {isSubmitted ? (
// //         <SubmissionSuccess
// //           lastSubmittedId={lastSubmittedId}
// //           formData={formData}
// //           resolvedConfiguration={resolvedConfiguration}
// //           onOpenAdmin={onOpenAdmin}
// //           onResetForm={handleResetForm}
// //         />
// //       ) : (
// //         <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
// //           <div className="lg:col-span-4">
// //             <PortalSidebar
// //               currentStep={currentStep}
// //               onSelectStep={handleSelectStep}
// //               onStepChange={handleSelectStep}
// //               completionPercent={completionPercent}
// //               readiness={completionPercent}
// //             />
// //           </div>

// //           <section className="lg:col-span-8">
// //             <div className="rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-5 shadow-sm sm:p-7">
// //               {currentStep === 1 && (
// //                 <Step1DetailsLocation
// //                   formData={formData}
// //                   stepErrors={stepErrors}
// //                   updateField={updateField}
// //                 />
// //               )}

// //               {currentStep === 2 && (
// //                 <Step2SpecsLayout
// //                   formData={formData}
// //                   stepErrors={stepErrors}
// //                   updateField={updateField}
// //                   toggleArrayItem={toggleArrayItem}
// //                   handleBuiltUpAreaChange={handleBuiltUpAreaChange}
// //                   handleAddFurnishingFromDropdown={
// //                     handleAddFurnishingFromDropdown
// //                   }
// //                 />
// //               )}

// //               {currentStep === 3 && (
// //                 <Step3PricingLoan
// //                   formData={formData}
// //                   stepErrors={stepErrors}
// //                   updateField={updateField}
// //                   pricePerSqFt={pricePerSqFt}
// //                   loanSummary={loanSummary}
// //                 />
// //               )}

// //               {currentStep === 4 && (
// //                 <Step4AmenitiesInsights
// //                   formData={formData}
// //                   updateField={updateField}
// //                   toggleArrayItem={toggleArrayItem}
// //                   wfhScore={wfhScore}
// //                 />
// //               )}

// //               {currentStep === 5 && (
// //                 <Step5MediaPublish
// //                   formData={formData}
// //                   updateField={updateField}
// //                   handlePhotoUpload={handlePhotoUpload}
// //                   handleRemovePhoto={handleRemovePhoto}
// //                   handleLoadSamplePhotos={handleLoadSamplePhotos}
// //                   resolvedConfiguration={resolvedConfiguration}
// //                   pricePerSqFt={pricePerSqFt}
// //                   wfhScore={wfhScore}
// //                 />
// //               )}

// //               {/* Wizard Footer Navigation */}
// //               <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1] pt-5">
// //                 <button
// //                   type="button"
// //                   onClick={handlePrev}
// //                   disabled={currentStep === 1}
// //                   className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
// //                     currentStep === 1
// //                       ? 'cursor-not-allowed border-[#E8DFD1] bg-[#FAF7F2] text-[#595957]/40'
// //                       : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34] hover:text-[#731A15]'
// //                   }`}
// //                 >
// //                   <ChevronLeft className="h-4 w-4" />
// //                   <span>Previous</span>
// //                 </button>

// //                 {currentStep < 5 ? (
// //                   <button
// //                     type="button"
// //                     onClick={handleNext}
// //                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// //                   >
// //                     <span>Save &amp; Continue</span>
// //                     <ChevronRight className="h-4 w-4" />
// //                   </button>
// //                 ) : (
// //                   <button
// //                     type="button"
// //                     onClick={handleFinalSubmit}
// //                     className="inline-flex items-center gap-2 rounded-xl bg-[#731A15] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
// //                   >
// //                     <CheckCircle2 className="h-4 w-4 text-[#9B7B34]" />
// //                     <span>Submit Property to Admin Panel</span>
// //                   </button>
// //                 )}
// //               </div>
// //             </div>
// //           </section>
// //         </div>
// //       )}

// //       <LivePreviewModal
// //         isOpen={showPreview}
// //         onClose={() => setShowPreview(false)}
// //         formData={formData}
// //         resolvedConfiguration={resolvedConfiguration}
// //         wfhScore={wfhScore}
// //         pricePerSqFt={pricePerSqFt}
// //         loanSummary={loanSummary}
// //       />
// //     </main>
// //   );
// // }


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
// import ReassignedTasksSheet, {
//   maskPhone,
//   maskEmail,
// } from './ReassignedTasksSheet';
// import {
//   STORAGE_KEY_EMPLOYEE_TARGETS,
//   DEFAULT_EMPLOYEE_TARGET,
//   getAssignedTargetForEmployee,
// } from '../../services/employeeTargetService';
// import * as taskReassignmentModule from '../../utils/taskReassignment';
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
// const ADMIN_COLLECTED_LISTINGS_KEY = 'zerobriks_admin_collected_listings_v1';
// const ADMIN_LISTINGS_UPDATED_EVENT = 'zerobriks:admin-listings-updated';

// const loadReassignedTasks =
//   taskReassignmentModule.loadReassignedTasks || (() => []);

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
//   assignedTarget,
// }) {
//   const [portalUser, setPortalUser] = useState(() => readPortalUser());
//   const [liveAssignedTarget, setLiveAssignedTarget] = useState(() =>
//     getAssignedTargetForEmployee(readPortalUser(), DEFAULT_EMPLOYEE_TARGET)
//   );
//   const [reassignedTasks, setReassignedTasks] = useState(() =>
//     loadReassignedTasks()
//   );
//   const [activeTaskId, setActiveTaskId] = useState(null);
//   const [editingListingId, setEditingListingId] = useState(null);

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
//     const syncUserAndTarget = () => {
//       const nextUser = readPortalUser();
//       setPortalUser(nextUser);
//       setLiveAssignedTarget(
//         getAssignedTargetForEmployee(nextUser, DEFAULT_EMPLOYEE_TARGET)
//       );
//     };

//     const handleStorage = (e) => {
//       if (
//         !e.key ||
//         e.key === STORAGE_KEY_PORTAL_SESSION ||
//         e.key === AUTH_STORAGE_FALLBACK_KEY ||
//         e.key === STORAGE_KEY_EMPLOYEE_TARGETS
//       ) {
//         syncUserAndTarget();
//       }
//     };

//     syncUserAndTarget();
//     window.addEventListener('storage', handleStorage);
//     window.addEventListener('zerobriks:targets-updated', syncUserAndTarget);
//     return () => {
//       window.removeEventListener('storage', handleStorage);
//       window.removeEventListener('zerobriks:targets-updated', syncUserAndTarget);
//     };
//   }, [assignedTarget]);

//   useEffect(() => {
//     const syncTasks = () => setReassignedTasks(loadReassignedTasks());
//     window.addEventListener('zerobriks:reassignments-updated', syncTasks);
//     window.addEventListener('storage', syncTasks);
//     return () => {
//       window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
//       window.removeEventListener('storage', syncTasks);
//     };
//   }, []);

//   useEffect(() => {
//     if (!portalUser) return;
//     try {
//       const saved = sessionStorage.getItem(
//         `${VISIT_STORAGE_PREFIX}${employeeKey}`
//       );
//       setVisitingCustomer(saved || '');
//     } catch {
//       // Ignore sessionStorage restrictions
//     }
//   }, [portalUser, employeeKey]);

//   const myReassignedTasks = useMemo(() => {
//     if (!portalUser) return [];
//     const email = (portalUser.email || '').toLowerCase();
//     const id = portalUser.id;
//     return reassignedTasks.filter(
//       (t) =>
//         (id && t.employeeId === id) || (email && t.employeeEmail === email)
//     );
//   }, [portalUser, reassignedTasks]);

//   const activeTask = useMemo(
//     () => myReassignedTasks.find((t) => t.id === activeTaskId) || null,
//     [myReassignedTasks, activeTaskId]
//   );

//   const handleOpenTask = (task) => {
//     const client = task.clientInfo || {};
//     const raw = task.raw || task.listing || {};

//     const titleParts = String(task.listingTitle || '')
//       .split('•')
//       .map((s) => s.trim())
//       .filter(Boolean);
//     const parsedConfig =
//       raw.configuration ||
//       (titleParts[0] && /bhk|rk|studio|plot/i.test(titleParts[0])
//         ? titleParts[0]
//         : '');
//     const parsedProject =
//       raw.projectName ||
//       raw.societyName ||
//       (titleParts.length > 1 ? titleParts[titleParts.length - 1] : '');

//     setActiveTaskId(task.id);
//     setEditingListingId(task.listingId || raw.id || null);
//     setIsSubmitted(false);
//     setStepErrors({});
//     setCurrentStep(1);

//     setFormData((prev) => ({
//       ...INITIAL_DATA,
//       ...prev,
//       ...raw,
//       listingType: task.listingType || raw.listingType || prev.listingType,
//       city: task.city || raw.city || prev.city,
//       locality: task.locality || raw.locality || prev.locality,
//       configuration: parsedConfig || prev.configuration,
//       projectName: parsedProject || prev.projectName,
//       ownerName:
//         client.ownerName && client.ownerName !== 'Client / Owner'
//           ? client.ownerName
//           : raw.ownerName || prev.ownerName,
//       ownerPhone:
//         client.ownerPhone && client.ownerPhone !== '—'
//           ? client.ownerPhone
//           : raw.ownerPhone || prev.ownerPhone,
//       ownerEmail:
//         client.ownerEmail && client.ownerEmail !== '—'
//           ? client.ownerEmail
//           : raw.ownerEmail || prev.ownerEmail,
//     }));

//     if (client.visitingCustomer && client.visitingCustomer !== '—') {
//       setVisitingCustomer(client.visitingCustomer);
//     }

//     window.scrollTo({
//       top: document.body.scrollHeight * 0.35,
//       behavior: 'smooth',
//     });
//   };

//   const handleMarkTaskCompleted = (task) => {
//     const completedBy =
//       portalUser?.name || portalUser?.email || 'Employee Portal';
//     if (typeof taskReassignmentModule.markReassignedTaskCompleted === 'function') {
//       taskReassignmentModule.markReassignedTaskCompleted({
//         taskId: task.id,
//         listingId: task.listingId,
//         completedBy,
//       });
//       setReassignedTasks(loadReassignedTasks());
//       return;
//     }

//     const updated = loadReassignedTasks().map((t) =>
//       t.id === task.id
//         ? {
//             ...t,
//             status: 'Completed',
//             completedAt: new Date().toISOString(),
//             completedBy,
//           }
//         : t
//     );
//     try {
//       localStorage.setItem(
//         taskReassignmentModule.REASSIGNED_TASKS_STORAGE_KEY ||
//           'zerobriks_reassigned_tasks_v1',
//         JSON.stringify(updated)
//       );
//       window.dispatchEvent(
//         new CustomEvent(
//           taskReassignmentModule.REASSIGNMENTS_UPDATED_EVENT ||
//             'zerobriks:reassignments-updated',
//           { detail: { tasks: updated } }
//         )
//       );
//     } catch {
//       // Ignore storage errors
//     }
//     setReassignedTasks(updated);
//   };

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
//       const newEntry = {
//         id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
//         url: ev.target.result,
//         name: file.name,
//       };
//       setFormData((prev) => {
//         const existing = prev.photos?.[categoryKey];
//         const list = Array.isArray(existing)
//           ? existing
//           : existing
//           ? [existing]
//           : [];
//         return {
//           ...prev,
//           photos: {
//             ...prev.photos,
//             [categoryKey]: [...list, newEntry],
//           },
//         };
//       });
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleRemovePhoto = (categoryKey, itemId) => {
//     setFormData((prev) => {
//       const nextPhotos = { ...prev.photos };
//       if (!itemId) {
//         delete nextPhotos[categoryKey];
//         return { ...prev, photos: nextPhotos };
//       }
//       const existing = nextPhotos[categoryKey];
//       if (Array.isArray(existing)) {
//         const filtered = existing.filter((p) => p?.id !== itemId);
//         if (filtered.length > 0) nextPhotos[categoryKey] = filtered;
//         else delete nextPhotos[categoryKey];
//       } else {
//         delete nextPhotos[categoryKey];
//       }
//       return { ...prev, photos: nextPhotos };
//     });
//   };

//   const handleLoadSamplePhotos = (customMap) => {
//     if (customMap && typeof customMap === 'object') {
//       updateField('photos', customMap);
//       return;
//     }
//     const sampleMap = {};
//     PHOTO_CATEGORIES.forEach((cat) => {
//       sampleMap[cat.key] = [
//         {
//           id: `sample_${cat.key}`,
//           url: cat.sample,
//           name: `${cat.key}_sample.jpg`,
//           isSample: true,
//         },
//       ];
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
//   const pricePerSqFt = useMemo(
//     () => calculatePricePerSqFt(formData),
//     [formData]
//   );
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
//     const submissionId =
//       editingListingId ||
//       activeTask?.listingId ||
//       `ZB-${Date.now().toString().slice(-6)}`;

//     const payload = {
//       ...formData,
//       id: submissionId,
//       reassignedTaskId: activeTask?.id || null,
//       reassignedListingCode: activeTask?.listingCode || null,
//       resubmittedFromTask: Boolean(activeTask),
//       resubmittedAt: new Date().toISOString(),
//       maskedOwnerPhone: maskPhone(
//         formData.ownerPhone || activeTask?.clientInfo?.ownerPhone
//       ),
//       maskedOwnerEmail: maskEmail(
//         formData.ownerEmail || activeTask?.clientInfo?.ownerEmail
//       ),
//       createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
//       createdByEmployeeName:
//         activeUser.name || activeUser.employeeName || activeUser.email || '',
//       createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
//       assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
//       assignedTlEmail: activeUser.assignedTlEmail || '',
//       visitingCustomerName: visitingCustomer || formData.ownerName || '',
//     };

//     const createdId =
//       onSubmitListing?.(payload, resolvedConfiguration) || submissionId;

//     try {
//       const existingQueue = JSON.parse(
//         localStorage.getItem(ADMIN_COLLECTED_LISTINGS_KEY) || '[]'
//       );
//       const list = Array.isArray(existingQueue) ? existingQueue : [];
//       const record = {
//         id: createdId,
//         submittedAt: new Date().toISOString(),
//         status: 'Pending',
//         ...payload,
//       };
//       const filtered = list.filter(
//         (item) =>
//           item.id !== createdId &&
//           (!payload.reassignedListingCode ||
//             item.reassignedListingCode !== payload.reassignedListingCode)
//       );
//       const nextQueue = [record, ...filtered];
//       localStorage.setItem(
//         ADMIN_COLLECTED_LISTINGS_KEY,
//         JSON.stringify(nextQueue)
//       );
//       window.dispatchEvent(
//         new CustomEvent(ADMIN_LISTINGS_UPDATED_EVENT, {
//           detail: { listings: nextQueue },
//         })
//       );
//     } catch {
//       // Ignore storage quota/restriction errors
//     }

//     if (activeTask) {
//       handleMarkTaskCompleted(activeTask);
//     }

//     setLastSubmittedId(createdId);
//     setActiveTaskId(null);
//     setEditingListingId(null);
//     setSessionSubmissions((c) => c + 1);
//     setIsSubmitted(true);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleResetForm = () => {
//     setFormData({ ...INITIAL_DATA });
//     setActiveTaskId(null);
//     setEditingListingId(null);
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
//             const resolvedUser = userInfo || readPortalUser();
//             setPortalUser(resolvedUser);
//             setLiveAssignedTarget(
//               getAssignedTargetForEmployee(
//                 resolvedUser,
//                 DEFAULT_EMPLOYEE_TARGET
//               )
//             );
//             onAuthChange?.(true);
//           }}
//         />
//       </main>
//     );
//   }

//   const employeeDisplayName =
//     portalUser.name ||
//     (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
//   const tlDisplayName =
//     portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

//   const effectiveTarget =
//     typeof assignedTarget === 'number' ? assignedTarget : liveAssignedTarget;
//   const targetTotal = Math.max(
//     0,
//     Number(
//       effectiveTarget ?? portalUser.target ?? DEFAULT_EMPLOYEE_TARGET
//     ) || 0
//   );
//   const achievedTotal = Math.max(
//     0,
//     Number(
//       typeof achievedCount === 'number'
//         ? achievedCount
//         : (portalUser.achieved ?? 0) + sessionSubmissions
//     ) || 0
//   );
//   const remainingTotal = Math.max(0, targetTotal - achievedTotal);
//   const targetProgressPercent =
//     targetTotal > 0
//       ? Math.min(100, Math.round((achievedTotal / targetTotal) * 100))
//       : 0;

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
//             <span className="text-sm font-extrabold text-[#1E1E1D]">
//               {targetTotal}
//             </span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <TrendingUp className="h-4 w-4 text-emerald-700" />
//               <span className="font-semibold text-[#595957]">Achieved</span>
//             </div>
//             <span className="text-sm font-extrabold text-emerald-700">
//               {achievedTotal}
//             </span>
//           </div>

//           <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
//             <div className="flex items-center gap-2 text-xs">
//               <Hourglass className="h-4 w-4 text-[#9B7B34]" />
//               <span className="font-semibold text-[#595957]">Remaining</span>
//             </div>
//             <span className="text-sm font-extrabold text-[#731A15]">
//               {remainingTotal}
//             </span>
//           </div>

//           <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
//             <div className="flex items-center justify-between text-[11px] font-bold">
//               <span className="uppercase tracking-wider text-[#595957]">
//                 Target Attainment
//               </span>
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

//         {/* Reassigned Tasks Sheet Only */}
//         {myReassignedTasks.length > 0 && (
//           <ReassignedTasksSheet
//             tasks={myReassignedTasks}
//             activeTaskId={activeTaskId}
//             onOpenTask={handleOpenTask}
//             onMarkCompleted={handleMarkTaskCompleted}
//           />
//         )}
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
//             {activeTask && (
//               <div className="mb-3 flex items-center justify-between rounded-xl border border-[#9B7B34]/50 bg-[#FDF5E6] px-4 py-2.5 text-xs">
//                 <span className="font-semibold text-[#731A15]">
//                   Editing reassigned task{' '}
//                   <strong>{activeTask.listingCode}</strong> — update fields and
//                   submit to sync with Admin Panel.
//                 </span>
//                 <button
//                   type="button"
//                   onClick={handleResetForm}
//                   className="font-bold text-[#595957] underline hover:text-[#731A15]"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             )}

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
//                   handleAddFurnishingFromDropdown={
//                     handleAddFurnishingFromDropdown
//                   }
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
//                     <span>Save &amp; Continue</span>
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
import ReassignedTasksSheet, {
  maskPhone,
  maskEmail,
} from './ReassignedTasksSheet';
import {
  STORAGE_KEY_EMPLOYEE_TARGETS,
  DEFAULT_EMPLOYEE_TARGET,
  getAssignedTargetForEmployee,
} from '../../services/employeeTargetService';
import * as taskReassignmentModule from '../../utils/taskReassignment';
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
const ADMIN_COLLECTED_LISTINGS_KEY = 'zerobriks_admin_collected_listings_v1';
const ADMIN_LISTINGS_UPDATED_EVENT = 'zerobriks:admin-listings-updated';

const loadReassignedTasks =
  taskReassignmentModule.loadReassignedTasks || (() => []);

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
  const [reassignedTasks, setReassignedTasks] = useState(() =>
    loadReassignedTasks()
  );
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [editingListingId, setEditingListingId] = useState(null);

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
      setLiveAssignedTarget(
        getAssignedTargetForEmployee(nextUser, DEFAULT_EMPLOYEE_TARGET)
      );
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
    const syncTasks = () => setReassignedTasks(loadReassignedTasks());
    window.addEventListener('zerobriks:reassignments-updated', syncTasks);
    window.addEventListener('storage', syncTasks);
    return () => {
      window.removeEventListener('zerobriks:reassignments-updated', syncTasks);
      window.removeEventListener('storage', syncTasks);
    };
  }, []);

  useEffect(() => {
    if (!portalUser) return;
    try {
      const saved = sessionStorage.getItem(
        `${VISIT_STORAGE_PREFIX}${employeeKey}`
      );
      setVisitingCustomer(saved || '');
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, [portalUser, employeeKey]);

  // Hide completed reassigned tasks from the employee portal
  const myReassignedTasks = useMemo(() => {
    if (!portalUser) return [];
    const email = (portalUser.email || '').toLowerCase();
    const id = portalUser.id;
    return reassignedTasks.filter((t) => {
      const belongsToEmployee =
        (id && t.employeeId === id) || (email && t.employeeEmail === email);
      const isCompleted = String(t.status || '').toLowerCase() === 'completed';
      return belongsToEmployee && !isCompleted;
    });
  }, [portalUser, reassignedTasks]);

  const activeTask = useMemo(
    () => myReassignedTasks.find((t) => t.id === activeTaskId) || null,
    [myReassignedTasks, activeTaskId]
  );

  const handleOpenTask = (task) => {
    const client = task.clientInfo || {};
    const raw = task.raw || task.listing || {};

    const titleParts = String(task.listingTitle || '')
      .split('•')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedConfig =
      raw.configuration ||
      (titleParts[0] && /bhk|rk|studio|plot/i.test(titleParts[0])
        ? titleParts[0]
        : '');
    const parsedProject =
      raw.projectName ||
      raw.societyName ||
      (titleParts.length > 1 ? titleParts[titleParts.length - 1] : '');

    setActiveTaskId(task.id);
    setEditingListingId(task.listingId || raw.id || null);
    setIsSubmitted(false);
    setStepErrors({});
    setCurrentStep(1);

    setFormData((prev) => ({
      ...INITIAL_DATA,
      ...prev,
      ...raw,
      listingType: task.listingType || raw.listingType || prev.listingType,
      city: task.city || raw.city || prev.city,
      locality: task.locality || raw.locality || prev.locality,
      configuration: parsedConfig || prev.configuration,
      projectName: parsedProject || prev.projectName,
      ownerName:
        client.ownerName && client.ownerName !== 'Client / Owner'
          ? client.ownerName
          : raw.ownerName || prev.ownerName,
      ownerPhone:
        client.ownerPhone && client.ownerPhone !== '—'
          ? client.ownerPhone
          : raw.ownerPhone || prev.ownerPhone,
      ownerEmail:
        client.ownerEmail && client.ownerEmail !== '—'
          ? client.ownerEmail
          : raw.ownerEmail || prev.ownerEmail,
    }));

    if (client.visitingCustomer && client.visitingCustomer !== '—') {
      setVisitingCustomer(client.visitingCustomer);
    }

    window.scrollTo({
      top: document.body.scrollHeight * 0.35,
      behavior: 'smooth',
    });
  };

  const handleMarkTaskCompleted = (task) => {
    const completedBy =
      portalUser?.name || portalUser?.email || 'Employee Portal';
    if (typeof taskReassignmentModule.markReassignedTaskCompleted === 'function') {
      taskReassignmentModule.markReassignedTaskCompleted({
        taskId: task.id,
        listingId: task.listingId,
        completedBy,
      });
      setReassignedTasks(loadReassignedTasks());
      return;
    }

    const updated = loadReassignedTasks().map((t) =>
      t.id === task.id
        ? {
            ...t,
            status: 'Completed',
            completedAt: new Date().toISOString(),
            completedBy,
          }
        : t
    );
    try {
      localStorage.setItem(
        taskReassignmentModule.REASSIGNED_TASKS_STORAGE_KEY ||
          'zerobriks_reassigned_tasks_v1',
        JSON.stringify(updated)
      );
      window.dispatchEvent(
        new CustomEvent(
          taskReassignmentModule.REASSIGNMENTS_UPDATED_EVENT ||
            'zerobriks:reassignments-updated',
          { detail: { tasks: updated } }
        )
      );
    } catch {
      // Ignore storage errors
    }
    setReassignedTasks(updated);
  };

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
      const newEntry = {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        url: ev.target.result,
        name: file.name,
      };
      setFormData((prev) => {
        const existing = prev.photos?.[categoryKey];
        const list = Array.isArray(existing)
          ? existing
          : existing
          ? [existing]
          : [];
        return {
          ...prev,
          photos: {
            ...prev.photos,
            [categoryKey]: [...list, newEntry],
          },
        };
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = (categoryKey, itemId) => {
    setFormData((prev) => {
      const nextPhotos = { ...prev.photos };
      if (!itemId) {
        delete nextPhotos[categoryKey];
        return { ...prev, photos: nextPhotos };
      }
      const existing = nextPhotos[categoryKey];
      if (Array.isArray(existing)) {
        const filtered = existing.filter((p) => p?.id !== itemId);
        if (filtered.length > 0) nextPhotos[categoryKey] = filtered;
        else delete nextPhotos[categoryKey];
      } else {
        delete nextPhotos[categoryKey];
      }
      return { ...prev, photos: nextPhotos };
    });
  };

  const handleLoadSamplePhotos = (customMap) => {
    if (customMap && typeof customMap === 'object') {
      updateField('photos', customMap);
      return;
    }
    const sampleMap = {};
    PHOTO_CATEGORIES.forEach((cat) => {
      sampleMap[cat.key] = [
        {
          id: `sample_${cat.key}`,
          url: cat.sample,
          name: `${cat.key}_sample.jpg`,
          isSample: true,
        },
      ];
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
  const pricePerSqFt = useMemo(
    () => calculatePricePerSqFt(formData),
    [formData]
  );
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
    const submissionId =
      editingListingId ||
      activeTask?.listingId ||
      `ZB-${Date.now().toString().slice(-6)}`;

    const payload = {
      ...formData,
      id: submissionId,
      reassignedTaskId: activeTask?.id || null,
      reassignedListingCode: activeTask?.listingCode || null,
      resubmittedFromTask: Boolean(activeTask),
      resubmittedAt: new Date().toISOString(),
      maskedOwnerPhone: maskPhone(
        formData.ownerPhone || activeTask?.clientInfo?.ownerPhone
      ),
      maskedOwnerEmail: maskEmail(
        formData.ownerEmail || activeTask?.clientInfo?.ownerEmail
      ),
      createdByEmployeeId: activeUser.id || activeUser.employeeId || '',
      createdByEmployeeName:
        activeUser.name || activeUser.employeeName || activeUser.email || '',
      createdByEmployeeEmail: activeUser.email || activeUser.employeeEmail || '',
      assignedTlName: activeUser.assignedTlName || activeUser.reportingTl || '',
      assignedTlEmail: activeUser.assignedTlEmail || '',
      visitingCustomerName: visitingCustomer || formData.ownerName || '',
    };

    const createdId =
      onSubmitListing?.(payload, resolvedConfiguration) || submissionId;

    try {
      const existingQueue = JSON.parse(
        localStorage.getItem(ADMIN_COLLECTED_LISTINGS_KEY) || '[]'
      );
      const list = Array.isArray(existingQueue) ? existingQueue : [];
      const record = {
        id: createdId,
        submittedAt: new Date().toISOString(),
        status: 'Pending',
        ...payload,
      };
      const filtered = list.filter(
        (item) =>
          item.id !== createdId &&
          (!payload.reassignedListingCode ||
            item.reassignedListingCode !== payload.reassignedListingCode)
      );
      const nextQueue = [record, ...filtered];
      localStorage.setItem(
        ADMIN_COLLECTED_LISTINGS_KEY,
        JSON.stringify(nextQueue)
      );
      window.dispatchEvent(
        new CustomEvent(ADMIN_LISTINGS_UPDATED_EVENT, {
          detail: { listings: nextQueue },
        })
      );
    } catch {
      // Ignore storage quota/restriction errors
    }

    if (activeTask) {
      handleMarkTaskCompleted(activeTask);
    }

    setLastSubmittedId(createdId);
    setActiveTaskId(null);
    setEditingListingId(null);
    setSessionSubmissions((c) => c + 1);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setFormData({ ...INITIAL_DATA });
    setActiveTaskId(null);
    setEditingListingId(null);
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
              getAssignedTargetForEmployee(
                resolvedUser,
                DEFAULT_EMPLOYEE_TARGET
              )
            );
            onAuthChange?.(true);
          }}
        />
      </main>
    );
  }

  const employeeDisplayName =
    portalUser.name ||
    (portalUser.email ? portalUser.email.split('@')[0] : 'Executive');
  const tlDisplayName =
    portalUser.assignedTlName || portalUser.assignedTlEmail || 'Unassigned TL';

  const effectiveTarget =
    typeof assignedTarget === 'number' ? assignedTarget : liveAssignedTarget;
  const targetTotal = Math.max(
    0,
    Number(
      effectiveTarget ?? portalUser.target ?? DEFAULT_EMPLOYEE_TARGET
    ) || 0
  );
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
    targetTotal > 0
      ? Math.min(100, Math.round((achievedTotal / targetTotal) * 100))
      : 0;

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
            <span className="text-sm font-extrabold text-[#1E1E1D]">
              {targetTotal}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs">
              <TrendingUp className="h-4 w-4 text-emerald-700" />
              <span className="font-semibold text-[#595957]">Achieved</span>
            </div>
            <span className="text-sm font-extrabold text-emerald-700">
              {achievedTotal}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs">
              <Hourglass className="h-4 w-4 text-[#9B7B34]" />
              <span className="font-semibold text-[#595957]">Remaining</span>
            </div>
            <span className="text-sm font-extrabold text-[#731A15]">
              {remainingTotal}
            </span>
          </div>

          <div className="space-y-1.5 sm:col-span-3 lg:col-span-3">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="uppercase tracking-wider text-[#595957]">
                Target Attainment
              </span>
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

        {/* Reassigned Tasks Sheet (only pending/active tasks) */}
        {myReassignedTasks.length > 0 && (
          <ReassignedTasksSheet
            tasks={myReassignedTasks}
            activeTaskId={activeTaskId}
            onOpenTask={handleOpenTask}
            onMarkCompleted={handleMarkTaskCompleted}
          />
        )}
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
            {activeTask && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-[#9B7B34]/50 bg-[#FDF5E6] px-4 py-2.5 text-xs">
                <span className="font-semibold text-[#731A15]">
                  Editing reassigned task{' '}
                  <strong>{activeTask.listingCode}</strong> — update fields and
                  submit to sync with Admin Panel.
                </span>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="font-bold text-[#595957] underline hover:text-[#731A15]"
                >
                  Cancel
                </button>
              </div>
            )}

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
                  handleAddFurnishingFromDropdown={
                    handleAddFurnishingFromDropdown
                  }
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
                    <span>Save &amp; Continue</span>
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