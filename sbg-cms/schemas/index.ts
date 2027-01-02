import { board } from './board';
import { event } from './event';
import { pages } from './pages';
import { partner } from './partner';
import { person } from './person';
import { project } from './project';

export const schemaTypes = [event, project, person, board, partner, pages];
export const singletons = ['pages'];
