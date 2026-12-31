"use client";

import type { Filters } from "../lib/filterStyles";

const STATUS_OPTIONS = ["active", "supplemental", "deprecated"];

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onStatusChange: (status: string) => void;
  types: string[];
  complexities: string[];
  eras: string[];
}

function FilterSelect({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  allLabel: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <select
      aria-label={label}
      className="h-11 w-full min-w-0 rounded-lg border border-gray-400 bg-white px-3 text-sm text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-gray-500 dark:bg-gray-900 dark:text-gray-100 dark:focus-visible:outline-blue-400 lg:w-40"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">{allLabel}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </option>
      ))}
    </select>
  );
}

export function FilterBar({
  filters,
  onChange,
  onStatusChange,
  types,
  complexities,
  eras,
}: FilterBarProps) {
  return (
    <div
      aria-label="Filters"
      className="grid w-full grid-cols-2 gap-3 md:grid-cols-4 lg:flex lg:w-auto"
      role="group"
    >
      <FilterSelect
        label="Status"
        allLabel="All statuses"
        options={STATUS_OPTIONS}
        value={filters.status}
        onChange={onStatusChange}
      />
      <FilterSelect
        label="Type"
        allLabel="All types"
        options={types}
        value={filters.type}
        onChange={(type) => onChange({ ...filters, type })}
      />
      <FilterSelect
        label="Complexity"
        allLabel="All complexities"
        options={complexities}
        value={filters.complexity}
        onChange={(complexity) => onChange({ ...filters, complexity })}
      />
      <FilterSelect
        label="Era"
        allLabel="All eras"
        options={eras}
        value={filters.era}
        onChange={(era) => onChange({ ...filters, era })}
      />
    </div>
  );
}
