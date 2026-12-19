/**
 * Validates that an external URL uses an explicit http: or https: protocol,
 * preventing accidental javascript:, data:, or vbscript: URI injection.
 */
export function getSafeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Validates that a local image path starts with a single "/" (not "//")
 * or uses an explicit https: URL.
 */
export function getSafeImageSrc(src: string | null | undefined): string | null {
  if (!src) return null;
  if (src.startsWith("/") && !src.startsWith("//")) {
    return src;
  }
  try {
    const parsed = new URL(src);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
