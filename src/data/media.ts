import type { LocalizedText } from '../i18n'

export type MediaCategory = 'personal' | 'work' | 'volunteer' | 'learning'

export type MediaItem = {
  id: string
  type: 'photo' | 'link'
  category: MediaCategory
  image?: string
  title: LocalizedText
  caption: LocalizedText
  alt: LocalizedText
  url?: string
  source?: LocalizedText
  year?: string
}

export const mediaPhotos: MediaItem[] = [
  {
    id: 'stone-lookout',
    type: 'photo',
    category: 'personal',
    image: '/media/stone-lookout.png',
    title: { et: 'Vaateplatvorm', en: 'Scenic lookout' },
    caption: {
      et: 'Reis ja avastamine — energia, mis toetab ka tööalast loovust ja julgust.',
      en: 'Travel and exploration — energy that supports creativity and courage at work too.',
    },
    alt: {
      et: 'Birgit Okmees naeratab kiviseinte vahel välisõhus, taevas taustal',
      en: 'Birgit Okmees smiling outdoors between stone walls with blue sky behind',
    },
    year: '2026',
  },
  {
    id: 'cafe',
    type: 'photo',
    category: 'personal',
    image: '/media/cafe.png',
    title: { et: 'Suvine kohvik', en: 'Summer café' },
    caption: {
      et: 'Sotsiaalne ja avatud — samu väärtusi toon ka tööandja brändi ja sisekommunikatsiooni töösse.',
      en: 'Social and open — the same values I bring to employer branding and internal communications.',
    },
    alt: {
      et: 'Birgit Okmees istub välikohvikus ja naeratab kaamera poole',
      en: 'Birgit Okmees seated at an outdoor café smiling toward the camera',
    },
    year: '2026',
  },
  {
    id: 'poolside',
    type: 'photo',
    category: 'personal',
    image: '/media/poolside.png',
    title: { et: 'Taastumine ja rütm', en: 'Recovery & rhythm' },
    caption: {
      et: 'Taastumine on osa sportlasest — sama tasakaal aitab hoida energiat ka kiiresti muutuvas töökeskkonnas.',
      en: 'Recovery is part of being an athlete — the same balance sustains energy in fast-changing work environments.',
    },
    alt: {
      et: 'Birgit Okmees basseini servas päikselisel päeval',
      en: 'Birgit Okmees relaxing at the edge of a swimming pool on a sunny day',
    },
    year: '2026',
  },
  {
    id: 'hillside',
    type: 'photo',
    category: 'personal',
    image: '/media/hillside.png',
    title: { et: 'Jooks ja loodus', en: 'Running & nature' },
    caption: {
      et: 'Jooks ja liikumine looduses — sama vastupidavus, mida toon ka projektidesse ja muutuste juhtimisse.',
      en: 'Running and moving in nature — the same endurance I bring to projects and change leadership.',
    },
    alt: {
      et: 'Birgit Okmees seisab kivisel nõlval rohelise maastiku ja mere vaatega',
      en: 'Birgit Okmees standing on a rocky hillside with green landscape and sea view',
    },
    year: '2026',
  },
]

