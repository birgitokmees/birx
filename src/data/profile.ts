import type { LocalizedText } from '../i18n'
import { orgUrls } from './links'

export const contact = {
  name: 'Birgit Okmees',
  phone: '+372 5133 060',
  email: 'birgit.okmees@gmail.com',
  linkedin: 'https://www.linkedin.com/in/birgit-okmees-bb687a15a/',
  location: 'Tallinn, Estonia',
}

export type Achievement = { et: string; en: string; url?: string }
export type Experience = {
  org: string
  orgEn: string
  orgUrl?: string
  role: string
  roleEn: string
  period: string
  periodEn: string
  highlights: Achievement[]
}
export type Project = {
  id: string
  title: string
  titleEn: string
  org: string
  orgUrl?: string
  url?: string
  mediaId?: string
  description: string
  descriptionEn: string
  tags: string[]
}
export type Framework = {
  name: string
  nameEn: string
  description: string
  descriptionEn: string
  steps: { et: string; en: string }[]
}

export const tagline: LocalizedText = {
  et: 'Aitan organisatsioonidel tugevdada tööandja brändi, töötajate kaasatust ja sisekommunikatsiooni.',
  en: 'Helping organizations strengthen employer brand, employee engagement, and internal communications.',
}

export const summary = {
  et: 'Kommunikatsiooni-, tööandja brändingu- ja projektijuhtimise ekspert enam kui 15-aastase kogemusega suurte organisatsioonide kommunikatsiooni, töötajakogemuse ja organisatsioonikultuuri arendamisel. Olen juhtinud tööandja brändingu programme, kommunikatsioonikampaaniaid, sisekommunikatsiooni arendust ja organisatsioonilisi muutusi toetavaid projekte — strateegiast teostuseni. Vabal ajal olen aktiivne spordis — sulgpall, jooks ja trepijooks — ja võistluslikkus kandub üle ka tööellu: eesmärgid, distsipliin ja soov olla parim versioon endast.',
  en: 'Communications, employer branding, and project management expert with 15+ years building internal communications, employee experience, and organizational culture in large, high-trust organizations. I lead employer branding programs, communication campaigns, and change initiatives — from strategy to execution. Outside work I stay active in badminton, running, and stair climbing — and that competitive drive carries into my professional life: clear goals, discipline, and the push to deliver my best.',
}

export const competencies = [
  { et: 'Tööandja bränding', en: 'Employer Branding' },
  { et: 'Strateegiline kommunikatsioon', en: 'Strategic Communications' },
  { et: 'Sisekommunikatsioon', en: 'Internal Communications' },
  { et: 'Muudatuste kommunikatsioon', en: 'Change Communications' },
  { et: 'Projekti- ja programmijuhtimine', en: 'Project & Program Management' },
  { et: 'Töötajakogemuse arendamine', en: 'Employee Experience' },
  { et: 'Juhtide ja kõneisikute nõustamine', en: 'Executive & Spokesperson Coaching' },
  { et: 'Digitaalkommunikatsioon', en: 'Digital Communications' },
  { et: 'Sisuloome ja storytelling', en: 'Content Strategy & Storytelling' },
  { et: 'AI-toega kommunikatsioon ja kiire prototüüpimine', en: 'AI-assisted communications & rapid prototyping' },
  { et: 'Sidusrühmade juhtimine', en: 'Stakeholder Management' },
]

