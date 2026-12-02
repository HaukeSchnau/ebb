import { Preset } from "@schnau/oxlint";
import { defineConfig } from "vite-plus";

export default defineConfig({
  // Every file compiles with the root tsconfig. test/release.test.ts imports .calder/decide.ts, whose
  // nearest tsconfig extends @calder-ci/tsconfig, which only `calder gen`'s link provides. Drop this
  // once that package resolves without the link.
  tsconfig: "tsconfig.json",
  fmt: {
    sortPackageJson: {},
  },
  lint: {
    extends: [
      Preset.base({
        // The browser test is a script that reads which Chromium to drive from its environment.
        configModules: ["e2e/extension.ts"],
      }),
      // The extension's modules load in Chrome unbundled, so only the website's stack is Effect code.
      Preset.effect({ files: ["alchemy.run.ts"] }),
    ],
    ignorePatterns: [...Preset.ignorePatterns],
    rules: {
      // Both checks narrow values no schema decodes: chrome.storage's change event types newValue as
      // unknown, and text.ts mixes phrases with functions. Unbundled, the extension can't import
      // Effect Schema (2 findings).
      // https://github.com/dmmulroy/anti-slop/blob/13909c9/src/rules/no-runtime-typeof.ts
      "anti-slop/no-runtime-typeof": "off",
    },
    overrides: [
      {
        // The extension and its scripts run without Effect, so they report a defect by throwing: a
        // page missing an element, a phrase text.ts lacks, a failed message to the background, a
        // failed browser check or demo build (9 findings).
        files: ["src/**", "e2e/**", "site/**"],
        rules: { "schnau/no-throwing-errors": "off" },
      },
    ],
  },
});
