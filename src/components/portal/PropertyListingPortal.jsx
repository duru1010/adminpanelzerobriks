import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { INITIAL_DATA, PHOTO_CATEGORIES } from '../../constants/portalOptions';
import {
  calculateWfhScore,
  calculatePricePerSqFt,
  calculateLoanSummary,
  calculateCompletionPercent,
} from '../../utils/calculations';
import { validateStep } from '../../utils/validators';
import PortalSidebar from './PortalSidebar';
import StepProgressBar from './StepProgressBar';
import LivePreviewModal from './LivePreviewModal';
import SubmissionSuccess from './SubmissionSuccess';
import Step1DetailsLocation from './steps/Step1DetailsLocation';
import Step2SpecsLayout from './steps/Step2SpecsLayout';
import Step3PricingLoan from './steps/Step3PricingLoan';
import Step4AmenitiesInsights from './steps/Step4AmenitiesInsights';
import Step5MediaPublish from './steps/Step5MediaPublish';

export default function PropertyListingPortal({
  showPreview,
  setShowPreview,
  onLastSavedChange,
  onSubmitListing,
  onOpenAdmin,
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(() => ({ ...INITIAL_DATA }));
  const [stepErrors, setStepErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const now = new Date();
      onLastSavedChange(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    }, 600);
    return () => clearTimeout(timer);
  }, [formData, onLastSavedChange]);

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

  const handleSelectStep = (targetStep) => {
    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      return;
    }
    const errors = validateStep(currentStep, formData);
    setStepErrors(errors);
    if (Object.keys(errors).length === 0) {
      setCurrentStep(targetStep);
    }
  };

  const handleNext = () => {
    const errors = validateStep(currentStep, formData);
    setStepErrors(errors);
    if (Object.keys(errors).length === 0) {
      setCurrentStep((prev) => Math.min(5, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = () => {
    const errors1 = validateStep(1, formData);
    const errors2 = validateStep(2, formData);
    const errors3 = validateStep(3, formData);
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

    const createdId = onSubmitListing(formData, resolvedConfiguration);
    setLastSubmittedId(createdId);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setFormData({ ...INITIAL_DATA });
    setCurrentStep(1);
    setStepErrors({});
    setIsSubmitted(false);
    setLastSubmittedId(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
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
          <PortalSidebar />

          <section className="lg:col-span-8">
            <StepProgressBar
              currentStep={currentStep}
              onSelectStep={handleSelectStep}
              completionPercent={completionPercent}
            />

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
                      : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38] hover:text-[#760517]'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {currentStep < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#760517] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#5A0311]"
                  >
                    <span>Save & Continue</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800"
                  >
                    <CheckCircle2 className="h-4 w-4" />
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
