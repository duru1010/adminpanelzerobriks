import React from 'react';
import { IndianRupee } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatters';

export default function Step3PricingLoan({
  formData,
  stepErrors,
  updateField,
  pricePerSqFt,
  loanSummary,
}) {
  const isSale = formData.listingType === 'For Sale';

  return (
    <div className="space-y-6">
      {isSale ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Expected Price (INR) <span className="text-[#760517]">*</span>
              </label>
              <input
                type="number"
                value={formData.expectedPrice}
                onChange={(e) => updateField('expectedPrice', e.target.value)}
                placeholder="e.g. 14500000"
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
              />
              <p className="mt-1 text-[11px] font-semibold text-[#A57F38]">
                Formatted: {formatCurrency(formData.expectedPrice)}
                {pricePerSqFt > 0
                  ? ` • ₹${pricePerSqFt.toLocaleString('en-IN')} / ${formData.areaUnit}`
                  : ''}
              </p>
              {stepErrors.expectedPrice && (
                <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.expectedPrice}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Society Maintenance Charges (INR)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={formData.maintenanceAmount}
                  onChange={(e) => updateField('maintenanceAmount', e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
                />
                <select
                  value={formData.maintenanceFrequency}
                  onChange={(e) => updateField('maintenanceFrequency', e.target.value)}
                  className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs"
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Annually">Annually</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={formData.priceNegotiable}
                onChange={(e) => updateField('priceNegotiable', e.target.checked)}
                className="h-4 w-4 accent-[#760517]"
              />
              Price Negotiable
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={formData.clubMembershipIncluded}
                onChange={(e) => updateField('clubMembershipIncluded', e.target.checked)}
                className="h-4 w-4 accent-[#760517]"
              />
              Club Membership Included
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#2B2B2A]">
              <input
                type="checkbox"
                checked={formData.parkingChargesIncluded}
                onChange={(e) => updateField('parkingChargesIncluded', e.target.checked)}
                className="h-4 w-4 accent-[#760517]"
              />
              Parking Charges Included
            </label>
          </div>

          {/* Loan & EMI Builder */}
          <div className="rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-[#760517]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#760517]">
                  Home Loan & EMI Builder
                </h3>
              </div>
              <span className="rounded-full bg-[#760517] px-3 py-1 text-xs font-bold text-white">
                EMI: {formatCurrency(loanSummary.emi)}/mo
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                  Loan Amount (INR)
                </label>
                <input
                  type="number"
                  value={formData.loanAmount}
                  onChange={(e) => updateField('loanAmount', e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
                />
                <p className="mt-1 text-[11px] text-[#595957]">
                  {formatCurrency(formData.loanAmount)}
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                  Interest Rate (% p.a.)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.loanInterestRate}
                  onChange={(e) => updateField('loanInterestRate', e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#2B2B2A]">
                  Tenure (Years)
                </label>
                <input
                  type="number"
                  value={formData.loanTenureYears}
                  onChange={(e) => updateField('loanTenureYears', e.target.value)}
                  className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E8DFD1] pt-3 text-xs">
              <div>
                <span className="text-[#595957]">Total Interest: </span>
                <span className="font-bold text-[#2B2B2A]">
                  {formatCurrency(loanSummary.totalInterest)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[#595957]">Total Payable: </span>
                <span className="font-bold text-[#760517]">
                  {formatCurrency(loanSummary.totalPayable)}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Monthly Rent (INR) <span className="text-[#760517]">*</span>
            </label>
            <input
              type="number"
              value={formData.monthlyRent}
              onChange={(e) => updateField('monthlyRent', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
            <p className="mt-1 text-[11px] font-semibold text-[#A57F38]">
              {formatCurrency(formData.monthlyRent)} / month
            </p>
            {stepErrors.monthlyRent && (
              <p className="mt-1 text-[11px] text-[#760517]">{stepErrors.monthlyRent}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Security Deposit (INR)
            </label>
            <input
              type="number"
              value={formData.securityDepositAmount}
              onChange={(e) => updateField('securityDepositAmount', e.target.value)}
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Maintenance Type & Amount
            </label>
            <div className="flex gap-2">
              <select
                value={formData.rentMaintenanceType}
                onChange={(e) => updateField('rentMaintenanceType', e.target.value)}
                className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs"
              >
                <option value="Included">Included</option>
                <option value="Extra">Extra</option>
              </select>
              <input
                type="number"
                value={formData.rentMaintenanceAmount}
                onChange={(e) => updateField('rentMaintenanceAmount', e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Lock-in (Months)
              </label>
              <input
                type="number"
                value={formData.lockInMonths}
                onChange={(e) => updateField('lockInMonths', e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
                Notice (Months)
              </label>
              <input
                type="number"
                value={formData.noticePeriodMonths}
                onChange={(e) => updateField('noticePeriodMonths', e.target.value)}
                className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs outline-none focus:border-[#760517]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
