const rawId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";

/** GA4 measurement ID, or "" when analytics is off or the value is malformed. */
export const GA_ID = /^G-[A-Z0-9]+$/.test(rawId) ? rawId : "";
