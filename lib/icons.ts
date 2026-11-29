import fs from "node:fs";
import path from "node:path";

const iconCache = new Map<string, string>();

/**
 * Reads a downloaded Iconify SVG from public/icons/ at build/render time
 * and normalizes it for monochrome inline rendering via currentColor.
 */
export function getLocalIconSvg(slug: string): string | null {
  if (iconCache.has(slug)) {
    return iconCache.get(slug) ?? null;
  }

  // Strictly restrict slug to safe lowercase alphanumeric filenames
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
