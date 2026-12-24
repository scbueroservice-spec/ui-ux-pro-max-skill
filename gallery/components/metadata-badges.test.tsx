import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import type { StyleData } from "../lib/types";
import {
  getLevelVariant,
  getTaxonomyValue,
  MetadataBadges,
} from "./MetadataBadges";
import { FilterBar } from "./FilterBar";
import { DEFAULT_FILTERS } from "../lib/filterStyles";

const baseStyle: StyleData = {
  no: 1,
  styleId: "minimalism",
  styleCategory: "Minimalism",
  aliases: [],
  status: "active",
  parentStyleId: "",
  replacementDomain: "",
  replacementId: "",
  preferredMode: "auto",
  type: "General",
  keywords: "",
  primaryColors: "",
  secondaryColors: "",
  effectsAnimation: "",
  bestFor: "",
  doNotUseFor: "",
  lightMode: "supported",
  darkMode: "conditional",
  performance: "cost:moderate|drivers:animation,blur",
  accessibility: "risk:high|requires:contrast-text-4.5,keyboard",
  mobileFriendly: "adaptable",
  conversionFocused: "",
  frameworkCompatibility: "tailwind",
  eraOrigin: "",
  complexity: "Medium",
  aiPromptKeywords: "",
  cssTechnicalKeywords: "",
  implementationChecklist: "",
  designSystemVariables: "",
  extractedColors: [],
  cssProperties: {},
};

test("extracts only the requested controlled taxonomy value", () => {
  assert.equal(getTaxonomyValue(baseStyle.performance, "cost"), "moderate");
  assert.equal(getTaxonomyValue(baseStyle.accessibility, "risk"), "high");
  assert.equal(getTaxonomyValue(baseStyle.performance, "risk"), "unknown");
});

test("maps cost, risk, and mode support levels to semantic variants", () => {
  assert.equal(getLevelVariant("low"), "green");
  assert.equal(getLevelVariant("supported"), "green");
  assert.equal(getLevelVariant("moderate"), "yellow");
  assert.equal(getLevelVariant("conditional"), "yellow");
  assert.equal(getLevelVariant("high"), "red");
  assert.equal(getLevelVariant("not-recommended"), "red");
  assert.equal(getLevelVariant("unknown"), "gray");
});

test("renders concise labels with explicit accessible meaning", () => {
  const markup = renderToStaticMarkup(<MetadataBadges style={baseStyle} />);

  assert.match(markup, /aria-label="Style metadata"/);
  assert.match(markup, /class="sr-only">Performance cost: Moderate<\/span>/);
  assert.match(markup, /class="sr-only">Accessibility risk: High<\/span>/);
  assert.match(markup, /class="sr-only">Light mode support: Supported<\/span>/);
  assert.match(markup, /class="sr-only">Dark mode support: Conditional<\/span>/);
  assert.match(markup, /aria-hidden="true">A11y risk: High<\/span>/);
  assert.doesNotMatch(markup, /<span aria-label=/);
  assert.doesNotMatch(markup, /drivers:|requires:|WCAG|Excellent|Full/);
});

test("filter controls expose names and selected state", () => {
  const markup = renderToStaticMarkup(
    <FilterBar
      complexities={["Low"]}
      eras={["Modern"]}
      filters={{ ...DEFAULT_FILTERS, era: "Modern" }}
      onChange={() => undefined}
      onStatusChange={() => undefined}
      types={["General"]}
    />,
  );

  assert.match(markup, /aria-label="Filters"[^>]*role="group"/);
  for (const name of ["Status", "Type", "Complexity", "Era"]) {
    assert.match(markup, new RegExp(`<select aria-label="${name}"`));
  }
  assert.match(markup, /<option value="active" selected="">Active<\/option>/);
  assert.match(markup, /<option value="" selected="">All types<\/option>/);
  assert.match(markup, /<option value="">All eras<\/option>/);
  assert.match(markup, /<option value="Modern" selected="">Modern<\/option>/);
});
