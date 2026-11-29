import fs from "node:fs";
import path from "node:path";

const iconCache = new Map<string, string>();

/**
 * Reads a local monochrome SVG icon from public/icons/ at build/render time
 * and normalizes dimensions for crisp inline currentColor rendering.
 */
export function getLocalIconSvg(slug: string): string | null {
  if (iconCache.has(slug)) {
    return iconCache.get(slug) ?? null;
  }

  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  const filePath = path.join(process.cwd(), "public", "icons", `${slug}.svg`);
  try {
    const raw = fs.readFileSync(filePath, "utf8").trim();
    const cleaned = raw
      .replace(/width="[^"]*"/, 'width="16"')
      .replace(/height="[^"]*"/, 'height="16"')
      .replace(
        "<svg ",
        '<svg aria-hidden="true" focusable="false" class="h-4 w-4 shrink-0" '
      );
    iconCache.set(slug, cleaned);
    return cleaned;
  } catch {
    return null;
  }
}
