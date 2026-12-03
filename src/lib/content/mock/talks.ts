import type { Talk } from '../types';
import { paragraphs } from './helpers';

/** Ponentes ficticios. Sin fotos: solo con autorización de la persona. */
export const talks: Talk[] = [
  {
    _id: 'talk-1', lang: 'es', title: 'Tu primera API sin servidores con Lambda y API Gateway', slug: 'primera-api-sin-servidores',
    date: '2026-10-17', summary: 'De cero a un endpoint público en 40 minutos, y cómo no pasarte de la capa gratuita.',
    level: 'introductorio', topics: ['Lambda', 'API Gateway', 'Serverless'],
    speakers: [{ name: 'Persona invitada', role: 'Estudiante de Computación', organization: 'ESPOL' }],
    body: paragraphs('Recorrimos el ciclo completo: una función en Lambda, un endpoint en API Gateway y las alertas de costo que conviene activar el primer día.'),
    slidesUrl: 'https://example.com/diapositivas',
    event: { title: 'Serverless de cero a producción', slug: 'serverless-de-cero', startsAt: '2026-10-17T23:00:00.000Z' },
  },
  {
    _id: 'talk-2', lang: 'es', title: 'Contenedores sin dolor: de Docker a ECS', slug: 'docker-a-ecs',
    date: '2026-08-22', summary: 'Qué cambia cuando tu contenedor deja tu laptop y pasa a correr en la nube.',
    level: 'intermedio', topics: ['Docker', 'ECS', 'Fargate'],
    speakers: [{ name: 'Persona invitada', role: 'Estudiante de Telemática', organization: 'ESPOL' }],
    body: paragraphs('Empaquetamos una app, la subimos a ECR y la desplegamos en Fargate, con lo mínimo de red para que sea segura.'),
    event: { title: 'Taller de contenedores', slug: 'taller-contenedores', startsAt: '2026-08-22T22:00:00.000Z' },
  },
  {
    _id: 'talk-3', lang: 'es', title: 'Cómo preparé el Cloud Practitioner en seis semanas', slug: 'cloud-practitioner-seis-semanas',
    date: '2026-06-12', summary: 'El plan de estudio, los recursos gratuitos y los errores que no repetiría.',
    level: 'introductorio', topics: ['Certificación', 'Cloud Practitioner'],
    speakers: [{ name: 'Persona invitada', role: 'Estudiante de Ing. Industrial', organization: 'ESPOL' }],
  },
  {
    _id: 'talk-4', lang: 'es', title: 'Datos en tiempo real con Kinesis', slug: 'datos-tiempo-real-kinesis',
    date: '2026-09-19', summary: 'Un caso con sensores del campus: ingestión, procesamiento y un tablero en vivo.',
    level: 'avanzado', topics: ['Kinesis', 'IoT', 'Analítica'],
    speakers: [
      { name: 'Persona invitada', role: 'Estudiante de Electrónica', organization: 'ESPOL' },
      { name: 'Persona invitada', role: 'Ingeniera de datos', organization: 'Empresa de ejemplo' },
    ],
  },
];
