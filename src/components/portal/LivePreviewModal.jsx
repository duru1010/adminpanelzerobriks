import React from 'react';
import { X, MapPin, Compass, Wifi, Car, IndianRupee } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function LivePreviewModal({
  isOpen,
  onClose,
  formData,
  resolvedConfiguration,
  wfhScore,
  pricePerSqFt,
  loanSummary,
}) {
  if (!isOpen) return null;

  const photoKeys = Object.keys(formData.photos || {});
  const coverPhoto = photoKeys.length > 0 ? formData.photos[photoKeys[0]]?.url : null;
  const isSale = formData.listingType === 'For Sale';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#A57F38]">
              Buyer / Tenant View
            </span>
            <h3 className="text-base font-extrabold text-[#760517]">Live Listing Preview</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {coverPhoto ? (
            <img
              src={coverPhoto}
              alt="Property cover"
              className="h-56 w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="flex h-44 w-full items-center justify-center rounded-2xl border border-dashed border-[#E8DFD1] bg-[#FAF7F2] text-xs font-medium text-[#595957]">
              No cover photo uploaded yet (Step 5)
            </div>
          )}

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#760517] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {formData.listingType}
                </span>
                <span className="rounded-full bg-[#A57F38]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#A57F38]">
                  {formData.propertySubType}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Zero Brokerage
                </span>
              </div>
              <h4 className="mt-2 text-xl font-extrabold text-[#2B2B2A]">
                {resolvedConfiguration} • {formData.projectName || 'Project Name Pending'}
              </h4>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#595957]">
                <MapPin className="h-3.5 w-3.5 text-[#760517]" />
                {formData.locality || 'Locality'}, {formData.city}
                {formData.pinCode ? ` - ${formData.pinCode}` : ''}
              </p>
            </div>

            <div className="rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3 text-right">
              <p className="text-[11px] font-medium text-[#595957]">
                {isSale ? 'Expected Price' : 'Monthly Rent'}
              </p>
              <p className="text-xl font-extrabold text-[#760517]">
                {formatCurrency(isSale ? formData.expectedPrice : formData.monthlyRent)}
              </p>
              {isSale && pricePerSqFt > 0 && (
                <p className="text-[11px] text-[#595957]">
                  ₹{pricePerSqFt.toLocaleString('en-IN')} / {formData.areaUnit}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#E8DFD1] bg-white p-3">
              <p className="text-[10px] font-semibold uppercase text-[#595957]">Carpet Area</p>
              <p className="mt-0.5 text-sm font-bold text-[#2B2B2A]">
                {formData.carpetArea || '—'} {formData.areaUnit}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8DFD1] bg-white p-3">
              <p className="text-[10px] font-semibold uppercase text-[#595957]">Floor</p>
              <p className="mt-0.5 text-sm font-bold text-[#2B2B2A]">
                {formData.floorNumber || '—'} / {formData.totalFloors || '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8DFD1] bg-white p-3">
              <p className="text-[10px] font-semibold uppercase text-[#595957]">Facing</p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#2B2B2A]">
                <Compass className="h-3.5 w-3.5 text-[#A57F38]" />
                {formData.entranceFacing}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8DFD1] bg-white p-3">
              <p className="text-[10px] font-semibold uppercase text-[#595957]">WFH Score</p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-emerald-700">
                <Wifi className="h-3.5 w-3.5" />
                {wfhScore}/100
              </p>
            </div>
          </div>

          {isSale && loanSummary?.emi > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#595957]">
                <IndianRupee className="h-4 w-4 text-[#760517]" />
                Estimated Home Loan EMI ({formData.loanInterestRate}% • {formData.loanTenureYears} yrs)
              </span>
              <span className="text-sm font-extrabold text-[#760517]">
                {formatCurrency(loanSummary.emi)}/mo
              </span>
            </div>
          )}

          {formData.ownerPersonalNote && (
            <div className="rounded-xl border border-[#E8DFD1] bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#A57F38]">
                Owner’s Highlight Note
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#595957]">
                “{formData.ownerPersonalNote}”
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[#E8DFD1] pt-3 text-xs text-[#595957]">
            <span className="flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 text-[#760517]" />
              {formData.coveredCarParking} Covered Car • {formData.coveredBikeParking} Bike
            </span>
            <span>{photoKeys.length} Photos Uploaded</span>
          </div>
        </div>
      </div>
    </div>
  );
}
