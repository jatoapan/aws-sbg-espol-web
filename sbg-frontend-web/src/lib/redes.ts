import type { Textos } from '../config/textos';
import { ui } from '../config/es';

/** Redes con enlace, en el orden en que conviene usarlas. Una red vacía no sale. */
export const redes = (contact: Textos['contact']) =>
  (['whatsapp', 'meetup', 'instagram', 'linkedin', 'github'] as const).flatMap((name) => {
    const href = contact[name];
    return href ? [{ name, label: ui.social[name], href }] : [];
  });

/** A dónde llevan los botones de «escríbenos»: el correo del grupo o, si no hay, una red. */
export function escribir(contact: Textos['contact']): { href: string; label: string } | undefined {
  if (contact.email) return { href: `mailto:${contact.email}`, label: ui.contact.writeEmail };
  if (contact.linkedin) return { href: contact.linkedin, label: ui.contact.writeLinkedin };
  if (contact.instagram) return { href: contact.instagram, label: ui.contact.writeInstagram };
  return undefined;
}