export const mediaLinks: MediaItem[] = [
  {
    id: 'linkedin-profile',
    type: 'link',
    category: 'work',
    title: {
      et: 'LinkedIn profiil',
      en: 'LinkedIn profile',
    },
    caption: {
      et: 'Professionaalne profiil — tööandja bränding, kommunikatsioon, projektijuhtimine ja avalikud postitused.',
      en: 'Professional profile — employer branding, communications, project management, and public posts.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.linkedin.com/in/birgit-okmees-bb687a15a/',
    source: { et: 'LinkedIn', en: 'LinkedIn' },
    year: '',
  },
  {
    id: 'hairekeskus-domain',
    type: 'link',
    category: 'work',
    title: {
      et: 'Häirekeskuse domeenimuudatus',
      en: 'Häirekeskus domain transition',
    },
    caption: {
      et: 'Kommunikatsiooni toetus üleminekul domeenilt 112.ee domeenile hairekeskus.ee — kajastab organisatsiooni laiemat rolli.',
      en: 'Communications support for transition from 112.ee to hairekeskus.ee — reflecting the organization\'s broader role.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.112.ee/et/uudised/haeirekeskus-liigub-uele-uuele-domeeninimele-ja-e-posti-aadressidele-170',
    source: { et: 'Häirekeskus', en: 'Häirekeskus' },
    year: '2026',
  },
  {
    id: 'hairekeskus-112-day',
    type: 'link',
    category: 'work',
    title: {
      et: 'Euroopa 112 päeva tunnustus',
      en: 'European 112 Day recognition',
    },
    caption: {
      et: 'Tööandja turunduse ekspert ja meediakontakt Häirekeskuse 112 päeva kommunikatsioonis.',
      en: 'Employer marketing expert and media contact for Häirekeskus 112 Day communications.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.112.ee/et/uudised/haeirekeskus-tunnustab-ka-kaeesoleval-aastal-112-paeeval-eeskujuliku-haedaabikone-teinud-lapsi-168',
    source: { et: 'Häirekeskus', en: 'Häirekeskus' },
    year: '2026',
  },
  {
    id: 'paaste-elu',
    type: 'link',
    category: 'work',
    title: {
      et: 'Pääste Elu peatoimetaja',
      en: 'Editor-in-chief, Pääste Elu',
    },
    caption: {
      et: 'Päästeameti siseajakirja peatoimetaja — sisekommunikatsiooni ja storytelling kogemus tuhandete töötajateni.',
      en: 'Editor-in-chief of the Rescue Board internal magazine — internal comms and storytelling reaching thousands of employees.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.rescue.ee/files/P%C3%A4%C3%A4ste%20Elu/paaste-elu-2023.pdf',
    source: { et: 'Päästeamet', en: 'Estonian Rescue Board' },
    year: '2023',
  },
  {
    id: 'marek-dream',
    type: 'link',
    category: 'volunteer',
    title: {
      et: 'Mareki unistuste päev',
      en: "Marek's dream day",
    },
    caption: {
      et: 'Projektijuht MTÜ Minu Unistuste Päev — lapse unistuse täitmise sündmuse korraldamine.',
      en: 'Project lead at My Dream Day NGO — organizing a child\'s dream fulfillment event.',
    },
    alt: { et: '', en: '' },
    url: 'https://minuunistustepaev.ee/unistused/mareki-unistuste-paev/',
    source: { et: 'Minu Unistuste Päev', en: 'My Dream Day' },
    year: '',
  },
  {
    id: 'chris-liini-dream',
    type: 'link',
    category: 'volunteer',
    title: {
      et: 'Chris-Liini unistuste päev',
      en: "Chris-Liini's dream day",
    },
    caption: {
      et: 'Projektijuht heategevusfondi unistuste päeva korraldamisel.',
      en: 'Project lead organizing a charity foundation dream day event.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.minuunistustepaev.ee/unistused/chris-liini-unistuste-paev/',
    source: { et: 'Minu Unistuste Päev', en: 'My Dream Day' },
    year: '',
  },
  {
    id: 'volunteers-list',
    type: 'link',
    category: 'volunteer',
    title: {
      et: 'Minu Unistuste Päev vabatahtik',
      en: 'My Dream Day volunteer',
    },
    caption: {
      et: 'Avalikult tunnustatud vabatahtik fondi vabatahtlike nimekirjas.',
      en: 'Publicly listed volunteer on the foundation\'s volunteer roster.',
    },
    alt: { et: '', en: '' },
    url: 'https://minuunistustepaev.ee/vabatahtlikud/',
    source: { et: 'Minu Unistuste Päev', en: 'My Dream Day' },
    year: '',
  },
  {
    id: 'linkedin-camera',
    type: 'link',
    category: 'learning',
    title: {
      et: 'Kaamera ei valeta — meediatreening',
      en: 'Camera doesn\'t lie — media training',
    },
    caption: {
      et: 'Kriisikommunikatsiooni ja meediasuhtluse treening PR Partneri ja Sisekaitseakadeemiaga.',
      en: 'Crisis communication and media relations training with PR Partner at the Internal Security Academy.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_kaamera-ei-valeta-eile-sain-sellele-activity-7443328989638840320-PoQ5',
    source: { et: 'LinkedIn', en: 'LinkedIn' },
    year: '2025',
  },
  {
    id: 'linkedin-ebs',
    type: 'link',
    category: 'learning',
    title: {
      et: 'EBS projektijuhtimise meistriklass',
      en: 'EBS Project Management Masterclass',
    },
    caption: {
      et: 'Projektijuhtimise programmi lõpetamine — SCRUM, PMI, IPMA ja meeskonna juhtimine.',
      en: 'Completed project management program — SCRUM, PMI, IPMA, and team leadership.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_ebsexecutiveeducation-elukestevõpe-activity-7271793973512261633-Rwlh',
    source: { et: 'LinkedIn · EBS', en: 'LinkedIn · EBS' },
    year: '2025',
  },
  {
    id: 'linkedin-hairekeskus-start',
    type: 'link',
    category: 'work',
    title: {
      et: 'Algus Häirekeskuses',
      en: 'Starting at Häirekeskus',
    },
    caption: {
      et: 'Kommunikatsiooniosakonna eksperdina — jätkamine missioonipõhises organisatsioonis.',
      en: 'Joining as communications expert — continuing mission-driven work.',
    },
    alt: { et: '', en: '' },
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_h%C3%A4irekeskus-igainimeneloeb-activity-7257825857623236610-Eb2m',
    source: { et: 'LinkedIn', en: 'LinkedIn' },
    year: '2024',
  },
]

export const allMedia = [...mediaPhotos, ...mediaLinks]

export const categoryLabels: Record<MediaCategory, LocalizedText> = {
  personal: { et: 'Isiklik', en: 'Personal' },
  work: { et: 'Töö ja avalikud teated', en: 'Work & public' },
  volunteer: { et: 'Vabatahtlik', en: 'Volunteer' },
  learning: { et: 'Õppimine ja areng', en: 'Learning' },
}
