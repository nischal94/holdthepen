import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const APP = join(process.cwd(), "app");
const FONTS = join(APP, "fonts");

const appSources = readdirSync(APP, { recursive: true, encoding: "utf8" })
  .filter((file) => /\.(ts|tsx|css)$/.test(file))
  .map((file) => ({ file, text: readFileSync(join(APP, file), "utf8") }));

describe("fonts", () => {
  it("never loads fonts from Google at build time or in the browser", () => {
    expect(appSources.length).toBeGreaterThan(0);
    const offenders = appSources
      .filter(({ text }) =>
        /next\/font\/google|fonts\.(googleapis|gstatic)\.com/.test(text)
      )
      .map(({ file }) => file);
    expect(offenders).toEqual([]);
  });

  it("uses every committed font file, and each one is a real WOFF2", () => {
    const source = readFileSync(join(FONTS, "index.ts"), "utf8");
    const used = new Set(
      [...source.matchAll(/path: "\.\/([^"]+)"/g)].map((match) => match[1])
    );
    const files = readdirSync(FONTS).filter((file) => file.endsWith(".woff2"));
    expect([...used].sort()).toEqual(files.sort());
    for (const file of files) {
      const signature = readFileSync(join(FONTS, file)).toString(
        "latin1",
        0,
        4
      );
      expect(signature).toBe("wOF2");
    }
  });
});
