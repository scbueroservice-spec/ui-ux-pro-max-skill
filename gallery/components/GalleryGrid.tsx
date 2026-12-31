"use client";

import { Fragment, useId, useMemo, useState } from "react";
import { StyleData } from "@/lib/types";
import {
  Filters,
  DEFAULT_FILTERS,
  filterStyles,
  getUniqueValues,
  withStatusFilter,
} from "@/lib/filterStyles";
import { hasSpecimen } from "@/lib/specimens";
import { StyleTile } from "./StyleTile";
import { StyleDetails } from "./StyleDetails";
import { StyleDetailModal } from "./StyleDetailModal";
import { SearchInput } from "./SearchInput";
import { FilterBar } from "./FilterBar";
import { DarkModeToggle } from "./DarkModeToggle";

const COMPLEXITY_ORDER = ["Low", "Medium", "High"];

interface GalleryGridProps {
  styles: StyleData[];
}

export function GalleryGrid({ styles }: GalleryGridProps) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [openStyleId, setOpenStyleId] = useState<string | null>(null);
  const detailsId = useId();
  const [selectedStyle, setSelectedStyle] = useState<StyleData | null>(null);

  const statusScoped = useMemo(
    () =>
      styles.filter(
        (style) => !filters.status || style.status === filters.status
      ),
    [styles, filters.status]
  );
  const types = useMemo(
    () => getUniqueValues(statusScoped, "type"),
    [statusScoped]
  );
  const complexities = useMemo(
    () =>
      getUniqueValues(statusScoped, "complexity").sort(
        (a, b) => COMPLEXITY_ORDER.indexOf(a) - COMPLEXITY_ORDER.indexOf(b)
      ),
    [statusScoped]
  );
  const eras = useMemo(
    () => getUniqueValues(statusScoped, "eraOrigin"),
    [statusScoped]
  );

  const filtered = useMemo(
    () => filterStyles(styles, filters),
    [styles, filters]
  );
  const hasFilters = (Object.keys(DEFAULT_FILTERS) as (keyof Filters)[]).some(
    (key) => filters[key] !== DEFAULT_FILTERS[key]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Header, search and filters */}
      <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap">
        <h1 className="mr-auto whitespace-nowrap text-xl font-bold text-gray-900 dark:text-gray-100 lg:mr-3">
          Style Gallery
        </h1>
        <div className="order-1 w-full min-w-0 lg:order-none lg:w-auto lg:flex-1">
          <SearchInput
            value={filters.search}
            onChange={(search) => setFilters((f) => ({ ...f, search }))}
          />
        </div>
        <div className="order-2 w-full lg:order-none lg:w-auto">
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onStatusChange={(status) =>
              setFilters((current) => withStatusFilter(styles, current, status))
            }
            types={types}
            complexities={complexities}
            eras={eras}
          />
        </div>
        <DarkModeToggle />
      </div>

      <div className="flex min-h-8 items-center justify-between gap-4 py-3">
        <p role="status" className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-semibold text-gray-900 dark:text-gray-100">{filtered.length}</span>{" "}
          of {styles.length} styles.
          {filtered.length > 0 && filtered.every((s) => hasSpecimen(s.styleId)) &&
            " Every preview shows the same screen."}
        </p>
        {hasFilters && filtered.length > 0 && (
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="shrink-0 text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Specimen wall. The open details follow their tile in the DOM and span
          the full width; dense flow lets the rest of the row fill in before
          them, whatever the column count. */}
      {filtered.length > 0 ? (
        <div className="grid grid-flow-dense grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((style) => {
            const expanded = style.styleId === openStyleId;
            return (
              <Fragment key={style.styleId}>
                <StyleTile
                  style={style}
                  expanded={expanded}
                  detailsId={detailsId}
                  onToggle={() => setOpenStyleId(expanded ? null : style.styleId)}
                />
                {expanded && (
                  <StyleDetails
                    id={detailsId}
                    style={style}
                    onOpenFull={() => setSelectedStyle(style)}
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-600 dark:text-gray-400">
            No styles match your filters.
          </p>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="mt-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Style Detail Modal */}
      {selectedStyle && (
        <StyleDetailModal
          style={selectedStyle}
          onClose={() => setSelectedStyle(null)}
        />
      )}
    </div>
  );
}