export const achievements: Achievement[] = [
  {
    et: 'Käivitasin ja juhtisin Häirekeskuse brändisaadikute programmi, suurendades organisatsiooni nähtavust tööandjana ja tugevdades töötajate kaasatust.',
    en: 'Launched and led the Häirekeskus employee ambassador program, increasing employer visibility and strengthening employee advocacy.',
    url: orgUrls.hairekeskus,
  },
  {
    et: 'Juhtisin tööandja brändingu ja kommunikatsiooni projekte nii Häirekeskuses (~200 töötajat) kui Päästeametis (~3000 töötajat).',
    en: 'Led employer branding and communications projects at Häirekeskus (~200 employees) and the Estonian Rescue Board (~3,000 employees).',
    url: orgUrls.paasteamet,
  },
  {
    et: 'Nõustasin juhte ja eksperte meediasuhtluses, avalikus esinemises ja strateegiliste sõnumite kujundamisel — sh kriisikommunikatsiooni treeningud PR Partneri ja Sisekaitseakadeemiaga.',
    en: 'Coached leaders and subject-matter experts in media relations, public speaking, and strategic messaging — including crisis communication training with PR Partner.',
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_kaamera-ei-valeta-eile-sain-sellele-activity-7443328989638840320-PoQ5',
  },
  {
    et: 'Arendasin Päästeameti sisekommunikatsiooni strateegiat, kanaleid ja väljaandeid „Pääste Leht" ja „Pääste Elu".',
    en: 'Developed the Rescue Board internal communications strategy, channels, and publications including "Pääste Leht" and "Pääste Elu".',
    url: 'https://www.rescue.ee/files/P%C3%A4%C3%A4ste%20Elu/paaste-elu-2023.pdf',
  },
  {
    et: 'Toetasin Häirekeskuse domeenimuudatust (112.ee → hairekeskus.ee), peegeldades organisatsiooni laiemat rolli hädaabiteenusest kaugemale.',
    en: 'Supported Häirekeskus domain transition (112.ee → hairekeskus.ee), reflecting the organization\'s broader mission beyond emergency calls.',
    url: 'https://www.112.ee/et/uudised/haeirekeskus-liigub-uele-uuele-domeeninimele-ja-e-posti-aadressidele-170',
  },
  {
    et: 'Esindasin Swedbanki kontorivõrku ja kõnekeskust grupiülestes arendusprojektides, sh euro integreerimine pangabussi protsessidesse.',
    en: 'Represented Swedbank branch network and call center in group-level development projects, including Euro integration for mobile banking services.',
    url: orgUrls.swedbank,
  },
]

