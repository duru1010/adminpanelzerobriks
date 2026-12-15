
import React, { useState, useRef, useEffect } from 'react';
import { IndianRupee, ChevronDown, Check } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatters';

const NUMBER_INPUT_CLASS =
  'w-full min-w-0 rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]';

const AMOUNT_TEXT_CLASS =
  'mt-1 block text-[11px] leading-relaxed text-[#A57F38]';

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
  stepErrors,
  updateField,
  pricePerSqFt,
  loanSummary,
}) {
  const isSale = formData.listingType === 'For Sale';

  const safeLoanSummary = loanSummary || {
    emi: 0,
    totalInterest: 0,
    totalPayable: 0,
  };

  return (
    <div className="space-y-6">

      {isSale ? (
        <>
          {/* SALE PRICING */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <AmountInput
              label="Expected Price (INR)"
              value={formData.expectedPrice}
              onChange={(value) =>
                updateField('expectedPrice', value)
              }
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
              Price per {formData.areaUnit}: ₹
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

          {/* HOME LOAN AND EMI */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-[#760517]" />

                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#760517]">
                  Home Loan & EMI Builder
                </h3>
              </div>

              <span className="rounded-full bg-[#760517] px-3 py-1 text-xs font-bold text-white">
                EMI: {formatCurrency(safeLoanSummary.emi)}/mo
              </span>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              {/* Loan Amount */}
              <AmountInput
                label="Loan Amount (INR)"
                value={formData.loanAmount}
                onChange={(value) =>
                  updateField('loanAmount', value)
                }
                placeholder="Enter loan amount"
              />

              {/* Interest Rate */}
              <div>
                <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                  Interest Rate (% p.a.)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={formData.loanInterestRate ?? ''}
                  onChange={(e) =>
                    updateField('loanInterestRate', e.target.value)
                  }
                  className={NUMBER_INPUT_CLASS}
                  placeholder="e.g. 8.5"
                />
              </div>

              {/* Tenure */}
              <div>
                <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                  Tenure (Years)
                </label>

                <input
                  type="number"
                  min="0"
                  value={formData.loanTenureYears ?? ''}
                  onChange={(e) =>
                    updateField('loanTenureYears', e.target.value)
                  }
                  className={NUMBER_INPUT_CLASS}
                  placeholder="e.g. 20"
                />
              </div>

            </div>

            {/* Loan Summary */}
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#E8DFD1] pt-3 text-xs sm:grid-cols-2">

              <div>
                <span className="text-[#595957]">
                  Total Interest:{' '}
                </span>

                <span className="font-bold text-[#2B2B2A]">
                  {formatCurrency(safeLoanSummary.totalInterest)}
                </span>

                {safeLoanSummary.totalInterest > 0 && (
                  <p className="mt-1 text-[11px] text-[#595957]">
                    {amountToWords(
                      Math.round(safeLoanSummary.totalInterest)
                    )}
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <span className="text-[#595957]">
                  Total Payable:{' '}
                </span>

                <span className="font-bold text-[#760517]">
                  {formatCurrency(safeLoanSummary.totalPayable)}
                </span>

                {safeLoanSummary.totalPayable > 0 && (
                  <p className="mt-1 text-[11px] text-[#595957]">
                    {amountToWords(
                      Math.round(safeLoanSummary.totalPayable)
                    )}
                  </p>
                )}
              </div>

            </div>
          </div>
        </>
      ) : (
        <>
          {/* RENTAL PRICING DETAILS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Monthly Rent */}
            <AmountInput
              label="Monthly Rent (INR)"
              value={formData.monthlyRent}
              onChange={(value) =>
                updateField('monthlyRent', value)
              }
              required
              error={stepErrors.monthlyRent}
              placeholder="e.g. 25,000"
              suffix=" / month"
            />

            {/* Security Deposit */}
            <AmountInput
              label="Security Deposit (INR)"
              value={formData.securityDepositAmount}
              onChange={(value) =>
                updateField('securityDepositAmount', value)
              }
              placeholder="e.g. 1,00,000"
            />

            {/* Maintenance Type and Amount */}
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
                  value={formatIndianAmount(
                    formData.rentMaintenanceAmount
                  )}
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
                      {formatIndianAmount(
                        formData.rentMaintenanceAmount
                      )}
                    </p>

                    <p className="mt-1 text-[11px] text-[#595957]">
                      <span className="font-bold text-[#760517]">
                        In Words:{' '}
                      </span>
                      {amountToWords(
                        formData.rentMaintenanceAmount
                      )}
                    </p>
                  </>
                )}
            </div>

            {/* Lock-in Months */}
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

            {/* Notice Period */}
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

    </div>
  );
}
