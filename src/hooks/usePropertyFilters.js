import { useState, useMemo } from 'react';

export function usePropertyFilters(listings) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [listingTypeFilter, setListingTypeFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'submittedAt', direction: 'desc' });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const filteredAndSortedListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = listings.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.listingStatus === statusFilter;
      const matchesType = listingTypeFilter === 'All' || item.listingType === listingTypeFilter;
      if (!matchesStatus || !matchesType) return false;
      if (!query) return true;

      return (
        String(item.id || '').toLowerCase().includes(query) ||
        String(item.projectName || '').toLowerCase().includes(query) ||
        String(item.locality || '').toLowerCase().includes(query) ||
        String(item.city || '').toLowerCase().includes(query) ||
        String(item.propertySubType || '').toLowerCase().includes(query) ||
        String(item.resolvedConfiguration || '').toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      let valA;
      let valB;

      switch (sortConfig.key) {
        case 'id':
          valA = a.id;
          valB = b.id;
          break;
        case 'projectName':
          valA = (a.projectName || '').toLowerCase();
          valB = (b.projectName || '').toLowerCase();
          break;
        case 'city':
          valA = `${a.city || ''} ${a.locality || ''}`.toLowerCase();
          valB = `${b.city || ''} ${b.locality || ''}`.toLowerCase();
          break;
        case 'carpetArea':
          valA = Number(a.carpetArea) || 0;
          valB = Number(b.carpetArea) || 0;
          break;
        case 'price':
          valA = Number(a.primaryPriceNumeric) || 0;
          valB = Number(b.primaryPriceNumeric) || 0;
          break;
        case 'listingStatus':
          valA = a.listingStatus;
          valB = b.listingStatus;
          break;
        case 'submittedAt':
        default:
          valA = new Date(a.submittedAt).getTime();
          valB = new Date(b.submittedAt).getTime();
          break;
      }

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [listings, searchQuery, statusFilter, listingTypeFilter, sortConfig]);

  return {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    listingTypeFilter,
    setListingTypeFilter,
    sortConfig,
    handleSort,
    filteredAndSortedListings,
  };
}
