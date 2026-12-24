import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

import { parseStylesCSV } from "../lib/parseStyles";
import { hasSpecimen } from "../lib/specimens";
import { InteractiveChecklist } from "./InteractiveChecklist";
import { StyleDetails } from "./StyleDetails";
import { StyleSpecimen } from "./StyleSpecimen";
import { StyleStatusBadge } from "./StyleStatusBadge";
import { StyleTile } from "./StyleTile";

const styles = parseStylesCSV(fs.readFileSync("data/styles.csv", "utf-8"));
const specimenCss = fs.readFileSync("app/specimens.css", "utf-8");

function byId(id: string) {
  const style = styles.find((s) => s.styleId === id);
  assert.ok(style, `${id} is not in data/styles.csv`);
  return style;
}

test("every active style has a drawn preview, and only styles with CSS claim one", () => {
  for (const style of styles) {
    const hasCss = specimenCss.includes(`.sp-${style.styleId} `);
    if (style.status === "active") {
      assert.ok(hasSpecimen(style.styleId), `${style.styleId} has no preview`);
    }
    assert.equal(hasSpecimen(style.styleId), hasCss, style.styleId);
  }
});

test("a style without a drawn preview falls back to its palette, then to text", () => {
  const palette = renderToStaticMarkup(
    <StyleSpecimen style={{ styleId: "unknown", extractedColors: ["#112233"] }} />,
  );
  assert.match(palette, /background-color:#112233/);

  const empty = renderToStaticMarkup(
    <StyleSpecimen style={{ styleId: "unknown", extractedColors: [] }} />,
  );
  assert.match(empty, />No preview</);
});

test("a tile is one button that says whether its details are open", () => {
  const style = byId("neumorphism");
  const render = (expanded: boolean) =>
    renderToStaticMarkup(
      <StyleTile detailsId="details" expanded={expanded} onToggle={() => undefined} style={style} />,
    );

  const closed = render(false);
  assert.match(closed, /^<button type="button" aria-expanded="false"/);
  assert.doesNotMatch(closed, /aria-controls/);
  assert.equal(closed.match(/<button/g)?.length, 1);
  // Only phrasing content is valid inside a button.
  assert.doesNotMatch(closed, /<(div|p|h[1-6])[ >]/);
  assert.match(closed, /High a11y risk/);

  assert.match(render(true), /aria-expanded="true" aria-controls="details"/);
});

test("details show use, levels and variables, and lead to the full dialog", () => {
  const style = byId("glassmorphism");
  const markup = renderToStaticMarkup(
    <StyleDetails id="details" onOpenFull={() => undefined} style={style} />,
  );

  assert.match(markup, /^<section id="details" aria-label="Glassmorphism details"/);
  assert.ok(markup.includes(style.bestFor));
  assert.ok(markup.includes(style.doNotUseFor));
  assert.match(markup, />A11y risk<\/dt><dd[^>]*text-yellow-700[^>]*>Conditional<\/dd>/);
  assert.match(markup, /--blur-amount: 15px\n--glass-opacity: 0.15/);
  assert.match(markup, /aria-haspopup="dialog"[^>]*>AI prompt and checklist<\/button>/);
});

test("plain checklists give each semicolon-separated step its own checkbox", () => {
  // Fluent 2 and other platform styles use this format in data/styles.csv.
  const steps = [
    "Use official tokens and components",
    "preserve platform conventions",
    "test keyboard, contrast, zoom, motion preferences, and responsive behavior",
  ];
  const markup = renderToStaticMarkup(<InteractiveChecklist checklist={steps.join("; ")} />);

  assert.equal(markup.match(/type="checkbox"/g)?.length, 3);
  assert.match(markup, /0 of 3 completed/);
  for (const step of steps) assert.ok(markup.includes(`>${step}</span>`));
});

test("marked checklists preserve punctuation within each step", () => {
  const markup = renderToStaticMarkup(
    <InteractiveChecklist checklist="☐ Test keyboard, touch; include zoom, ☐ Verify contrast" />,
  );

  assert.equal(markup.match(/type="checkbox"/g)?.length, 2);
  assert.match(markup, />Test keyboard, touch; include zoom<\/span>/);
  assert.match(markup, />Verify contrast<\/span>/);
});

test("style status badge renders corresponding semantic colors for status types", () => {
  const activeMarkup = renderToStaticMarkup(<StyleStatusBadge status="active" />);
  assert.match(activeMarkup, /bg-green-100/);
  assert.match(activeMarkup, />active<\/span>/);

  const supplementalMarkup = renderToStaticMarkup(<StyleStatusBadge status="supplemental" />);
  assert.match(supplementalMarkup, /bg-blue-100/);
  assert.match(supplementalMarkup, />supplemental<\/span>/);

  const deprecatedMarkup = renderToStaticMarkup(<StyleStatusBadge status="deprecated" />);
  assert.match(deprecatedMarkup, /bg-red-100/);
  assert.match(deprecatedMarkup, />deprecated<\/span>/);

  const emptyMarkup = renderToStaticMarkup(<StyleStatusBadge status="" />);
  assert.equal(emptyMarkup, "");
});