export const experience: Experience[] = [
  {
    org: 'Häirekeskus',
    orgEn: 'Estonian Emergency Response Centre',
    orgUrl: orgUrls.hairekeskus,
    role: 'Kommunikatsiooniekspert / Tööandja turunduse ekspert',
    roleEn: 'Communications Expert / Employer Marketing Expert',
    period: 'okt 2024 – praegu',
    periodEn: 'Oct 2024 – present',
    highlights: [
      {
        et: 'Käivitasin ja juhtisin brändisaadikute programmi, valmistades töötajaid ette organisatsiooni esindamiseks avalikel sündmustel ja värbamistegevustes.',
        en: 'Launched and led the employee ambassador program, preparing staff to represent the organization at public events and recruitment activities.',
      },
      {
        et: 'Juhtisin tööandja brändingu ja nähtavuse suurendamise projekte, sh sotsiaalmeedia ja digitaalkanalite sisu.',
        en: 'Led employer branding and visibility projects, including social media and digital channel content.',
      },
      {
        et: 'Nõustasin juhte ja kõneisikuid meediasuhtluses ning sõnumite väljatöötamisel.',
        en: 'Coached leaders and spokespeople in media relations and message development.',
      },
      {
        et: 'Toetasin organisatsiooni üleminekut uuele domeeninimele hairekeskus.ee.',
        en: 'Supported organizational transition to the hairekeskus.ee domain and rebranding communications.',
      },
    ],
  },
  {
    org: 'Päästeamet',
    orgEn: 'Estonian Rescue Board',
    orgUrl: orgUrls.paasteamet,
    role: 'Kommunikatsiooniosakonna nõunik',
    roleEn: 'Communications Advisor',
    period: 'märts 2020 – okt 2024',
    periodEn: 'Mar 2020 – Oct 2024',
    highlights: [
      {
        et: 'Juhtisin tööandja brändingu ja kommunikatsiooni projekte üle kogu organisatsiooni.',
        en: 'Led employer branding and communications projects across the entire organization.',
      },
      {
        et: 'Kavandasin ja juhtisin digitaalseid kommunikatsiooni- ja värbamiskampaaniaid.',
        en: 'Designed and led digital communication and recruitment campaigns.',
      },
      {
        et: 'Arendasin visuaalset identiteeti ja brändi, viisin läbi kommunikatsiooni- ja tööandja brändingu koolitusi.',
        en: 'Developed visual identity and brand, delivered communication and employer branding trainings.',
      },
    ],
  },
  {
    org: 'Päästeamet',
    orgEn: 'Estonian Rescue Board',
    orgUrl: orgUrls.paasteamet,
    role: 'Sisekommunikatsiooni ekspert',
    roleEn: 'Internal Communications Expert',
    period: 'okt 2014 – märts 2020',
    periodEn: 'Oct 2014 – Mar 2020',
    highlights: [
      {
        et: 'Juhtisin organisatsiooni sisekommunikatsiooni strateegilist arendamist.',
        en: 'Led strategic development of internal communications.',
      },
      {
        et: 'Toimetasin ja andsin välja väljaandeid „Pääste Leht" ja „Pääste Elu".',
        en: 'Edited and published "Pääste Leht" and "Pääste Elu" internal magazines.',
      },
      {
        et: 'Nõustasin juhtkonda ja väljapoole juhte, koostasin kõnesid ja kommunikatsiooniplaane.',
        en: 'Advised management and field managers, wrote speeches and communication plans.',
      },
      {
        et: 'Osalesin organisatsiooniliste muudatuste kommunikatsiooni planeerimisel ja elluviimisel.',
        en: 'Planned and executed change communications for organizational transformations.',
      },
    ],
  },
  {
    org: 'Swedbank',
    orgEn: 'Swedbank Estonia',
    orgUrl: orgUrls.swedbank,
    role: 'Arendusspetsialist',
    roleEn: 'Development Specialist',
    period: 'okt 2007 – okt 2011',
    periodEn: 'Oct 2007 – Oct 2011',
    highlights: [
      {
        et: 'Esindasin kontorivõrku ja kõnekeskust grupiülestes arendusprojektides.',
        en: 'Represented branch network and call center in group-level development projects.',
      },
      {
        et: 'Juhtisin sisekommunikatsiooni, avaldasin iganädalast uudiskirja ja analüüsisin võrgu tulemuslikkust.',
        en: 'Ran internal communications, published weekly newsletter, and analyzed branch network performance.',
      },
      {
        et: 'Vastutasin pangabussi teenuse juhtimise ja arendamise eest; juhtisin euro integreerimist protsessidesse ja töötajate koolitust.',
        en: 'Managed bank-on-wheel service; led Euro integration, employee training, and communication strategy.',
      },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'ambassador-program',
    title: 'Brändisaadikute programm',
    titleEn: 'Employee Ambassador Program',
    org: 'Häirekeskus',
    orgUrl: orgUrls.hairekeskus,
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_h%C3%A4irekeskus-igainimeneloeb-activity-7257825857623236610-Eb2m',
    mediaId: 'linkedin-hairekeskus-start',
    description:
      'Töötajate kaasamine organisatsiooni esindajatena avalikel sündmustel, värbamistegevustes ja tööandja brändi tugevdamisel. Programmi käivitamine, koolitused ja juhtimismudel.',
    descriptionEn:
      'Engaging employees as organizational representatives at public events, recruitment activities, and employer brand building. Program launch, training, and governance model.',
    tags: ['employer branding', 'ambassadors', 'engagement'],
  },
  {
    id: 'domain-transition',
    title: 'Domeenimuudatus ja brändi laiendamine',
    titleEn: 'Domain Transition & Brand Expansion',
    org: 'Häirekeskus',
    orgUrl: orgUrls.hairekeskus,
    url: 'https://www.112.ee/et/uudised/haeirekeskus-liigub-uele-uuele-domeeninimele-ja-e-posti-aadressidele-170',
    mediaId: 'hairekeskus-domain',
    description:
      'Kommunikatsiooni toetus üleminekul domeenilt 112.ee domeenile hairekeskus.ee, peegeldades Häirekeskuse laiemat rolli hädaabinumbrist kaugemale.',
    descriptionEn:
      'Communications support for transition from 112.ee to hairekeskus.ee, reflecting the broader role beyond the emergency number.',
    tags: ['rebranding', 'change comms', 'visibility'],
  },
  {
    id: 'employer-branding-campaigns',
    title: 'Tööandja brändingu kampaaniad',
    titleEn: 'Employer Branding Campaigns',
    org: 'Päästeamet',
    orgUrl: orgUrls.paasteamet,
    url: orgUrls.paasteamet,
    description:
      'Digitaalsed värbamis- ja kommunikatsioonikampaaniad, visuaalse identiteedi arendamine ning tööandja brändingu koolituste läbiviimine kogu organisatsioonis.',
    descriptionEn:
      'Digital recruitment and communication campaigns, visual identity development, and employer branding trainings across the organization.',
    tags: ['recruitment', 'digital', 'training'],
  },
  {
    id: 'internal-comms-strategy',
    title: 'Sisekommunikatsiooni strateegia',
    titleEn: 'Internal Communications Strategy',
    org: 'Päästeamet',
    orgUrl: orgUrls.paasteamet,
    url: 'https://www.rescue.ee/files/P%C3%A4%C3%A4ste%20Elu/paaste-elu-2023.pdf',
    mediaId: 'paaste-elu',
    description:
      'Sisekommunikatsiooni kanalite ja protsesside arendamine, väljaannete toimetamine ning muudatuste kommunikatsiooni juhtimine ~3000 töötajaga organisatsioonis.',
    descriptionEn:
      'Development of internal channels and processes, magazine publishing, and change communications in an organization of ~3,000 employees.',
    tags: ['internal comms', 'change', 'publishing'],
  },
  {
    id: 'dream-day',
    title: 'Minu Unistuste Päev',
    titleEn: 'My Dream Day Foundation',
    org: 'Vabatahtlik',
    orgUrl: orgUrls.minuUnistustePaev,
    url: 'https://minuunistustepaev.ee/unistused/mareki-unistuste-paev/',
    mediaId: 'marek-dream',
    description:
      'Heategevusfondi vabatahtikuna projektijuhtimine laste unistuste täitmise sündmustel (sh Mareki ja Chris-Liini unistuste päevad).',
    descriptionEn:
      'Volunteer project lead for children\'s dream fulfillment events at the charity foundation (including Marek\'s and Chris-Liini dream days).',
    tags: ['volunteer', 'events', 'storytelling'],
  },
  {
    id: 'euro-bank-on-wheels',
    title: 'Euro integreerimine pangabussis',
    titleEn: 'Euro Integration — Bank on Wheels',
    org: 'Swedbank',
    orgUrl: orgUrls.swedbank,
    url: orgUrls.swedbank,
    description:
      'Pangabussi teenuse protsesside uuendamine euro kasutuselevõtuks, töötajate koolitused ja kommunikatsioonistrateegia elluviimine.',
    descriptionEn:
      'Updating bank-on-wheel processes for Euro adoption, employee training, and communication strategy implementation.',
    tags: ['change', 'training', 'operations'],
  },
]

export const education: {
  school: string
  schoolEn: string
  url?: string
  degree: string
  degreeEn: string
  detail: string
  detailEn: string
}[] = [
  {
    school: 'Tartu Ülikool',
    schoolEn: 'University of Tartu',
    url: orgUrls.tartu,
    degree: 'Brändijuhtimine (MSc)',
    degreeEn: 'Brand Management (MSc)',
    detail: 'Strateegiline brändijuhtimine ja tulemuslikkuse hindamine',
    detailEn: 'Strategic brand management and performance evaluation',
  },
  {
    school: 'Tallinna Ülikool',
    schoolEn: 'Tallinn University',
    url: orgUrls.tlu,
    degree: 'Kommunikatsioonijuhtimine (MA)',
    degreeEn: 'Communication Management (MA)',
    detail: '',
    detailEn: '',
  },
  {
    school: 'Eesti-Ameerika Äriakadeemia',
    schoolEn: 'Estonian-American Business Academy',
    url: orgUrls.eaba,
    degree: 'Ärijuhtimine (BBA)',
    degreeEn: 'Business Administration (BBA)',
    detail: '',
    detailEn: '',
  },
]

export const certifications: { et: string; en: string; url?: string }[] = [
  {
    et: 'Projektijuhtimise meistriklass, EBS (2024–2025)',
    en: 'Project Management Masterclass, Estonian Business School (2024–2025)',
    url: 'https://www.linkedin.com/posts/birgit-okmees-bb687a15a_ebsexecutiveeducation-elukestevõpe-activity-7271793973512261633-Rwlh',
  },
]

export const volunteer: { et: string; en: string; url?: string }[] = [
  {
    et: 'MTÜ Minu Unistuste Päev — vabatahtlik, projektijuht',
    en: 'My Dream Day NGO — volunteer, project lead',
    url: orgUrls.minuUnistustePaev,
  },
  {
    et: 'World Cleanup Day — storyteller',
    en: 'World Cleanup Day — storyteller',
    url: orgUrls.worldCleanupDay,
  },
  { et: 'Luksemburgi Eesti Kool — ajakirjanduse õpetaja', en: 'Luxembourg Estonian School — journalism teacher' },
  { et: 'Ajaleht „Mõnikord" — toimetaja ja väljaandja', en: 'Newspaper "Mõnikord" — editor and publisher' },
]

export const languages = [
  { et: 'Eesti keel — emakeel', en: 'Estonian — native' },
  { et: 'Inglise keel — väga hea', en: 'English — fluent' },
  { et: 'Vene keel — suhtlustasemel', en: 'Russian — conversational' },
]

export const sports: {
  intro: LocalizedText
  disciplines: LocalizedText[]
  traits: LocalizedText[]
} = {
  intro: {
    et: 'Sport on minu jaoks rohkem kui harrastus — see on võistluslikkus, distsipliin ja pidev areng. Sama energia, mis treeneri juures või rajal, toob kaasa ka töös: eesmärgid, vastupidavus ja soov tulemusi saavutada.',
    en: 'Sport is more than a hobby for me — it is competitiveness, discipline, and continuous improvement. The same energy I bring to training or a race shows up at work: goals, resilience, and a drive to deliver results.',
  },
  disciplines: [
    { et: 'Sulgpall', en: 'Badminton' },
    { et: 'Jooks', en: 'Running' },
    { et: 'Trepijooks', en: 'Stair climbing / tower running' },
  ],
  traits: [
    { et: 'Võistluslik meelelaad', en: 'Competitive by nature' },
    { et: 'Eesmärgipõhine', en: 'Goal-oriented' },
    { et: 'Vastupidav ja järjepidev', en: 'Resilient and consistent' },
    { et: 'Meeskonnamängija', en: 'Team player' },
  ],
}

export const frameworks: Framework[] = [
  {
    name: 'Töötajakogemuse lend',
    nameEn: 'Employee Experience Flywheel',
    description: 'Kuidas tööandja bränd kasvab seestpoolt väljapoole.',
    descriptionEn: 'How employer brand grows from the inside out.',
    steps: [
      { et: 'Usaldus ja läbipaistvus juhtkonnalt', en: 'Trust and transparency from leadership' },
      { et: 'Kaasamine ja kuulamine', en: 'Inclusion and listening' },
      { et: 'Töötajate ambassadoorlus', en: 'Employee advocacy' },
      { et: 'Väline nähtavus ja värbamine', en: 'External visibility and recruitment' },
    ],
  },
  {
    name: 'Muudatuste kommunikatsiooni raamistik',
    nameEn: 'Change Communication Framework',
    description: 'Viis sammu, mis vähendavad muutuste vastupanu.',
    descriptionEn: 'Five steps that reduce resistance to change.',
    steps: [
      { et: 'Miks — selgita põhjus', en: 'Why — explain the reason' },
      { et: 'Mis — kirjelda muutust', en: 'What — describe the change' },
      { et: 'Kuidas — too konkreetsed sammud', en: 'How — provide concrete steps' },
      { et: 'Kes — määra vastutajad', en: 'Who — assign ownership' },
      { et: 'Millal — sea ajakava ja tagasiside tsüklid', en: 'When — set timeline and feedback loops' },
    ],
  },
  {
    name: 'Tööandja brändi püramiid',
    nameEn: 'Employer Brand Pyramid',
    description: 'Alus kihist kuni välise maineni.',
    descriptionEn: 'From foundation to external reputation.',
    steps: [
      { et: 'Kultuur ja väärtused (alus)', en: 'Culture and values (foundation)' },
      { et: 'Töötajakogemus ja EVP', en: 'Employee experience and EVP' },
      { et: 'Sisekommunikatsioon', en: 'Internal communications' },
      { et: 'Töötajate advokaat', en: 'Employee advocacy' },
      { et: 'Väline tööandja maine', en: 'External employer reputation' },
    ],
  },
]
