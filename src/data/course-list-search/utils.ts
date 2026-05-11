import type { Aggregations, DataTableFilter } from './types';

/**
 * Checks if a value is valid.
 */
const isValidValue = (
  value: string | undefined | null | '',
): boolean => value !== undefined && value !== null && value !== '';

/**
 * Appends filters to the FormData object for backend requests.
 */
export const addFiltersToFormData = (
  formData: FormData,
  filters: Record<string, string[]>,
): void => {
  if (!filters || typeof filters !== 'object') {
    return;
  }

  Object.entries(filters).forEach(([filterKey, filterValues]) => {
    if (Array.isArray(filterValues)) {
      filterValues
        .filter(isValidValue)
        .forEach(value => formData.append(filterKey, value));
    } else if (isValidValue(filterValues)) {
      formData.append(filterKey, filterValues);
    }
  });
};

/**
 * Transforms DataTable filters array into a Record<string, string[]> for API.
 */
export const transformDataTableFilters = (
  filters?: Array<DataTableFilter>,
  aggs?: Aggregations,
): Record<string, string[]> => {
  if (!filters) {
    return {};
  }

  const grouped: Record<string, Set<string>> = {};

  filters.forEach(({ id, value }) => {
    if (!grouped[id]) {
      grouped[id] = new Set();
    }

    const values = Array.isArray(value) ? value : [value];
    const termsMapping = aggs?.[id]?.terms_mapping;

    values.filter(isValidValue).forEach(v => {
      if (termsMapping && termsMapping[v]) {
        termsMapping[v].forEach(actual => grouped[id].add(actual));
      } else {
        grouped[id].add(v);
      }
    });
  });

  return Object.fromEntries(
    Object.entries(grouped).map(([id, set]) => [id, Array.from(set)]),
  );
};
