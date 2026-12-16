export interface RsvpDeadline {
  long: string
  short: string
}

export const DEFAULT_RSVP_DEADLINE: RsvpDeadline = {
  long: '20 de Diciembre de 2026',
  short: '20/12/2026',
}

export const EXTENDED_RSVP_DEADLINE: RsvpDeadline = {
  long: '31 de Diciembre de 2026',
  short: '31/12/2026',
}

const EXTENDED_DEADLINE_GROUPS = new Set([
  'pablo-chavez',
  'roberto-ruiz-dias',
  'ana-mendiondo',
  'candela-gomez',
  'graciela-carrizo',
  'rosa-ruiz',
])

export function getRsvpDeadline(groupCode?: string | null): RsvpDeadline {
  const normalized = (groupCode ?? '').trim().toLowerCase()
  return EXTENDED_DEADLINE_GROUPS.has(normalized)
    ? EXTENDED_RSVP_DEADLINE
    : DEFAULT_RSVP_DEADLINE
}
