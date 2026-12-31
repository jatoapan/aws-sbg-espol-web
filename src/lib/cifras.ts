/** Las cifras de la comunidad. Los eventos y el Core Team se cuentan solos; el resto se escribe en Sanity. */
import { getBoards, getMetrics, getPastEvents } from './content';
import { ui } from './i18n/es';

export async function getCifras(): Promise<{ value: string; label: string }[]> {
  const [{ members, followers }, past, [board]] = await Promise.all([getMetrics(), getPastEvents(), getBoards()]);
  const t = ui.home;
  const real = past.filter((event) => !event.sample).length;
  return [
    ...(members ? [{ value: members, label: t.members }] : []),
    ...(real ? [{ value: String(real), label: t.eventsDone(real) }] : []),
    ...(board ? [{ value: String(board.members.length), label: t.team(board.members.length) }] : []),
    ...(followers ? [{ value: followers, label: t.followers }] : []),
  ];
}
