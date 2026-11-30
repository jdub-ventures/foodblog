// Who may publish. On the Sanity Free plan everyone is an Administrator, so the
// Studio hides publishing for anyone not listed here. This is a soft gate in the
// editor UI, not a security boundary; the Growth plan's Contributor role makes
// it a hard one.
const raw = process.env.SANITY_STUDIO_EDITOR_EMAILS ?? ''

export const editorEmails = raw
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

export function isEditor(user: {email?: string; roles?: {name: string}[]} | null | undefined): boolean {
  if (!user) return false
  // On paid plans, the built-in roles decide.
  if (user.roles?.some((r) => r.name === 'editor')) return true
  if (user.roles?.some((r) => r.name === 'contributor')) return false
  // No editor list configured: don't lock anyone out.
  if (editorEmails.length === 0) return true
  return !!user.email && editorEmails.includes(user.email.toLowerCase())
}
