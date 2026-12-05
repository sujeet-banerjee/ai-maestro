export const site = {
  name: 'ai-maestro',
  domain: 'ai-maestro.in',
  email: 'sujeet.banerjee@gmail.com',
}

export function mailtoFor(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
}

export const mailto = mailtoFor('Joining ai-maestro')
