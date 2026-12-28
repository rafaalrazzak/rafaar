/** A URL as a reader would type it: no scheme, no `www.`, no trailing slash. */
export const displayUrl = (value: string) =>
  value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
