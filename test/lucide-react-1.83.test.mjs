import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as lucide from "lucide-react";

const sourceFiles = [
  "components/LocationSelector.jsx",
  "components/ProductCard.jsx",
  "components/RecentSearch.jsx",
  "components/SearchBar.jsx",
  "pages/SearchResults.jsx",
];

test("lucide-react is on the 1.83 icon API used by the app", () => {
  // Icons added in 1.83.0. Their presence proves the upgrade was applied.
  assert.ok(lucide.MailSend, "expected the MailSend icon from 1.83.0");
  assert.ok(
    lucide.ChevronsDownUpOffset,
    "expected the ChevronsDownUpOffset icon from 1.83.0"
  );
  assert.ok(
    lucide.SquareTextAlignBottomCenter,
    "expected the SquareTextAlignBottomCenter icon from 1.83.0"
  );

  // Lab icons dropped in 1.83.0 must stay unavailable so no call site can
  // silently start depending on them again.
  for (const removed of ["Burger", "CardCredit", "Football", "PacManGhost"]) {
    assert.equal(
      lucide[removed],
      undefined,
      `${removed} should not be exported by lucide-react 1.83.0`
    );
  }
});

test("every lucide icon imported by the app still resolves after the 1.83 bump", () => {
  for (const file of sourceFiles) {
    const source = readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8");
    const match = source.match(/import\s*{([^}]*)}\s*from\s*["']lucide-react["']/);
    assert.ok(match, `expected ${file} to import from lucide-react`);

    const names = match[1]
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    for (const name of names) {
      assert.ok(lucide[name], `${file} imports missing icon ${name}`);
    }
  }
});