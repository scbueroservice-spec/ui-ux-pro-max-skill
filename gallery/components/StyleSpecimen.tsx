import type { StyleData } from "../lib/types";
import { hasSpecimen } from "../lib/specimens";

interface StyleSpecimenProps {
  style: Pick<StyleData, "styleId" | "extractedColors">;
}

// Decorative, and rendered inside a button: phrasing elements only, hidden from
// assistive technology. The markup is the same for every style on purpose, so
// the previews differ only by their CSS.
export function StyleSpecimen({ style }: StyleSpecimenProps) {
  if (hasSpecimen(style.styleId)) {
    return (
      <span aria-hidden="true" className={`specimen sp-${style.styleId}`}>
        <span>
          <b>Invoices</b>
          <small>3 due this week</small>
          <i><span>Hosting</span><span>$48.00</span></i>
          <i><span>Print shop</span><span>$210.00</span></i>
          <strong>Review all</strong>
        </span>
      </span>
    );
  }

  if (style.extractedColors.length > 0) {
    return (
      <span aria-hidden="true" className="specimen-palette">
        {style.extractedColors.slice(0, 6).map((color, i) => (
          <span key={`${color}-${i}`} style={{ backgroundColor: color }} />
        ))}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex h-full items-center justify-center bg-gray-100 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-400"
    >
      No preview
    </span>
  );
}
