/** Otros grupos de la comunidad AWS en Ecuador, por ciudad. `id` es su dirección en Meetup y `en`, su ciudad en el mapa si no es la de la zona. Revisado el 2026-12-31. */
import type { Tono } from '../lib/topics';

export const comunidad: { ciudad: string; tono: Tono; grupos: { name: string; id: string; en?: string }[] }[] = [
  {
    ciudad: 'Guayaquil',
    tono: 'verde',
    grupos: [
      { name: 'Universidad de Guayaquil', id: 'aws-sbg-at-university-of-guayaquil' },
      { name: 'Universidad Católica', id: 'aws-sbg-at-catholic-university-of-santiago-de-guayaquil' },
      { name: 'Universidad Bolivariana', id: 'aws-sbg-at-bolivarian-uni-higher-inst-of-tech-naval-campus' },
      { name: 'Universidad Agraria', id: 'aws-sbg-at-agrarian-university-of-ecuador-guayaquil-campus' },
      { name: 'User Group Ecuador', id: 'aws-ecuador' },
      { name: 'User Group Women', id: 'aws-women-ecuador' },
      { name: 'User Group Security', id: 'aws-user-group-security-ecuador' },
    ],
  },
  {
    ciudad: 'Quito',
    tono: 'azul',
    grupos: [
      { name: 'Politécnica Nacional', id: 'aws-sbg-at-national-polytechnic-school' },
      { name: 'San Francisco', id: 'aws-sbg-at-san-francisco-de-quito-university' },
      { name: 'UDLA', id: 'aws-sbg-at-univ-of-the-americas-udla-park-campus' },
      { name: 'Universidad Central', id: 'aws-sbg-at-central-university-of-ecuador-quito-main-campus' },
      { name: 'UIDE', id: 'aws-sbg-at-international-university-of-ecuador-quito-campus' },
      { name: 'PUCE', id: 'aws-sbg-at-pontifical-cath-univ-of-ecuador-quito-campus' },
      { name: 'User Group Quito', id: 'aws-user-group-quito' },
    ],
  },
  {
    ciudad: 'Cuenca',
    tono: 'naranja',
    grupos: [
      { name: 'Universidad de Cuenca', id: 'aws-sbg-at-university-of-cuenca-balzay-campus' },
      { name: 'Politécnica Salesiana', id: 'aws-sbg-at-salesian-poly-uni-sede-matriz-cuenca' },
    ],
  },
  {
    ciudad: 'Resto del país',
    tono: 'violeta',
    grupos: [
      { name: 'ESPE, Sangolquí', en: 'Sangolquí', id: 'aws-sbg-at-university-of-fuerzas-armadas-online-campus' },
      { name: 'UTPL, Loja', en: 'Loja', id: 'aws-sbg-at-private-technical-university-of-loja' },
      { name: 'ESPOCH, Riobamba', en: 'Riobamba', id: 'aws-sbg-at-polytechnic-higher-school-of-chimborazo' },
      { name: 'Técnica de Machala', en: 'Machala', id: 'aws-sbg-at-technical-university-of-machal-campus-matriz' },
      { name: 'UNEMI, Milagro', en: 'Milagro', id: 'aws-sbg-at-state-university-of-milagro-milagro-main-campus' },
      { name: 'ULEAM, Manta', en: 'Manta', id: 'aws-sbg-at-universidad-laica-eloy-alfaro-de-manabi' },
      { name: 'Técnica del Norte, Ibarra', en: 'Ibarra', id: 'aws-sbg-at-technical-university-of-the-north' },
      { name: 'Yachay Tech, Urcuquí', en: 'Urcuquí', id: 'aws-sbg-at-yachay-tech-university' },
      { name: 'Politécnica del Carchi, Tulcán', en: 'Tulcán', id: 'aws-sbg-at-carchi-state-polytechnic-university' },
    ],
  },
];
