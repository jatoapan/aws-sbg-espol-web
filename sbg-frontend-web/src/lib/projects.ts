import type { Project } from '../types/domain';

/**
 * Los más parecidos: pesa más compartir el área principal y después, las demás.
 * En los empates se sigue el catálogo desde el proyecto actual, para no repetir siempre los mismos.
 */
export function relacionados(projects: Project[], actual: Project, cuantos = 2): Project[] {
  const i = projects.indexOf(actual);
  const puntos = ({ temas }: Project) =>
    temas.filter((tema) => actual.temas.includes(tema)).length + (temas[0] && temas[0] === actual.temas[0] ? 2 : 0);
  return [...projects.slice(i + 1), ...projects.slice(0, i)].sort((a, b) => puntos(b) - puntos(a)).slice(0, cuantos);
}
