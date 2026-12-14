export const validateStep = (step, formData) => {
  const errors = {};
  const isVillaOrBungalow = ['Villa', 'Independent House'].includes(formData.propertySubType);

  if (step === 1) {
    if (!String(formData.projectName || '').trim()) {
      errors.projectName = 'Project or building name is required';
    }
    if (!String(formData.locality || '').trim()) {
      errors.locality = 'Locality or sector is required';
    }
    if (isVillaOrBungalow && !String(formData.propertyAddress || '').trim()) {
      errors.propertyAddress = 'Property address is required for Villa / Independent House';
    }
  }

  if (step === 2) {
    if (formData.configuration === 'Custom' && !String(formData.customConfig || '').trim()) {
      errors.customConfig = 'Please enter a custom configuration (e.g. 1.5 BHK)';
    }
    if (!formData.carpetArea || Number(formData.carpetArea) <= 0) {
      errors.carpetArea = 'Please enter a valid carpet area';
    }
  }

  if (step === 3) {
    if (formData.listingType === 'For Sale' && (!formData.expectedPrice || Number(formData.expectedPrice) <= 0)) {
      errors.expectedPrice = 'Expected sale price is required';
    }
    if (formData.listingType !== 'For Sale' && (!formData.monthlyRent || Number(formData.monthlyRent) <= 0)) {
      errors.monthlyRent = 'Monthly rent is required';
    }
  }

  return errors;
};
