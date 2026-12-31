/** Íconos de la interfaz. Para sumar uno: impórtalo de `lucide-static` y agrégalo a la lista. */
import arrowLeft from 'lucide-static/icons/arrow-left.svg?raw';
import arrowRight from 'lucide-static/icons/arrow-right.svg?raw';
import arrowUpRight from 'lucide-static/icons/arrow-up-right.svg?raw';
import award from 'lucide-static/icons/award.svg?raw';
import boxes from 'lucide-static/icons/boxes.svg?raw';
import calendar from 'lucide-static/icons/calendar-days.svg?raw';
import camera from 'lucide-static/icons/camera.svg?raw';
import chevronDown from 'lucide-static/icons/chevron-down.svg?raw';
import chevronLeft from 'lucide-static/icons/chevron-left.svg?raw';
import chevronRight from 'lucide-static/icons/chevron-right.svg?raw';
import clock from 'lucide-static/icons/clock.svg?raw';
import code from 'lucide-static/icons/code-xml.svg?raw';
import expand from 'lucide-static/icons/expand.svg?raw';
import fileText from 'lucide-static/icons/file-text.svg?raw';
import handshake from 'lucide-static/icons/handshake.svg?raw';
import history from 'lucide-static/icons/history.svg?raw';
import mail from 'lucide-static/icons/mail.svg?raw';
import mapPin from 'lucide-static/icons/map-pin.svg?raw';
import menu from 'lucide-static/icons/menu.svg?raw';
import mic from 'lucide-static/icons/mic.svg?raw';
import monitor from 'lucide-static/icons/monitor.svg?raw';
import play from 'lucide-static/icons/play.svg?raw';
import presentation from 'lucide-static/icons/presentation.svg?raw';
import share from 'lucide-static/icons/share-2.svg?raw';
import users from 'lucide-static/icons/users.svg?raw';
import wrench from 'lucide-static/icons/wrench.svg?raw';
import x from 'lucide-static/icons/x.svg?raw';

/** Solo el interior del SVG; el tamaño y el trazo los pone `Icono.astro`. */
const dentro = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();

const archivos = {
  arrowLeft, arrowRight, arrowUpRight, award, boxes, calendar, camera, chevronDown, chevronLeft, chevronRight, clock, code, expand, fileText,
  handshake, history, mail, mapPin, menu, mic, monitor, play, presentation, share, users, wrench, x,
};
export type NombreIcono = keyof typeof archivos;
export const iconos = Object.fromEntries(Object.entries(archivos).map(([name, svg]) => [name, dentro(svg)])) as Record<NombreIcono, string>;
