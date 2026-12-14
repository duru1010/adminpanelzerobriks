import React from 'react';
import { X, CheckCircle2, XCircle, Send, Lock } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import StatusBadge from '../common/StatusBadge';

export default function PropertyInspectorModal({
  record,
  permissions,
  onClose,
  onUpdateStatus,
}) {
  if (!record) return null;

  const canVerify = permissions.verifyProperty === 'Yes';
  const canPublish = permissions.publishProperty === 'Yes';
  const isSale = record.listingType === 'For Sale';
  const photoEntries = Object.entries(record.photos || {});

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] bg-[#FFFDF9] px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#760517]">{record.id}</span>
              <StatusBadge status={record.listingStatus} />
              <StatusBadge status={record.verificationStatus} />
              <StatusBadge status={record.availabilityStatus} />
            </div>
            <h3 className="mt-1 text-lg font-extrabold text-[#2B2B2A]">
              {record.resolvedConfiguration} • {record.projectName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E8DFD1] p-2 text-[#595957] hover:bg-[#FAF7F2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Admin Workflow Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFD1] bg-[#FAF7F2] px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {canVerify ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(record.id, { verificationStatus: 'Verified' }, 'Verified Property')
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Mark Verified</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(
                      record.id,
                      { verificationStatus: 'Rejected', listingStatus: 'Inactive' },
                      'Rejected Property'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-[#760517] hover:bg-rose-100"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  <span>Reject</span>
                </button>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#595957]">
                <Lock className="h-3.5 w-3.5" />
                Verification restricted for current role
              </span>
            )}

            {canPublish && (
              <button
                type="button"
                onClick={() =>
                  onUpdateStatus(
                    record.id,
                    {
                      listingStatus: record.listingStatus === 'Live' ? 'Inactive' : 'Live',
                      verificationStatus:
                        record.listingStatus !== 'Live' ? 'Verified' : record.verificationStatus,
                    },
                    record.listingStatus === 'Live' ? 'Unpublished Listing' : 'Published Live'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#760517] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#5A0311]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{record.listingStatus === 'Live' ? 'Unpublish' : 'Approve & Publish Live'}</span>
              </button>
            )}
          </div>

          <select
            value={record.availabilityStatus}
            onChange={(e) =>
              onUpdateStatus(
                record.id,
                { availabilityStatus: e.target.value },
                `Changed Availability to ${e.target.value}`
              )
            }
            className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-bold text-[#2B2B2A]"
          >
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
            <option value="Rented">Rented</option>
          </select>
        </div>

        {/* Full 5-Step Collected Data */}
        <div className="space-y-5 p-6 text-xs">
          {/* Step 1 */}
          <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              1. Property Details & Location
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="text-[#595957]">Listing Type</p>
                <p className="font-bold">{record.listingType}</p>
              </div>
              <div>
                <p className="text-[#595957]">Category / Sub-Type</p>
                <p className="font-bold">
                  {record.propertyCategory} • {record.propertySubType}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Locality & City</p>
                <p className="font-bold">
                  {record.locality}, {record.city} {record.pinCode ? `(${record.pinCode})` : ''}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Floor / Wing</p>
                <p className="font-bold">
                  Floor {record.floorNumber}/{record.totalFloors} • {record.wingName || '—'}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-4">
                <p className="text-[#595957]">Address & Landmark</p>
                <p className="font-semibold">
                  {record.propertyAddress || '—'} {record.nearLandmark ? `(Near ${record.nearLandmark})` : ''}
                </p>
              </div>
            </div>
          </section>

          {/* Step 2 */}
          <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              2. Configuration & Specifications
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="text-[#595957]">Configuration</p>
                <p className="font-bold">{record.resolvedConfiguration}</p>
              </div>
              <div>
                <p className="text-[#595957]">Carpet / Built-up / Super</p>
                <p className="font-bold">
                  {record.carpetArea} / {record.builtUpArea || '—'} / {record.superBuiltUpArea || '—'}{' '}
                  {record.areaUnit}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Rooms</p>
                <p className="font-bold">
                  {record.bedrooms} Bed • {record.bathrooms} Bath • {record.balconies} Balc
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Furnishing & Facing</p>
                <p className="font-bold">
                  {record.furnishingStatus} • {record.entranceFacing}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Age & Available From</p>
                <p className="font-bold">
                  {record.propertyAge} • {record.availableFrom}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Parking</p>
                <p className="font-bold">
                  {record.coveredCarParking} Car • {record.coveredBikeParking} Bike •{' '}
                  {record.evCharging ? 'EV Ready' : 'No EV'}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-[#595957]">Furnishing Items</p>
                <p className="font-semibold">
                  {(record.furnishingItems || []).join(', ') || 'None'}
                </p>
              </div>
            </div>
          </section>

          {/* Step 3 */}
          <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              3. Pricing & Loan Builder
            </h4>
            {isSale ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-[#595957]">Expected Price</p>
                  <p className="font-extrabold text-[#760517]">
                    {formatCurrency(record.expectedPrice)}{' '}
                    {record.priceNegotiable ? '(Negotiable)' : ''}
                  </p>
                </div>
                <div>
                  <p className="text-[#595957]">Price / Sq.Ft</p>
                  <p className="font-bold">
                    ₹{(record.pricePerSqFt || 0).toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-[#595957]">Maintenance</p>
                  <p className="font-bold">
                    {formatCurrency(record.maintenanceAmount)} / {record.maintenanceFrequency}
                  </p>
                </div>
                <div>
                  <p className="text-[#595957]">Est. EMI</p>
                  <p className="font-bold">
                    {formatCurrency(record.loanSummary?.emi || 0)}/mo
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-[#595957]">Monthly Rent</p>
                  <p className="font-extrabold text-[#760517]">
                    {formatCurrency(record.monthlyRent)}/mo
                  </p>
                </div>
                <div>
                  <p className="text-[#595957]">Security Deposit</p>
                  <p className="font-bold">{formatCurrency(record.securityDepositAmount)}</p>
                </div>
                <div>
                  <p className="text-[#595957]">Maintenance</p>
                  <p className="font-bold">
                    {record.rentMaintenanceType} ({formatCurrency(record.rentMaintenanceAmount)})
                  </p>
                </div>
                <div>
                  <p className="text-[#595957]">Lock-in / Notice</p>
                  <p className="font-bold">
                    {record.lockInMonths}m / {record.noticePeriodMonths}m
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Step 4 */}
          <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              4. Amenities & Insights
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="text-[#595957]">Power & Water</p>
                <p className="font-bold">
                  {record.powerBackup} • {record.waterSupply}
                </p>
              </div>
              <div>
                <p className="text-[#595957]">WFH Score</p>
                <p className="font-bold text-emerald-700">{record.wfhScore}/100</p>
              </div>
              <div>
                <p className="text-[#595957]">Walk Times (mins)</p>
                <p className="font-semibold">
                  Metro {record.walkMetroMins}m • Grocery {record.walkGroceryMins}m • Hospital{' '}
                  {record.walkHospitalMins}m
                </p>
              </div>
              <div>
                <p className="text-[#595957]">Pet Policy</p>
                <p className="font-bold">{(record.petPolicy || []).join(', ')}</p>
              </div>
              <div className="col-span-2 sm:col-span-4">
                <p className="text-[#595957]">Security & Lifestyle</p>
                <p className="font-semibold">
                  {[...(record.securityFeatures || []), ...(record.lifestyleFeatures || [])].join(
                    ' • '
                  ) || 'None'}
                </p>
              </div>
              {record.ownerPersonalNote && (
                <div className="col-span-2 sm:col-span-4">
                  <p className="text-[#595957]">Owner Highlight Note</p>
                  <p className="italic text-[#2B2B2A]">“{record.ownerPersonalNote}”</p>
                </div>
              )}
            </div>
          </section>

          {/* Step 5 */}
          <section className="rounded-2xl border border-[#E8DFD1] bg-white p-4">
            <h4 className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#A57F38]">
              5. Media ({photoEntries.length} Photos)
            </h4>
            {photoEntries.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {photoEntries.map(([key, photo]) => (
                  <div key={key} className="overflow-hidden rounded-xl border border-[#E8DFD1]">
                    <img src={photo.url} alt={key} className="h-24 w-full object-cover" />
                    <p className="truncate bg-[#FAF7F2] px-2 py-1 text-[10px] font-semibold text-[#595957]">
                      {key}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[#595957]">No photos uploaded with this submission.</p>
            )}
            {record.videoTourUrl && (
              <p className="mt-2 text-[#760517]">
                Video Tour:{' '}
                <a
                  href={record.videoTourUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {record.videoTourUrl}
                </a>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
