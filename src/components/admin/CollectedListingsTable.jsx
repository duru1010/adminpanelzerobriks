import React from 'react';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Trash2,
  Building2,
} from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import StatusBadge from '../common/StatusBadge';

export default function CollectedListingsTable({
  listings,
  totalCount,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  listingTypeFilter,
  setListingTypeFilter,
  sortConfig,
  onSort,
  onInspect,
  onRequestDelete,
  onGoToForm,
  canDelete,
}) {
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-[#760517]" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-[#760517]" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#595957]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID, Project, Locality, City, or Config..."
            className="w-full rounded-xl border border-[#E8DFD1] bg-white py-2.5 pl-10 pr-4 text-xs text-[#2B2B2A] outline-none focus:border-[#760517]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] p-1">
            {['All', 'Live', 'Pending', 'Inactive'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  statusFilter === status
                    ? 'bg-[#760517] text-white shadow-sm'
                    : 'text-[#595957] hover:text-[#760517]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <select
            value={listingTypeFilter}
            onChange={(e) => setListingTypeFilter(e.target.value)}
            className="rounded-xl border border-[#E8DFD1] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2A] outline-none focus:border-[#760517]"
          >
            <option value="All">All Listing Types</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent / Lease">For Rent / Lease</option>
            <option value="PG or Co-living">PG or Co-living</option>
          </select>
        </div>
      </div>

      {/* Empty State or Table */}
      {totalCount === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E8DFD1] bg-[#FFFDF9] p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#760517]/10 text-[#760517]">
            <Building2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base font-extrabold text-[#760517]">
            No Property Submissions Collected Yet
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#595957]">
            This Admin Panel displays only real property listings submitted through the 5-step
            ZEROBRIKS form—zero dummy data. Fill out and submit the form to inspect records here.
          </p>
          <button
            type="button"
            onClick={onGoToForm}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#760517] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#5A0311]"
          >
            Go to 5-Step Listing Form
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E8DFD1] bg-[#FFFDF9] shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E8DFD1] text-left">
              <thead className="bg-[#FAF7F2]">
                <tr className="text-[11px] font-bold uppercase tracking-wider text-[#595957]">
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('id')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      ID {renderSortIcon('id')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('projectName')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Property & Config {renderSortIcon('projectName')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('city')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Location {renderSortIcon('city')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('carpetArea')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Area {renderSortIcon('carpetArea')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('price')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Price / Rent {renderSortIcon('price')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('listingStatus')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Status {renderSortIcon('listingStatus')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onSort('submittedAt')}
                      className="inline-flex items-center gap-1 hover:text-[#760517]"
                    >
                      Submitted {renderSortIcon('submittedAt')}
                    </button>
                  </th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8DFD1] text-xs">
                {listings.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-[#595957]">
                      No collected listings match your current search or filters.
                    </td>
                  </tr>
                ) : (
                  listings.map((item) => (
                    <tr key={item.id} className="transition hover:bg-[#FAF7F2]/70">
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] font-bold text-[#760517]">
                        {item.id}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#2B2B2A]">{item.projectName}</p>
                        <p className="text-[11px] text-[#595957]">
                          {item.resolvedConfiguration} • {item.propertySubType} ({item.listingType})
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-[#2B2B2A]">{item.locality}</p>
                        <p className="text-[11px] text-[#595957]">
                          {item.city} {item.pinCode ? `- ${item.pinCode}` : ''}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-[#2B2B2A]">
                        {item.carpetArea} {item.areaUnit}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <p className="font-extrabold text-[#760517]">
                          {formatCurrency(item.primaryPriceNumeric)}
                        </p>
                        {item.listingType === 'For Sale' && item.pricePerSqFt > 0 && (
                          <p className="text-[10px] text-[#595957]">
                            ₹{item.pricePerSqFt.toLocaleString('en-IN')}/sq.ft
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-col gap-1">
                          <StatusBadge status={item.listingStatus} />
                          <StatusBadge status={item.verificationStatus} />
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-[#595957]">
                        {item.submittedAtLabel}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onInspect(item.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E8DFD1] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#760517] hover:border-[#760517]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Inspect</span>
                          </button>

                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => onRequestDelete(item.id)}
                              className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-[#760517] hover:bg-rose-100"
                              title="Delete Record"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
