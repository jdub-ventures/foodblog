/** Returns the URL if it is an absolute http(s) link, otherwise undefined (blocks javascript:, data:, etc.). */
export function safeHttpUrl(url?: string | null): string | undefined {
  const u = url?.trim()
  return u && /^https?:\/\//i.test(u) ? u : undefined
}
