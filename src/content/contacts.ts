import { frontmatter as profile } from './home.md';

export const contacts = [
  { label: 'Email', icon: 'mail', text: profile.email, href: profile.email && 'mailto:' + profile.email },
  { label: 'GitHub', icon: 'github', text: profile.github?.split('/').at(-1), href: profile.github },
  { label: 'LinkedIn', icon: 'linkedin', text: profile.name, href: profile.linkedin },
  { label: 'X', icon: 'x', text: '@' + profile.x?.split('/').at(-1), href: profile.x },
].filter(link => link.href);
