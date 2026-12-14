export const calculateWfhScore = (formData) => {
  let score = 45;
  if (formData.studyRoom) score += 15;
  if (formData.powerBackup === '100% Full') score += 20;
  else if (formData.powerBackup === 'Partial') score += 10;
  if (formData.ambientNoise === 'Quiet Residential') score += 10;
  if (formData.crossVentilation === 'High') score += 10;
  return Math.min(100, score);
};

export const calculatePricePerSqFt = (formData) => {
  const price = Number(formData.expectedPrice);
  const area = Number(formData.carpetArea) || Number(formData.builtUpArea);
  if (!price || !area) return 0;
  const areaInSqFt = formData.areaUnit === 'sq. m.' ? area * 10.7639 : area;
  return Math.round(price / areaInSqFt);
};

export const calculateLoanSummary = (loanAmount, loanInterestRate, loanTenureYears) => {
  const principal = Math.max(0, Number(loanAmount) || 0);
  const annualRate = Math.max(0, Number(loanInterestRate) || 0);
  const years = Math.max(1, Number(loanTenureYears) || 1);
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (!principal) return { emi: 0, totalInterest: 0, totalPayable: 0 };
  if (monthlyRate === 0) {
    const emi = Math.round(principal / months);
    return { emi, totalInterest: 0, totalPayable: principal };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = Math.round((principal * monthlyRate * factor) / (factor - 1));
  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - principal);

  return { emi, totalInterest, totalPayable };
};

export const calculateCompletionPercent = (formData) => {
  let filled = 0;
  const checks = [
    formData.projectName,
    formData.locality,
    formData.carpetArea,
    formData.listingType === 'For Sale' ? formData.expectedPrice : formData.monthlyRent,
    Array.isArray(formData.preferredTenants) && formData.preferredTenants.length > 0,
    formData.ownerPersonalNote,
    formData.photos && Object.keys(formData.photos).length > 0,
  ];

  checks.forEach((check) => {
    if (check) filled += 1;
  });

  return Math.round((filled / checks.length) * 100);
};
