import { useState, useEffect, useMemo } from "react";

export const useFilter = (data = []) => {
  const [filters, setFilters] = useState({
    name: "",
    place: "",
    phone: "",
    showAll: true,
  });

  const [filteredData, setFilteredData] = useState(data);

  const uniquePlaces = useMemo(() => {
    if (!data || data.length === 0) return [];

    const allPlaces = data.map((item) => item.place).filter(Boolean);

    const uniqueArray = allPlaces.reduce((acc, current) => {
      if (acc.indexOf(current) === -1) {
        acc.push(current);
      }
      return acc;
    }, []);

    return uniqueArray.sort();
  }, [data]);

  const applyFilters = useMemo(() => {
    if (!data || data.length === 0) return [];

    return data.filter((item) => {
      if (
        filters.name &&
        !item.name.toLowerCase().includes(filters.name.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.place &&
        !item.place.toLowerCase().includes(filters.place.toLowerCase())
      ) {
        return false;
      }

      if (filters.phone && !item.phone.includes(filters.phone)) {
        return false;
      }

      return true;
    });
  }, [data, filters]);

  useEffect(() => {
    setFilteredData(applyFilters);
  }, [applyFilters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      showAll: false,
    }));
  };

  const clearFilters = () => {
    setFilters({
      name: "",
      place: "",
      phone: "",
      showAll: true,
    });
  };

  const hasActiveFilters = useMemo(() => {
    return filters.name || filters.place || filters.phone;
  }, [filters]);

  const filterSummary = useMemo(() => {
    const total = data ? data.length : 0;
    const filtered = filteredData.length;
    return { total, filtered, hasFilters: hasActiveFilters };
  }, [data, filteredData, hasActiveFilters]);

  return {
    filters,
    updateFilter,
    clearFilters,
    filteredData,
    uniquePlaces,
    filterSummary,
    hasActiveFilters,
  };
};
