import React from 'react';
import { SUB_TYPES_BY_CATEGORY } from '../../../constants/portalOptions';

export default function Step1DetailsLocation({ formData, stepErrors, updateField }) {
  const subTypes = SUB_TYPES_BY_CATEGORY[formData.propertyCategory] || [];

  const handleCategoryChange = (category) => {
    updateField('propertyCategory', category);
    const nextSubTypes = SUB_TYPES_BY_CATEGORY[category] || [];
    if (nextSubTypes.length > 0 && !nextSubTypes.includes(formData.propertySubType)) {
      updateField('propertySubType', nextSubTypes[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] px-4 py-3">
        <span className="text-xs font-semibold text-[#595957]">Listing Mode</span>
        <span className="text-xs font-bold text-[#760517]">
          {formData.listingType} • {formData.propertySubType}
        </span>
      </div>

      {/* Listing Type */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Listing Type <span className="text-[#760517]">*</span>
        </label>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {['For Sale', 'For Rent / Lease', 'PG or Co-living'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => updateField('listingType', type)}
              className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${
                formData.listingType === type
                  ? 'border-[#760517] bg-[#760517] text-white shadow-sm'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Property Category */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Property Category <span className="text-[#760517]">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {Object.keys(SUB_TYPES_BY_CATEGORY).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                formData.propertyCategory === category
                  ? 'border-[#760517] bg-[#760517]/10 text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Property Sub-Type */}
      <div>
        <label className="mb-2 block text-xs font-bold text-[#2B2B2A]">
          Property Sub-Type <span className="text-[#760517]">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {subTypes.map((subType) => (
            <button
              key={subType}
              type="button"
              onClick={() => updateField('propertySubType', subType)}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                formData.propertySubType === subType
                  ? 'border-[#A57F38] bg-[#A57F38]/15 font-bold text-[#760517]'
                  : 'border-[#E8DFD1] bg-white text-[#595957] hover:border-[#A57F38]'
              }`}
            >
              {subType}
            </button>
          ))}
        </div>
      </div>

      {/* Address & Location */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Project / Society / Building Name <span className="text-[#760517]">*</span>
          </label>
          <input
            type="text"
            value={formData.projectName}
            onChange={(e) => updateField('projectName', e.target.value)}
            placeholder="e.g. Lodha Belmondo / Blue Ridge"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
          {stepErrors.projectName && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">{stepErrors.projectName}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Locality / Sector <span className="text-[#760517]">*</span>
          </label>
          <input
            type="text"
            value={formData.locality}
            onChange={(e) => updateField('locality', e.target.value)}
            placeholder="e.g. Baner, Koregaon Park, Kharadi"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
          {stepErrors.locality && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">{stepErrors.locality}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
            Property Address
          </label>
          <input
            type="text"
            value={formData.propertyAddress}
            onChange={(e) => updateField('propertyAddress', e.target.value)}
            placeholder="Flat / House No., Street, Phase"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
          {stepErrors.propertyAddress && (
            <p className="mt-1 text-[11px] font-medium text-[#760517]">
              {stepErrors.propertyAddress}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">City</label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="e.g. Pune"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Near Landmark</label>
          <input
            type="text"
            value={formData.nearLandmark}
            onChange={(e) => updateField('nearLandmark', e.target.value)}
            placeholder="e.g. Near Balewadi High Street"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">PIN Code</label>
          <input
            type="text"
            maxLength={6}
            value={formData.pinCode}
            onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 411045"
            className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
        </div>
      </div>

      {/* Floor & Building Details */}
      <div className="border-t border-[#E8DFD1] pt-5">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#A57F38]">
          Floor & Building Details
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">Property Floor</label>
            <input
              type="text"
              value={formData.floorNumber}
              onChange={(e) => updateField('floorNumber', e.target.value)}
              placeholder="e.g. 7"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
              Total Floors in Building
            </label>
            <input
              type="text"
              value={formData.totalFloors}
              onChange={(e) => updateField('totalFloors', e.target.value)}
              placeholder="e.g. 14"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2B2B2A]">
             Flat / Wing / Tower Name
            </label>
            <input
              type="text"
              value={formData.wingName}
              onChange={(e) => updateField('wingName', e.target.value)}
              placeholder="e.g. Tower B"
              className="w-full rounded-xl border border-[#E8DFD1] bg-white px-3.5 py-2.5 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
