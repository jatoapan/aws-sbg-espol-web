import { board } from './board';
import { event } from './event';
import { partner } from './partner';
import { person } from './person';
import { project } from './project';
import { metrics } from './singletons';
import { texts } from './texts';

export const schemaTypes = [event, project, person, board, partner, metrics, texts];
export const singletons = ['metrics', 'texts'];
