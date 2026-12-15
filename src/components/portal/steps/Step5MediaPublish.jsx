
import React, { useMemo, useState } from 'react';
import {
  Upload,
  Sparkles,
  Video,
  X,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

import { PHOTO_CATEGORIES } from '../../../constants/portalOptions';
import { formatCurrency } from '../../../utils/formatters';

const FALLBACK_SAMPLE_IMAGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';

const PROPERTY_SOURCE_OPTIONS = [
  'Owner',
  'Broker / Channel Partner',
  'Builder / Developer',
  'Relative / Friend',
  'Other',
];

/* Build photo categories according to property configuration */
function buildDynamicPhotoCategories(
  formData,
  resolvedConfiguration,
  photoCategories
) {
  const configText = `
    ${resolvedConfiguration || ''}
    ${formData.configuration || ''}
    ${formData.customConfig || ''}
  `.trim();

  const subTypeText = `
    ${formData.propertySubType || ''}
    ${formData.propertyCategory || ''}
  `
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

  // Shop / Retail / Showroom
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

  // Office / Commercial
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

  // 1 RK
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

  // BHK configuration
  const bhkMatch = configText.match(/(\d+)\s*\+?\s*bhk/i);

  if (bhkMatch) {
    const bhkCount = Math.max(
      1,
      Math.min(10, Number(bhkMatch[1]) || 1)
    );

    const bathroomCount = Math.max(
      1,
      Math.min(20, Number(formData.bathrooms) || 1)
    );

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
        label:
          bathroomCount === 1 ? 'Bathroom' : `Bathroom ${b}`,
        sample: getSampleForRole('bathroom', defaultSample),
      });
    }

    return slots;
  }

  return photoCategories;
}

