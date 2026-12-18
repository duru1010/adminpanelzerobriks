// import { STORAGE_KEY_LISTINGS } from '../constants/storageKeys';
// import { calculateWfhScore, calculatePricePerSqFt, calculateLoanSummary } from '../utils/calculations';

// export const buildCollectedPropertyRecord = ({
//   formData,
//   existingCount,
//   resolvedConfiguration,
//   activeRole,
// }) => {
//   const nextNumber = existingCount + 1;
//   const newId = `ZB-P${String(nextNumber).padStart(4, '0')}`;
//   const now = new Date();
//   const isSale = formData.listingType === 'For Sale';
//   const primaryPrice = isSale ? Number(formData.expectedPrice) || 0 : Number(formData.monthlyRent) || 0;
//   const wfhScore = calculateWfhScore(formData);
//   const pricePerSqFt = calculatePricePerSqFt(formData);
//   const loanSummary = calculateLoanSummary(
//     formData.loanAmount,
//     formData.loanInterestRate,
//     formData.loanTenureYears
//   );

//   return {
//     id: newId,
//     submittedAt: now.toISOString(),
//     submittedAtLabel: `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString([], {
//       hour: '2-digit',
//       minute: '2-digit',
//     })}`,
//     ...formData,
//     resolvedConfiguration,
//     wfhScore,
//     pricePerSqFt,
//     loanSummary,
//     primaryPriceNumeric: primaryPrice,
//     listingStatus: 'Pending',
//     verificationStatus: 'Pending',
//     availabilityStatus: 'Available',
//     assignedTo: activeRole,
//   };
// };

// export const loadStoredListings = () => {
//   try {
//     const raw = window.localStorage.getItem(STORAGE_KEY_LISTINGS);
//     return raw ? JSON.parse(raw) : [];
//   } catch {
//     return [];
//   }
// };



import { STORAGE_KEY_LISTINGS } from '../constants/storageKeys';
import { calculateWfhScore, calculatePricePerSqFt, calculateLoanSummary } from '../utils/calculations';

export const buildCollectedPropertyRecord = ({
  formData,
  existingCount,
  resolvedConfiguration,
  activeRole,
}) => {
  const nextNumber = existingCount + 1;
  const newId = `ZB-P${String(nextNumber).padStart(4, '0')}`;
  const now = new Date();
  const isSale = formData.listingType === 'For Sale';
  const primaryPrice = isSale ? Number(formData.expectedPrice) || 0 : Number(formData.monthlyRent) || 0;
  const wfhScore = calculateWfhScore(formData);
  const pricePerSqFt = calculatePricePerSqFt(formData);
  const loanSummary = calculateLoanSummary(
    formData.loanAmount,
    formData.loanInterestRate,
    formData.loanTenureYears
  );

  const normalizedPhotos = formData?.photos && typeof formData.photos === 'object'
    ? formData.photos
    : {};

  return {
    id: newId,
    submittedAt: now.toISOString(),
    submittedAtLabel: `${now.toLocaleDateString('en-IN')} ${now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`,
    ...formData,
    photos: normalizedPhotos,
    ownerName: (formData.ownerName || '').trim(),
    ownerEmail: (formData.ownerEmail || '').trim(),
    ownerPhone: String(formData.ownerPhone || '').replace(/\D/g, ''),
    alternatePhone: String(formData.alternatePhone || '').replace(/\D/g, ''),
    propertySource: formData.propertySource || '',
    phoneVerified: Boolean(formData.phoneVerified),
    createdByEmployeeId: formData.createdByEmployeeId || '',
    createdByEmployeeName: formData.createdByEmployeeName || '',
    createdByEmployeeEmail: formData.createdByEmployeeEmail || '',
    assignedTlName: formData.assignedTlName || '',
    assignedTlEmail: formData.assignedTlEmail || '',
    visitingCustomerName: formData.visitingCustomerName || '',
    raw: { ...formData, photos: normalizedPhotos },
    resolvedConfiguration,
    wfhScore,
    pricePerSqFt,
    loanSummary,
    primaryPriceNumeric: primaryPrice,
    listingStatus: 'Pending',
    verificationStatus: 'Pending',
    availabilityStatus: 'Available',
    assignedTo: activeRole,
  };
};

export const loadStoredListings = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LISTINGS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};