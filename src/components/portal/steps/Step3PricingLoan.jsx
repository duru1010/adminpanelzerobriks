import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, ShieldCheck, FileCheck2 } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatters';

const NUMBER_INPUT_CLASS =
  'w-full min-w-0 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]';

const AMOUNT_TEXT_CLASS =
  'mt-1 block text-[11px] leading-relaxed text-[#A57F38]';

const PROPERTY_SOURCES = [
  'Owner',
  'Broker / Channel Partner',
  'Builder / Developer',
  'Relative / Friend',
  'Other',
];

/* Reusable owner-details validator for parent forms */
export function validateOwnerDetails(data = {}, existingErrors = {}) {
  const errors = { ...existingErrors };

  if (!data.ownerName?.trim()) {
    errors.ownerName = 'Full name is required.';
  }

  if (!data.ownerEmail?.trim()) {
    errors.ownerEmail = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.ownerEmail.trim())) {
    errors.ownerEmail = 'Enter a valid email address.';
  }

  const cleanPhone = String(data.ownerPhone || '').replace(/\D/g, '');
  if (!cleanPhone) {
    errors.ownerPhone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(cleanPhone)) {
    errors.ownerPhone = 'Enter a valid 10-digit phone number.';
  } else if (!data.phoneVerified) {
    errors.ownerPhone = 'Please verify your phone number via OTP.';
  }

  if (!data.propertySource) {
    errors.propertySource = 'Please select a property source.';
  }

  return errors;
}

/* Indian number formatting */
function formatIndianAmount(value) {
  if (value === null || value === undefined || value === '') return '';

  const raw = String(value).replace(/,/g, '');

  if (!/^\d+$/.test(raw)) return '';

  return Number(raw).toLocaleString('en-IN');
}

/* Convert Indian currency into words */
function amountToWords(value) {
  const number = Number(String(value ?? '').replace(/,/g, ''));

  if (!Number.isFinite(number) || number < 0) return '';
  if (number === 0) return 'Zero Rupees Only';

  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five',
    'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen',
    'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen',
    'Nineteen',
  ];

  const tens = [
    '', '', 'Twenty', 'Thirty', 'Forty',
    'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
  ];

  function convertBelowThousand(n) {
    if (n < 20) return ones[n];

    if (n < 100) {
      return tens[Math.floor(n / 10)] +
        (n % 10 ? ' ' + ones[n % 10] : '');
    }

    return (
      ones[Math.floor(n / 100)] +
      ' Hundred' +
      (n % 100 ? ' ' + convertBelowThousand(n % 100) : '')
    );
  }

  function convertIndian(n) {
    if (n < 1000) return convertBelowThousand(n);

    const units = [
      [10000000, 'Crore'],
      [100000, 'Lakh'],
      [1000, 'Thousand'],
    ];

    for (const [value, label] of units) {
      if (n >= value) {
        const quotient = Math.floor(n / value);
        const remainder = n % value;

        return (
          convertIndian(quotient) +
          ' ' +
          label +
          (remainder ? ' ' + convertIndian(remainder) : '')
        );
      }
    }

    return '';
  }

  return convertIndian(Math.floor(number)) + ' Rupees Only';
}

/* Reusable amount input */
function AmountInput({
  label,
  value,
  onChange,
  required = false,
  error,
  placeholder = 'Enter amount',
  suffix = '',
}) {
  const hasValue =
    value !== '' && value !== null && value !== undefined;

  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
        {label}
        {required && <span className="text-[#760517]"> *</span>}
      </label>

      <input
        type="text"
        inputMode="numeric"
        value={formatIndianAmount(value)}
        onChange={(e) => {
          const rawValue = e.target.value.replace(/\D/g, '');
          onChange(rawValue);
        }}
        placeholder={placeholder}
        className={NUMBER_INPUT_CLASS}
      />

      {hasValue && (
        <>
          <p className={AMOUNT_TEXT_CLASS}>
            <span className="font-bold">Formatted Amount: </span>
            ₹{formatIndianAmount(value)}
            {suffix}
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-[#595957]">
            <span className="font-bold text-[#760517]">
              In Words:{' '}
            </span>
            {amountToWords(value)}
            {suffix}
          </p>
        </>
      )}

      {error && (
        <p className="mt-1 text-[11px] text-[#760517]">
          {error}
        </p>
      )}
    </div>
  );
}