export default function Step5MediaPublish({
  formData = {},
  stepErrors = {},
  updateField,
  handlePhotoUpload,
  handleRemovePhoto,
  handleLoadSamplePhotos,
  onSendOtp,
  onVerifyOtp,
  resolvedConfiguration,
  pricePerSqFt = 0,
  wfhScore = 0,
}) {
  // OTP states
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpStatus, setOtpStatus] = useState({
    type: '',
    message: '',
  });
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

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

  const photos = formData.photos || {};

  const uploadedCount = activeCategories.filter(
    (cat) => Boolean(photos[cat.key])
  ).length;

  const isSale = formData.listingType === 'For Sale';

  const isPhoneVerified = Boolean(formData.ownerPhoneVerified);

  /* Load sample photos */
  const handleLoadDynamicSamples = () => {
    const sampleMap = { ...photos };

    activeCategories.forEach((cat) => {
      sampleMap[cat.key] = {
        url: cat.sample || FALLBACK_SAMPLE_IMAGE,
        name: `${cat.key}_sample.jpg`,
      };
    });

    updateField('photos', sampleMap);

    if (typeof handleLoadSamplePhotos === 'function') {
      // Dynamic categories are handled by this component.
    }
  };

  /* Phone number change */
  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);

    updateField('ownerPhone', digitsOnly);

    if (isPhoneVerified) {
      updateField('ownerPhoneVerified', false);
    }

    setOtpSent(false);
    setOtpInput('');
    setGeneratedOtp('');
    setOtpStatus({ type: '', message: '' });
  };

  /* Send OTP */
  const handleSendOtpClick = async () => {
    const phone = (formData.ownerPhone || '').replace(/\D/g, '');

    if (phone.length !== 10) {
      setOtpStatus({
        type: 'error',
        message: 'Please enter a valid 10-digit phone number first.',
      });
      return;
    }

    setSendingOtp(true);
    setOtpStatus({ type: '', message: '' });

    updateField('ownerPhoneVerified', false);

    try {
      if (typeof onSendOtp === 'function') {
        await onSendOtp(phone);

        setOtpSent(true);

        setOtpStatus({
          type: 'success',
          message: `OTP sent to +91 ${phone}.`,
        });
      } else {
        // DEMO ONLY: Do not use generated OTP for production verification.
        const mockCode = String(
          Math.floor(100000 + Math.random() * 900000)
        );

        setGeneratedOtp(mockCode);
        setOtpSent(true);

        setOtpStatus({
          type: 'success',
          message: `Demo OTP: ${mockCode}. Connect a real OTP service for production.`,
        });
      }
    } catch (err) {
      setOtpStatus({
        type: 'error',
        message:
          err?.message || 'Failed to send OTP. Please try again.',
      });
    } finally {
      setSendingOtp(false);
    }
  };

  /* Verify OTP */
  const handleVerifyOtpClick = async () => {
    const code = otpInput.trim();

    if (code.length !== 6) {
      setOtpStatus({
        type: 'error',
        message: 'Please enter the complete 6-digit OTP.',
      });
      return;
    }

    setVerifyingOtp(true);

    try {
      if (typeof onVerifyOtp === 'function') {
        const verified = await onVerifyOtp(
          formData.ownerPhone,
          code
        );

        if (verified) {
          updateField('ownerPhoneVerified', true);
          setOtpSent(false);
          setOtpInput('');

          setOtpStatus({
            type: 'success',
            message: 'Phone number verified successfully.',
          });
        } else {
          setOtpStatus({
            type: 'error',
            message: 'Invalid OTP. Please check and try again.',
          });
        }
      } else if (generatedOtp && code === generatedOtp) {
        // DEMO ONLY
        updateField('ownerPhoneVerified', true);
        setOtpSent(false);
        setOtpInput('');

        setOtpStatus({
          type: 'success',
          message: 'Demo phone verification successful.',
        });
      } else {
        setOtpStatus({
          type: 'error',
          message: 'Invalid OTP. Please enter the correct code.',
        });
      }
    } catch (err) {
      setOtpStatus({
        type: 'error',
        message:
          err?.message || 'OTP verification failed.',
      });
    } finally {
      setVerifyingOtp(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* PHOTO HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3.5">

        <div>
          <h3 className="text-xs font-bold text-[#2B2B2A]">
            Property Photos for{' '}
            {resolvedConfiguration ||
              formData.propertySubType ||
              'Listing'}{' '}
            ({uploadedCount}/{activeCategories.length} uploaded)
          </h3>

          <p className="text-[11px] text-[#595957]">
            Photo slots automatically adapt to your selected BHK,
            RK, Office, or Shop configuration.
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

      {/* DYNAMIC PHOTO GRID */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">

        {activeCategories.map((cat) => {
          const photo = photos[cat.key];

          return (
            <div
              key={cat.key}
              className="relative overflow-hidden rounded-2xl border border-[#E8DFD1] bg-white p-3"
            >
              <p className="mb-2 text-xs font-bold text-[#2B2B2A]">
                {cat.label}
              </p>

              {photo ? (
                <div className="relative">
                  <img
                    src={photo.url}
                    alt={cat.label}
                    className="h-28 w-full rounded-xl object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => handleRemovePhoto?.(cat.key)}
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
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file && handlePhotoUpload) {
                        handlePhotoUpload(cat.key, file);
                      }

                      e.target.value = '';
                    }}
                  />

                </label>
              )}
            </div>
          );
        })}

      </div>

      {/* VIDEO TOUR URL */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#2B2B2A]">
          <Video className="h-3.5 w-3.5 text-[#731A15]" />
          <span>Video Walkthrough URL (Optional)</span>
        </label>

        <input
          type="url"
          value={formData.videoTourUrl || ''}
          onChange={(e) =>
            updateField('videoTourUrl', e.target.value)
          }
          placeholder="https://youtube.com/watch?v=..."
          className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#731A15]"
        />
      </div>

      {/* PROPERTY OWNER & VERIFICATION DETAILS */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4 sm:p-5">

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[#731A15]" />

            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#9B7B34]">
              Property Owner Details & Phone Verification
            </h3>
          </div>

          {isPhoneVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Phone Verified
            </span>
          )}

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* FULL NAME */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Full Name <span className="text-[#731A15]">*</span>
            </label>

            <input
              type="text"
              value={formData.ownerFullName || ''}
              onChange={(e) =>
                updateField('ownerFullName', e.target.value)
              }
              placeholder="e.g. Rajesh Kulkarni"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
            />

            {stepErrors.ownerFullName && (
              <p className="mt-1 text-[11px] font-medium text-[#731A15]">
                {stepErrors.ownerFullName}
              </p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Email Address <span className="text-[#731A15]">*</span>
            </label>

            <input
              type="email"
              value={formData.ownerEmail || ''}
              onChange={(e) =>
                updateField('ownerEmail', e.target.value)
              }
              placeholder="e.g. rajesh.kulkarni@example.com"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
            />

            {stepErrors.ownerEmail && (
              <p className="mt-1 text-[11px] font-medium text-[#731A15]">
                {stepErrors.ownerEmail}
              </p>
            )}
          </div>

          {/* PHONE NUMBER & OTP */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Phone Number (OTP Verification){' '}
              <span className="text-[#731A15]">*</span>
            </label>

            <div className="flex gap-2">

              <div className="flex min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-[#E8DFD1] bg-white focus-within:border-[#731A15]">

                <span className="border-r border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-2.5 text-xs font-semibold text-[#595957]">
                  +91
                </span>

                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={formData.ownerPhone || ''}
                  onChange={(e) =>
                    handlePhoneChange(e.target.value)
                  }
                  placeholder="9876543210"
                  className="w-full min-w-0 bg-white px-3 py-2.5 text-xs text-[#2B2B2A] outline-none"
                />

              </div>

              <button
                type="button"
                onClick={handleSendOtpClick}
                disabled={sendingOtp || isPhoneVerified}
                className="shrink-0 rounded-xl bg-[#731A15] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#5c1410] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPhoneVerified
                  ? 'Verified'
                  : sendingOtp
                  ? 'Sending...'
                  : otpSent
                  ? 'Resend OTP'
                  : 'Send OTP'}
              </button>

            </div>

            {/* OTP INPUT */}
            {otpSent && !isPhoneVerified && (
              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-2.5">

                <ShieldCheck className="h-4 w-4 shrink-0 text-[#9B7B34]" />

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) =>
                    setOtpInput(
                      e.target.value.replace(/\D/g, '').slice(0, 6)
                    )
                  }
                  placeholder="Enter 6-digit OTP"
                  className="w-full min-w-0 rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1.5 text-xs text-[#2B2B2A] outline-none focus:border-[#731A15]"
                />

                <button
                  type="button"
                  onClick={handleVerifyOtpClick}
                  disabled={verifyingOtp}
                  className="shrink-0 rounded-lg bg-[#9B7B34] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#826629] disabled:opacity-50"
                >
                  {verifyingOtp ? 'Verifying...' : 'Verify OTP'}
                </button>

              </div>
            )}

            {/* OTP STATUS */}
            {otpStatus.message && (
              <p
                className={`mt-1.5 text-[11px] font-medium ${
                  otpStatus.type === 'error'
                    ? 'text-[#731A15]'
                    : 'text-emerald-700'
                }`}
              >
                {otpStatus.message}
              </p>
            )}

            {stepErrors.ownerPhone && (
              <p className="mt-1 text-[11px] font-medium text-[#731A15]">
                {stepErrors.ownerPhone}
              </p>
            )}
          </div>

          {/* ALTERNATE PHONE */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Alternate Phone Number
            </label>

            <div className="flex items-center overflow-hidden rounded-xl border border-[#E8DFD1] bg-white focus-within:border-[#731A15]">

              <span className="border-r border-[#E8DFD1] bg-[#FAF7F2] px-2.5 py-2.5 text-xs font-semibold text-[#595957]">
                +91
              </span>

              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={formData.ownerAlternatePhone || ''}
                onChange={(e) =>
                  updateField(
                    'ownerAlternatePhone',
                    e.target.value.replace(/\D/g, '').slice(0, 10)
                  )
                }
                placeholder="Optional alternate mobile number"
                className="w-full min-w-0 bg-white px-3 py-2.5 text-xs text-[#2B2B2A] outline-none"
              />

            </div>
          </div>

          {/* PROPERTY SOURCE */}
          <div className="sm:col-span-2">

            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Property Source <span className="text-[#731A15]">*</span>
            </label>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">

              {PROPERTY_SOURCE_OPTIONS.map((source) => {
                const selected = formData.propertySource === source;

                return (
                  <button
                    key={source}
                    type="button"
                    onClick={() =>
                      updateField('propertySource', source)
                    }
                    aria-pressed={selected}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      selected
                        ? 'border-[#731A15] bg-[#731A15] font-bold text-white'
                        : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#9B7B34]'
                    }`}
                  >
                    {source}
                  </button>
                );
              })}

            </div>

            {stepErrors.propertySource && (
              <p className="mt-1 text-[11px] font-medium text-[#731A15]">
                {stepErrors.propertySource}
              </p>
            )}

          </div>

        </div>
      </div>

      {/* FINAL PRE-SUBMIT SUMMARY */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-4">

        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#9B7B34]">
          Submission Summary (Sent to Admin Panel)
        </h4>

        <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">

          {/* PROPERTY */}
          <div>
            <p className="text-[#595957]">Property</p>

            <p className="font-bold text-[#2B2B2A]">
              {resolvedConfiguration || formData.configuration || '—'}
              {' • '}
              {formData.projectName || '—'}
            </p>
          </div>

          {/* LOCATION */}
          <div>
            <p className="text-[#595957]">Location</p>

            <p className="font-bold text-[#2B2B2A]">
              {formData.locality || '—'}, {formData.city || '—'}
            </p>
          </div>

          {/* PRICE */}
          <div>
            <p className="text-[#595957]">
              {isSale ? 'Expected Price' : 'Monthly Rent'}
            </p>

            <p className="font-bold text-[#731A15]">
              {formatCurrency(
                Number(
                  isSale
                    ? formData.expectedPrice || 0
                    : formData.monthlyRent || 0
                )
              )}
            </p>

            {isSale && pricePerSqFt > 0 && (
              <p className="text-[10px] text-[#595957]">
                ₹{pricePerSqFt.toLocaleString('en-IN')}/
                {formData.areaUnit || ''}
              </p>
            )}
          </div>

          {/* OWNER & MEDIA */}
          <div>
            <p className="text-[#595957]">Owner & Media</p>

            <p className="font-bold text-emerald-700">
              {formData.ownerFullName || 'Owner Pending'}
              {' • '}
              {uploadedCount}/{activeCategories.length} Photos
            </p>

            <p className="mt-1 text-[10px] text-[#595957]">
              {isPhoneVerified ? 'Phone Verified' : 'Phone Not Verified'}
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
