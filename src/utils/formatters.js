export const formatCurrency = (val) => {
  const num = Number(val);
  if (!num || Number.isNaN(num)) return '₹0';
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} Lac`;
  return `₹${num.toLocaleString('en-IN')}`;
};

export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Live':
    case 'Verified':
    case 'Available':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Pending':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Inactive':
    case 'Rejected':
    case 'Rented':
    case 'Sold':
      return 'bg-rose-50 text-[#760517] border-rose-200';
    default:
      return 'bg-[#FAF7F2] text-[#595957] border-[#E8DFD1]';
  }
};

export const exportListingsToCsv = (records) => {
  const headers = [
    'Property ID',
    'Submitted At',
    'Listing Type',
    'Category',
    'Sub-Type',
    'Project Name',
    'Locality',
    'City',
    'PIN Code',
    'Configuration',
    'Carpet Area',
    'Area Unit',
    'Price / Rent (INR)',
    'Price Per SqFt',
    'Listing Status',
    'Verification',
    'Availability',
    'Photos Count',
  ];

  const rows = records.map((r) => [
    r.id,
    r.submittedAtLabel || r.submittedAt || '',
    r.listingType,
    r.propertyCategory,
    r.propertySubType,
    r.projectName,
    r.locality,
    r.city,
    r.pinCode,
    r.resolvedConfiguration || r.configuration,
    r.carpetArea,
    r.areaUnit,
    r.primaryPriceNumeric,
    r.pricePerSqFt || 0,
    r.listingStatus,
    r.verificationStatus,
    r.availabilityStatus,
    Object.keys(r.photos || {}).length,
  ]);

  const escapeCell = (cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`;
  const csvContent = [headers, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `ZEROBRIKS_Collected_Properties_${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
};