/* Custom downward dropdown */
function DownwardSelect({
  value,
  options,
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  return (
    <div ref={ref} className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-full min-h-[38px] w-full items-center justify-between gap-2 rounded-xl border bg-white px-3 py-2 text-xs font-medium text-[#2B2B2A] outline-none transition-colors ${
          open ? 'border-[#760517]' : 'border-[#E8DFD1]'
        }`}
      >
        <span className="truncate">{value || 'Select'}</span>

        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#7A7267] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#760517]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-50 mt-1.5 max-h-48 min-w-full overflow-y-auto rounded-xl border border-[#E8DFD1] bg-white py-1 shadow-lg"
        >
          {options.map((opt) => {
            const active = opt === value;

            return (
              <li key={opt} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[#FAF7F2] font-bold text-[#760517]'
                      : 'text-[#2B2B2A] hover:bg-[#FAF7F2]/70'
                  }`}
                >
                  <span>{opt}</span>

                  {active && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#760517]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* Main Step 3 Component */
export default function Step3PricingLoan({
  formData,
  stepErrors = {},
  updateField,
  pricePerSqFt = 0,
  onSendOtp,
  onVerifyOtp,
}) {
  const isSale = formData.listingType === 'For Sale';
  const [otpSent, setOtpSent] = useState(false);
  const [localOwnerError, setLocalOwnerError] = useState('');

  const configLabel =
    formData.configuration === 'Custom'
      ? formData.customConfig || 'Custom'
      : formData.configuration || 'Config';

  const propertySummaryText = [
    configLabel,
    formData.locality || formData.projectName || '',
  ]
    .filter(Boolean)
    .join(' • ');

  const locationSummaryText = [formData.locality, formData.city]
    .filter(Boolean)
    .join(', ');

  const numericExpectedPrice = Number(
    String(formData.expectedPrice ?? '').replace(/,/g, '')
  );
  const numericMonthlyRent = Number(
    String(formData.monthlyRent ?? '').replace(/,/g, '')
  );

  const primaryPriceValue = isSale
    ? numericExpectedPrice
    : numericMonthlyRent;

  const ownerComplete = Boolean(
    formData.ownerName?.trim() &&
      formData.ownerEmail?.trim() &&
      /^\d{10}$/.test(String(formData.ownerPhone || '').trim()) &&
      formData.propertySource
  );

  const photoCount = Array.isArray(formData.photos)
    ? formData.photos.length
    : Number(formData.photoCount) || 0;

  const isPhoneVerified = Boolean(formData.phoneVerified);

  const handleSendOtpClick = () => {
    const cleanPhone = String(formData.ownerPhone || '').replace(/\D/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
      setLocalOwnerError('Enter a valid 10-digit phone number before sending OTP.');
      return;
    }

    setLocalOwnerError('');
    setOtpSent(true);
    if (typeof onSendOtp === 'function') {
      onSendOtp(cleanPhone);
    }
  };

  const handleVerifyOtpClick = () => {
    const otpValue = String(formData.ownerOtp || '').trim();
    if (otpValue.length < 4) {
      setLocalOwnerError('Enter the OTP sent to your phone number.');
      return;
    }

    setLocalOwnerError('');
    updateField('phoneVerified', true);
    if (typeof onVerifyOtp === 'function') {
      onVerifyOtp(otpValue);
    }
  };

  const phoneErrorMessage = stepErrors.ownerPhone || localOwnerError;

  return (
    <div className="space-y-6">
      {isSale ? (
        <>
          {/* SALE PRICING */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AmountInput
              label="Expected Price (INR)"
              value={formData.expectedPrice}
              onChange={(value) => updateField('expectedPrice', value)}
              required
              error={stepErrors.expectedPrice}
              placeholder="e.g. 1,45,00,000"
            />

            {/* Society Maintenance */}
            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Society Maintenance Charges (INR)
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatIndianAmount(formData.maintenanceAmount)}
                  onChange={(e) =>
                    updateField(
                      'maintenanceAmount',
                      e.target.value.replace(/\D/g, '')
                    )
                  }
                  placeholder="Enter amount"
                  className={NUMBER_INPUT_CLASS}
                />

                <DownwardSelect
                  className="w-28 shrink-0"
                  value={formData.maintenanceFrequency || 'Monthly'}
                  options={['Monthly', 'Quarterly', 'Annually']}
                  onChange={(value) =>
                    updateField('maintenanceFrequency', value)
                  }
                />
              </div>

              {formData.maintenanceAmount !== '' &&
                formData.maintenanceAmount != null && (
                  <>
                    <p className={AMOUNT_TEXT_CLASS}>
                      Formatted Amount: ₹
                      {formatIndianAmount(formData.maintenanceAmount)}
                    </p>

                    <p className="mt-1 text-[11px] text-[#595957]">
                      <span className="font-bold text-[#760517]">
                        In Words:{' '}
                      </span>
                      {amountToWords(formData.maintenanceAmount)}
                    </p>
                  </>
                )}
            </div>
          </div>

          {/* Price Per Square Foot */}
          {pricePerSqFt > 0 && (
            <p className="text-[11px] font-semibold text-[#A57F38]">
              Price per {formData.areaUnit || 'sq. ft.'}: ₹
              {pricePerSqFt.toLocaleString('en-IN')}
            </p>
          )}

          {/* Sale Options */}
          <div className="flex flex-wrap gap-5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={!!formData.priceNegotiable}
                onChange={(e) =>
                  updateField('priceNegotiable', e.target.checked)
                }
                className="h-4 w-4 accent-[#760517]"
              />
              Price Negotiable
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={!!formData.clubMembershipIncluded}
                onChange={(e) =>
                  updateField('clubMembershipIncluded', e.target.checked)
                }
                className="h-4 w-4 accent-[#760517]"
              />
              Club Membership Included
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={!!formData.parkingChargesIncluded}
                onChange={(e) =>
                  updateField('parkingChargesIncluded', e.target.checked)
                }
                className="h-4 w-4 accent-[#760517]"
              />
              Parking Charges Included
            </label>
          </div>
        </>
      ) : (
        <>
          {/* RENTAL PRICING DETAILS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AmountInput
              label="Monthly Rent (INR)"
              value={formData.monthlyRent}
              onChange={(value) => updateField('monthlyRent', value)}
              required
              error={stepErrors.monthlyRent}
              placeholder="e.g. 25,000"
              suffix=" / month"
            />

            <AmountInput
              label="Security Deposit (INR)"
              value={formData.securityDepositAmount}
              onChange={(value) =>
                updateField('securityDepositAmount', value)
              }
              placeholder="e.g. 1,00,000"
            />

            <div className="min-w-0">
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Maintenance Type & Amount
              </label>

              <div className="flex gap-2">
                <DownwardSelect
                  className="w-28 shrink-0"
                  value={formData.rentMaintenanceType || 'Included'}
                  options={['Included', 'Extra']}
                  onChange={(value) =>
                    updateField('rentMaintenanceType', value)
                  }
                />

                <input
                  type="text"
                  inputMode="numeric"
                  value={formatIndianAmount(formData.rentMaintenanceAmount)}
                  onChange={(e) =>
                    updateField(
                      'rentMaintenanceAmount',
                      e.target.value.replace(/\D/g, '')
                    )
                  }
                  placeholder="Enter amount"
                  className={NUMBER_INPUT_CLASS}
                />
              </div>

              {formData.rentMaintenanceAmount !== '' &&
                formData.rentMaintenanceAmount != null && (
                  <>
                    <p className={AMOUNT_TEXT_CLASS}>
                      Formatted Amount: ₹
                      {formatIndianAmount(formData.rentMaintenanceAmount)}
                    </p>

                    <p className="mt-1 text-[11px] text-[#595957]">
                      <span className="font-bold text-[#760517]">
                        In Words:{' '}
                      </span>
                      {amountToWords(formData.rentMaintenanceAmount)}
                    </p>
                  </>
                )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Lock-in (Months)
              </label>

              <input
                type="number"
                min="0"
                value={formData.lockInMonths ?? ''}
                onChange={(e) =>
                  updateField('lockInMonths', e.target.value)
                }
                placeholder="Enter months"
                className={NUMBER_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Notice (Months)
              </label>

              <input
                type="number"
                min="0"
                value={formData.noticePeriodMonths ?? ''}
                onChange={(e) =>
                  updateField('noticePeriodMonths', e.target.value)
                }
                placeholder="Enter months"
                className={NUMBER_INPUT_CLASS}
              />
            </div>
          </div>
        </>
      )}

      {/* PROPERTY OWNER DETAILS & PHONE VERIFICATION */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#760517]" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#760517]">
              Property Owner Details & Phone Verification
            </h3>
          </div>

          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              isPhoneVerified
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-[#E8DFD1]/80 text-[#595957]'
            }`}
          >
            {isPhoneVerified ? 'Phone Verified' : 'Phone Not Verified'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Full Name <span className="text-[#760517]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.ownerName || ''}
              onChange={(e) => updateField('ownerName', e.target.value)}
              placeholder="e.g. Rajesh Kulkarni"
              className={NUMBER_INPUT_CLASS}
            />
            {stepErrors.ownerName && (
              <p className="mt-1 text-[11px] text-[#760517]">
                {stepErrors.ownerName}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Email Address <span className="text-[#760517]">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.ownerEmail || ''}
              onChange={(e) => updateField('ownerEmail', e.target.value)}
              placeholder="e.g. rajesh.kulkarni@example.com"
              className={NUMBER_INPUT_CLASS}
            />
            {stepErrors.ownerEmail && (
              <p className="mt-1 text-[11px] text-[#760517]">
                {stepErrors.ownerEmail}
              </p>
            )}
          </div>

          {/* Phone Number (OTP Verification) */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Phone Number (OTP Verification){' '}
              <span className="text-[#760517]">*</span>
            </label>
            <div className="flex gap-2">
              <span className="inline-flex shrink-0 items-center rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs font-bold text-[#2B2B2A]">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                value={formData.ownerPhone || ''}
                onChange={(e) => {
                  updateField(
                    'ownerPhone',
                    e.target.value.replace(/\D/g, '')
                  );
                  if (formData.phoneVerified) {
                    updateField('phoneVerified', false);
                  }
                  if (localOwnerError) {
                    setLocalOwnerError('');
                  }
                }}
                placeholder="9876543210"
                className={NUMBER_INPUT_CLASS}
              />
              <button
                type="button"
                onClick={handleSendOtpClick}
                className="shrink-0 rounded-xl border border-[#760517] bg-[#760517] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#5E0412]"
              >
                {otpSent ? 'Resend OTP' : 'Send OTP'}
              </button>
            </div>

            {otpSent && !isPhoneVerified && (
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={formData.ownerOtp || ''}
                  onChange={(e) => {
                    updateField(
                      'ownerOtp',
                      e.target.value.replace(/\D/g, '')
                    );
                    if (localOwnerError) {
                      setLocalOwnerError('');
                    }
                  }}
                  placeholder="Enter 6-digit OTP"
                  className="w-36 rounded-xl border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtpClick}
                  className="rounded-xl border border-[#A57F38] bg-[#A57F38] px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-95"
                >
                  Verify OTP
                </button>
              </div>
            )}

            {phoneErrorMessage && (
              <p className="mt-1 text-[11px] text-[#760517]">
                {phoneErrorMessage}
              </p>
            )}
          </div>

          {/* Alternate Phone Number */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Alternate Phone Number
            </label>
            <div className="flex gap-2">
              <span className="inline-flex shrink-0 items-center rounded-xl border border-[#E8DFD1] bg-white px-3 py-2.5 text-xs font-bold text-[#2B2B2A]">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={formData.alternatePhone || ''}
                onChange={(e) =>
                  updateField(
                    'alternatePhone',
                    e.target.value.replace(/\D/g, '')
                  )
                }
                placeholder="Optional alternate mobile number"
                className={NUMBER_INPUT_CLASS}
              />
            </div>
          </div>
        </div>

        {/* Property Source */}
        <div className="mt-4">
          <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
            Property Source <span className="text-[#760517]">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {PROPERTY_SOURCES.map((source) => {
              const active = formData.propertySource === source;
              return (
                <button
                  key={source}
                  type="button"
                  onClick={() => updateField('propertySource', source)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-[#760517] bg-[#760517] text-white'
                      : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
                  }`}
                >
                  {source}
                </button>
              );
            })}
          </div>
          {stepErrors.propertySource && (
            <p className="mt-1 text-[11px] text-[#760517]">
              {stepErrors.propertySource}
            </p>
          )}
        </div>
      </div>

      {/* SUBMISSION SUMMARY (SENT TO ADMIN PANEL) */}
      <div className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
        <div className="mb-3 flex items-center gap-2 border-b border-[#E8DFD1] pb-2.5">
          <FileCheck2 className="h-4 w-4 text-[#A57F38]" />
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2A]">
            Submission Summary (Sent to Admin Panel)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E8DFD1]/80 bg-[#FAF7F2]/60 p-3">
            <span className="block text-[11px] font-semibold text-[#595957]">
              Property
            </span>
            <p className="mt-1 font-bold text-[#2B2B2A]">
              {propertySummaryText || 'Not specified'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E8DFD1]/80 bg-[#FAF7F2]/60 p-3">
            <span className="block text-[11px] font-semibold text-[#595957]">
              Location
            </span>
            <p className="mt-1 font-bold text-[#2B2B2A]">
              {locationSummaryText || 'Not specified'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E8DFD1]/80 bg-[#FAF7F2]/60 p-3">
            <span className="block text-[11px] font-semibold text-[#595957]">
              {isSale ? 'Expected Price' : 'Monthly Rent'}
            </span>
            <p className="mt-1 font-bold text-[#760517]">
              {primaryPriceValue > 0
                ? formatCurrency
                  ? formatCurrency(primaryPriceValue)
                  : `₹${formatIndianAmount(primaryPriceValue)}`
                : 'Not specified'}
            </p>
            {isSale && pricePerSqFt > 0 && (
              <p className="mt-0.5 text-[11px] font-semibold text-[#A57F38]">
                ₹{pricePerSqFt.toLocaleString('en-IN')}/
                {formData.areaUnit || 'sq. ft.'}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-[#E8DFD1]/80 bg-[#FAF7F2]/60 p-3">
            <span className="block text-[11px] font-semibold text-[#595957]">
              Owner & Media
            </span>
            <p className="mt-1 font-bold text-[#2B2B2A]">
              {ownerComplete ? 'Owner Ready' : 'Owner Pending'} • {photoCount}
              /7 Photos
            </p>
            <p
              className={`mt-0.5 text-[11px] font-semibold ${
                isPhoneVerified ? 'text-emerald-700' : 'text-[#760517]'
              }`}
            >
              {isPhoneVerified ? 'Phone Verified' : 'Phone Not Verified'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}