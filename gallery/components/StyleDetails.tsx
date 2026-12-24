import type { StyleData } from "../lib/types";
import { ColorPalette } from "./ColorPalette";
import { CopyButton } from "./CopyButton";
import { getLevelVariant, getTaxonomyValue } from "./MetadataBadges";

interface StyleDetailsProps {
  id: string;
  style: StyleData;
  onOpenFull: () => void;
}

function formatLevel(value: string): string {
  const words = value.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// Only levels that need attention get a color; the text always says the level.
function levelClass(value: string): string {
  const variant = getLevelVariant(value.toLowerCase());
  if (variant === "red") return "font-medium text-red-700 dark:text-red-400";
  if (variant === "yellow") return "font-medium text-yellow-700 dark:text-yellow-400";
  return "text-gray-900 dark:text-gray-100";
}

export function StyleDetails({ id, style, onOpenFull }: StyleDetailsProps) {
  const levels = [
    ["Complexity", style.complexity],
    ["Performance cost", getTaxonomyValue(style.performance, "cost")],
    ["A11y risk", getTaxonomyValue(style.accessibility, "risk")],
    ["Light mode", style.lightMode],
    ["Dark mode", style.darkMode],
  ];
  const uses = [
    ["Best for", style.bestFor],
    ["Avoid for", style.doNotUseFor],
  ].filter(([, text]) => text);

  return (
    <section
      id={id}
      aria-label={`${style.styleCategory} details`}
      className="col-span-full grid grid-cols-1 gap-6 rounded-lg border border-gray-200 bg-white p-6 text-sm dark:border-gray-800 dark:bg-gray-900 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
    >
      <div className="min-w-0">
        <h2 className="text-lg font-bold leading-6 text-gray-900 dark:text-gray-100">
          {style.styleCategory}
        </h2>
        <p className="mb-3 text-gray-600 dark:text-gray-400">{style.eraOrigin}</p>
        <ColorPalette colors={style.extractedColors} />
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyButton primary label="Copy CSS" text={style.cssTechnicalKeywords} />
          {style.designSystemVariables && (
            <CopyButton label="Copy variables" text={style.designSystemVariables} />
          )}
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onOpenFull}
          className="mt-2 min-h-8 rounded text-sm text-blue-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400"
        >
          AI prompt and checklist
        </button>
      </div>

      <dl className="min-w-0 space-y-3">
        {uses.map(([label, text]) => (
          <div key={label}>
            <dt className="text-xs text-gray-600 dark:text-gray-400">{label}</dt>
            <dd className="text-gray-900 dark:text-gray-100">{text}</dd>
          </div>
        ))}
      </dl>

      <dl className="min-w-0">
        {levels.map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between gap-3 border-b border-gray-200 py-1 dark:border-gray-800"
          >
            <dt className="text-gray-600 dark:text-gray-400">{label}</dt>
            <dd className={levelClass(value)}>{formatLevel(value)}</dd>
          </div>
        ))}
      </dl>

      {style.designSystemVariables && (
        <div className="min-w-0">
          <h3 className="text-xs text-gray-600 dark:text-gray-400">Variables</h3>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-5 text-gray-900 dark:text-gray-100">
            {style.designSystemVariables.replace(/, (?=--)/g, "\n")}
          </pre>
        </div>
      )}
    </section>
  );
}
