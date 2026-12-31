/**
 * Datos de la sección «Aprende». Los beneficios y exámenes son de AWS y cambian: revisar cada semestre
 * contra las páginas enlazadas y actualizar `REVISADO`.
 */
import type { Silueta } from '../lib/brand/figures';
import type { Tono } from '../lib/topics';

export const REVISADO = 'Revisado en diciembre de 2026';
export const AWS = {
  rewards: 'https://builder.aws.com/student-rewards',
  students: 'https://builder.aws.com/learn/students',
  skillBuilder: 'https://skillbuilder.aws/',
  exams: 'https://aws.amazon.com/certification/exams/',
} as const;

/** Seis pasos: uno por placa del caparazón de `Progress.astro`. El `id` guarda el avance: no cambiarlo. */
export interface Paso { id: string; title: string; text: string; action: string; href: string; tono: Tono }
export const pasos = (entrada = '/unete/'): Paso[] => [
  { id: 'grupo', title: 'Entra a la comunidad', text: 'Preséntate y cuenta qué estudias. Ahí avisamos cada fecha.', action: 'Abrir el canal', href: entrada, tono: 'verde' },
  { id: 'beneficios', title: 'Activa tus beneficios de estudiante', text: 'Con tu correo de ESPOL, AWS te da un año de cursos y laboratorios.', action: 'Ver cómo activarlos', href: '/aprende/beneficios/', tono: 'azul' },
  { id: 'curso', title: 'Termina tu primer curso', text: 'Cloud Practitioner Essentials explica la nube desde lo básico.', action: 'Abrir Skill Builder', href: AWS.skillBuilder, tono: 'naranja' },
  { id: 'taller', title: 'Ven a un evento', text: 'Trae tus dudas del curso. No necesitas experiencia previa.', action: 'Ver los eventos', href: '/eventos/', tono: 'violeta' },
  { id: 'proyecto', title: 'Construye algo pequeño', text: 'Los talleres de Builder Center incluyen un entorno de práctica y no piden tarjeta.', action: 'Abrir los talleres de AWS', href: AWS.students, tono: 'rosa' },
  { id: 'ensena', title: 'Enseña lo que hiciste', text: 'Da una charla corta. Te ayudamos a prepararla.', action: 'Proponer un tema', href: '/contacto/#colaborar', tono: 'verde' },
];

/** Los tres pasos oficiales para verificarse como estudiante. */
export const activar: { title: string; text: string; figura: Silueta; tono: Tono }[] = [
  { title: 'Verifica que estudias', text: 'Entra con tu Builder ID y llena tu nombre, universidad y correo de ESPOL. Lo revisa un servicio externo, SheerID.', figura: 'birrete', tono: 'azul' },
  { title: 'Completa tu perfil', text: 'Sube una foto y escribe algo sobre ti en Builder Center. Con esto se desbloquea el año de Skill Builder.', figura: 'heroe', tono: 'verde' },
  { title: 'Reúne insignias', text: 'Publica artículos, comenta y participa con frecuencia en Builder Center.', figura: 'medalla', tono: 'naranja' },
];
/** Cada siete insignias se desbloquea algo. */
export const insignias: { total: number; value: string; text: string; tono: Tono }[] = [
  { total: 7, value: '$10', text: 'en créditos de AWS para probar tus proyectos', tono: 'azul' },
  { total: 14, value: '$20', text: 'más en créditos de AWS', tono: 'naranja' },
  { total: 21, value: '1 examen', text: 'de certificación de nivel Foundational, valorado en $100', tono: 'violeta' },
];

export interface Examen { title: string; level: string; forWho: string; minutes: number; cost: string; voucher: boolean; href: string; figura: Silueta; tono: Tono }
export const examenes: Examen[] = [
  { title: 'Cloud Practitioner', level: 'Foundational', forWho: 'Si empiezas de cero y quieres entender qué ofrece la nube y cómo se cobra.', minutes: 90, cost: '$100', voucher: true, href: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', figura: 'nube', tono: 'azul' },
  { title: 'AI Practitioner', level: 'Foundational', forWho: 'Si te interesa más la inteligencia artificial y sus usos en AWS.', minutes: 90, cost: '$100', voucher: true, href: 'https://aws.amazon.com/certification/certified-ai-practitioner/', figura: 'robot', tono: 'violeta' },
  { title: 'Solutions Architect', level: 'Associate', forWho: 'Cuando ya conoces los servicios y quieres diseñar soluciones con ellos.', minutes: 130, cost: '$150', voucher: false, href: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/', figura: 'servidor', tono: 'naranja' },
];
/** El plan de preparación de AWS, resumido. */
export const preparar = [
  { title: 'Conoce el examen', text: 'Lee la guía oficial y resuelve las preguntas de muestra.' },
  { title: 'Cubre lo que te falta', text: 'Toma los cursos y laboratorios de los temas que no domines.' },
  { title: 'Repasa por tema', text: 'Practica con preguntas parecidas a las del examen y vuelve a lo que falles.' },
  { title: 'Mide si ya puedes', text: 'Haz el examen de práctica oficial antes de reservar tu fecha.' },
];
