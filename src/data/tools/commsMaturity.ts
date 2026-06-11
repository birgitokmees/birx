export type MaturityQuestion = {
  id: string
  et: string
  en: string
  category: 'leadership' | 'channels' | 'change' | 'feedback' | 'governance'
}

export const commsMaturityQuestions: MaturityQuestion[] = [
  {
    id: 'l1',
    et: 'Juhtkond kommunikeerib regulaarselt kogu organisatsiooniga',
    en: 'Leadership communicates regularly with the entire organization',
    category: 'leadership',
  },
  {
    id: 'l2',
    et: 'Juhtidel on selged sõnumid ja ühtne keel',
    en: 'Leaders have clear messages and consistent language',
    category: 'leadership',
  },
  {
    id: 'c1',
    et: 'Kommunikatsioonikanalid on dokumenteeritud ja omandatud',
    en: 'Communication channels are documented and owned',
    category: 'channels',
  },
  {
    id: 'c2',
    et: 'Töötajad teavad, kust infot otsida',
    en: 'Employees know where to find information',
    category: 'channels',
  },
  {
    id: 'c3',
    et: 'Sisuloome on planeeritud, mitte reaktiivne',
    en: 'Content is planned, not reactive',
    category: 'channels',
  },
  {
    id: 'ch1',
    et: 'Muudatuste kommunikatsioon on planeeritud enne teavitamist',
    en: 'Change communications are planned before announcements',
    category: 'change',
  },
  {
    id: 'ch2',
    et: 'Töötajad saavad muudatuste kohta küsimusi esitada',
    en: 'Employees can ask questions about changes',
    category: 'change',
  },
  {
    id: 'f1',
    et: 'Tagasiside kogumine on süsteemne',
    en: 'Feedback collection is systematic',
    category: 'feedback',
  },
  {
    id: 'f2',
    et: 'Tagasisidele reageeritakse ja seda jagatakse',
    en: 'Feedback is acted on and shared back',
    category: 'feedback',
  },
  {
    id: 'g1',
    et: 'Kommunikatsioonil on selge vastutaja või meeskond',
    en: 'Communications has clear ownership or team',
    category: 'governance',
  },
  {
    id: 'g2',
    et: 'Kommunikatsiooni mõju mõõdetakse',
    en: 'Communication impact is measured',
    category: 'governance',
  },
  {
    id: 'g3',
    et: 'Kommunikatsioon on osa strateegilistest otsustest',
    en: 'Communications is part of strategic decisions',
    category: 'governance',
  },
]

export type MaturityLevel = {
  level: number
  name: string
  nameEn: string
  description: string
  descriptionEn: string
  nextSteps: { et: string; en: string }[]
}

export function getMaturityLevel(avgScore: number, lang: 'et' | 'en'): MaturityLevel {
  const levels: MaturityLevel[] = [
    {
      level: 1,
      name: 'Reaktiivne',
      nameEn: 'Reactive',
      description: 'Kommunikatsioon sõltub üksikutest inimestest. Infot jagatakse vajaduse korral, ilma plaanita.',
      descriptionEn: 'Communication depends on individuals. Information is shared ad hoc without planning.',
      nextSteps: [
        { et: 'Määrake kommunikatsiooni vastutaja', en: 'Assign a communications owner' },
        { et: 'Looge kanalite kaart (kus, mida, kellele)', en: 'Create a channel map (where, what, to whom)' },
        { et: 'Alustage igakuist juhtkonna uuendust', en: 'Start a monthly leadership update' },
      ],
    },
    {
      level: 2,
      name: 'Struktureeritud',
      nameEn: 'Structured',
      description: 'Põhikanalid on olemas, kuid järjepidevus ja mõõtmine on nõrgad.',
      descriptionEn: 'Core channels exist, but consistency and measurement are weak.',
      nextSteps: [
        { et: 'Planeerige sisukalender kvartaliks ette', en: 'Plan a quarterly content calendar' },
        { et: 'Loo muudatuste kommunikatsiooni mall', en: 'Create a change communication template' },
        { et: 'Lisa tagasiside mehhanism', en: 'Add a feedback mechanism' },
      ],
    },
    {
      level: 3,
      name: 'Proaktiivne',
      nameEn: 'Proactive',
      description: 'Kommunikatsioon toetab strateegiat. Juhtkond on kaasatud, kanalid toimivad.',
      descriptionEn: 'Communications supports strategy. Leadership is engaged, channels work.',
      nextSteps: [
        { et: 'Mõõtke kanalite kasutust ja kaasatust', en: 'Measure channel usage and engagement' },
        { et: 'Koolitage juhte kommunikeerijatena', en: 'Train leaders as communicators' },
        { et: 'Integreerige kommunikatsioon muutuste juhtimisse', en: 'Integrate comms into change management' },
      ],
    },
    {
      level: 4,
      name: 'Strateegiline',
      nameEn: 'Strategic',
      description: 'Kommunikatsioon on organisatsiooni võimekus. Andmepõhine optimeerimine ja kahesuunaline dialoog.',
      descriptionEn: 'Communication is an organizational capability. Data-driven optimization and two-way dialogue.',
      nextSteps: [
        { et: 'Seo kommunikatsioon töötajakogemuse KPI-dega', en: 'Link communications to employee experience KPIs' },
        { et: 'Arendage sisemisi kommunikatsiooniambassadooride võrgustikku', en: 'Develop internal comms ambassador network' },
        { et: 'Dokumenteerige ja jagage parimaid praktikaid', en: 'Document and share best practices' },
      ],
    },
    {
      level: 5,
      name: 'Integreeritud',
      nameEn: 'Integrated',
      description: 'Kommunikatsioon on osa kultuurist. Iga juht on kommunikaator, tagasiside on loomulik.',
      descriptionEn: 'Communication is part of culture. Every leader is a communicator, feedback is natural.',
      nextSteps: [
        { et: 'Jätkake mõõtmist ja optimeerimist', en: 'Continue measuring and optimizing' },
        { et: 'Mentoreerige teisi organisatsioone', en: 'Mentor other organizations' },
        { et: 'Uurige uusi kanaleid ja formaate', en: 'Explore new channels and formats' },
      ],
    },
  ]

  let index = 0
  if (avgScore >= 4.5) index = 4
  else if (avgScore >= 3.5) index = 3
  else if (avgScore >= 2.5) index = 2
  else if (avgScore >= 1.5) index = 1

  const level = levels[index]
  return {
    ...level,
    name: lang === 'et' ? level.name : level.nameEn,
    description: lang === 'et' ? level.description : level.descriptionEn,
  }
}
