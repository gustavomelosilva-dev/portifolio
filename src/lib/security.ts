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
 * Sanitizes plain-text user input by removing ASCII control characters
 * (except newlines/tabs when multiline is allowed) and enforcing a max length.
 */
export function sanitizeTextInput(
  value: unknown,
  maxLength = 200,
  allowNewlines = false
): string {
  if (typeof value !== "string") return "";
  const pattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, "").trim().slice(0, maxLength);
}

/**
 * Validates a basic email address format without catastrophic regex backtracking.
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 160) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || local.length > 64) return false;
  return domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".");
}

/**
 * Validates an ISO-style YYYY-MM-DD date string.
 */
export function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}
