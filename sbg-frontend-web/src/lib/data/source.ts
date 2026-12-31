import type { Board, Event, Metrics, Partner, Project, TextosParciales } from '../../types/domain';

/**
 * Lo que debe saber hacer una fuente de contenido. La implementan `sanity/index.ts` y
 * `src/mocks/index.ts`. Solo trae datos; ordenar, filtrar y agrupar se hace una sola vez
 * en `index.ts`, así las dos fuentes no pueden comportarse distinto.
 */
export interface ContentSource {
  readonly name: 'sanity' | 'mock';
  listEvents(): Promise<Event[]>;
  listProjects(): Promise<Project[]>;
  listBoards(): Promise<Board[]>;
  listPartners(): Promise<Partner[]>;
  getMetrics(): Promise<Metrics>;
  /** Solo lo que se haya cambiado en el editor; el resto lo completa `index.ts`. */
  getTexts(): Promise<TextosParciales>;
}
