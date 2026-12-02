import {event} from './event'
import {news} from './news'
import {imageWithAlt} from './objects/imageWithAlt'
import {link} from './objects/link'
import {richText} from './objects/richText'
import {speaker} from './objects/speaker'
import {teamTerm} from './objects/teamTerm'
import {venue} from './objects/venue'
import {siteSettings} from './siteSettings'
import {sponsor} from './sponsor'
import {talk} from './talk'
import {teamMember} from './teamMember'

export const schemaTypes = [
  // Documentos
  event,
  talk,
  teamMember,
  news,
  sponsor,
  siteSettings,
  // Objetos reutilizables
  imageWithAlt,
  link,
  venue,
  speaker,
  teamTerm,
  richText,
]
