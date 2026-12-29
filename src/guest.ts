import { BRIDE_NAME, GROOM_NAME } from './wedding';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;

const clean = (text: string) => text.trim().replace(/\s+/g, ' ');

/** Name as shown to the guest. "Dear" adds nothing here: the greeting itself supplies that word. */
export function getDisplayName(prefix: string, guestName: string): string {
  const name = clean(guestName);
  if (!name || prefix === 'Dear') return name;
  if (prefix === 'Family') return `${name} and Family`;
  return clean(`${prefix} ${name}`);
}

/** {baseURL}/{guestName}. Carries the full display name so the website greets the guest the same way. */
export function buildGuestLink(baseUrl: string, displayName: string): string {
  // Also escape characters WhatsApp may leave out of a link, including a final full stop
  const slug = encodeURIComponent(displayName)
    .replace(/[!'()*~]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
    .replace(/\.$/, '%2E');
  return `${baseUrl.replace(/\/+$/, '')}/${slug}`;
}

/** Reads the guest from the URL. Older ?prefix=…&name=… links keep working. */
export function getGuestFromLocation({ pathname, search }: Pick<Location, 'pathname' | 'search'>): string {
  const params = new URLSearchParams(search);
  const name = params.get('name');
  if (name) return getDisplayName(params.get('prefix') ?? '', name);

  const slug = pathname.replace(/^\/+|\/+$/g, '');
  if (slug === 'index.html') return '';
  try {
    return clean(decodeURIComponent(slug));
  } catch {
    return '';
  }
}

export const getGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

export function getInvitationMessage(displayName: string, link: string): string {
  return `${getGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;
}
