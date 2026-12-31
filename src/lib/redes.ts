import type { SiteSettings, SocialLinks } from './content/types';
import { ui } from './i18n/es';

/** Redes con enlace, en el orden en que conviene usarlas. Una red vacía no sale. */
export const redes = (social: SocialLinks) =>
  (['whatsapp', 'meetup', 'instagram', 'linkedin', 'github'] as const).flatMap((name) => {
    const href = social[name];
    return href ? [{ name, label: ui.social[name], href }] : [];
  });

/** A dónde llevan los botones de «escríbenos»: el correo del grupo o, si no hay, una red. */
export function escribir({ contactEmail, social }: SiteSettings): { href: string; label: string } | undefined {
  if (contactEmail) return { href: `mailto:${contactEmail}`, label: ui.contact.writeEmail };
  if (social.linkedin) return { href: social.linkedin, label: ui.contact.writeLinkedin };
  if (social.instagram) return { href: social.instagram, label: ui.contact.writeInstagram };
  return undefined;
}
