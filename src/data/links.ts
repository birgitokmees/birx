/** External URLs for organizations, schools, and partners */
export const orgUrls = {
  hairekeskus: 'https://www.hairekeskus.ee/',
  hairekeskus112: 'https://www.112.ee/',
  paasteamet: 'https://www.rescue.ee/',
  swedbank: 'https://www.swedbank.ee/',
  minuUnistustePaev: 'https://minuunistustepaev.ee/',
  tartu: 'https://www.ut.ee/',
  tlu: 'https://www.tlu.ee/',
  eaba: 'https://www.eaba.ee/',
  ebs: 'https://www.ebs.ee/',
  prPartner: 'https://www.prpartner.ee/',
  sisekaitseakadeemia: 'https://www.sisekaitseakadeemia.ee/',
  worldCleanupDay: 'https://www.letsdoitworld.org/',
} as const

export type OrgKey = keyof typeof orgUrls
