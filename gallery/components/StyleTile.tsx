import type { StyleData } from "../lib/types";
import { getTaxonomyValue } from "./MetadataBadges";
import { StyleSpecimen } from "./StyleSpecimen";
import { StyleStatusBadge } from "./StyleStatusBadge";

interface StyleTileProps {
  style: StyleData;
  expanded: boolean;
  detailsId: string;
  onToggle: () => void;
}

export function StyleTile({ style, expanded, detailsId, onToggle }: StyleTileProps) {
  const highRisk = getTaxonomyValue(style.accessibility, "risk") === "high";

  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={expanded ? detailsId : undefined}
      onClick={onToggle}
      className="group block w-full min-w-0 rounded-lg text-left focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
    >
      <span
        className={`block h-56 overflow-hidden rounded-lg ${
          expanded
            ? "ring-[3px] ring-blue-600 dark:ring-blue-400"
            : "ring-1 ring-gray-200 dark:ring-gray-800 group-hover:ring-2 group-hover:ring-gray-400 dark:group-hover:ring-gray-500"
        }`}
      >
        <StyleSpecimen style={style} />
      </span>
      <span className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
        {style.styleCategory}
        {style.status !== "active" && <StyleStatusBadge status={style.status} />}
      </span>
      <span className="block text-xs text-gray-600 dark:text-gray-400">
        {highRisk && (
          <>
            <span className="font-medium text-red-700 dark:text-red-400">High a11y risk</span>
            {", "}
          </>
        )}
        {style.complexity} complexity
      </span>
    </button>
  );
}
