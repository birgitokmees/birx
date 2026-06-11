export type QuestionOption = { value: number; et: string; en: string }

export type Question = {
  id: string
  et: string
  en: string
  options: QuestionOption[]
}

export const employerBrandQuestions: Question[] = [
  {
    id: 'evp',
    et: 'Kas teil on dokumenteeritud tööandja väärtuspakkumine (EVP)?',
    en: 'Do you have a documented Employee Value Proposition (EVP)?',
    options: [
      { value: 0, et: 'Ei, puudub täielikult', en: 'No, not at all' },
      { value: 1, et: 'Osaliselt, aga mitte kirjalikult', en: 'Partially, but not written down' },
      { value: 2, et: 'Jah, aga vajab uuendamist', en: 'Yes, but needs updating' },
      { value: 3, et: 'Jah, ajakohane ja teadaolev', en: 'Yes, current and well-known' },
    ],
  },
  {
    id: 'recommend',
    et: 'Kas töötajad soovitaksid teie ettevõtet sõbrale töökohana?',
    en: 'Would employees recommend your company as a place to work?',
    options: [
      { value: 0, et: 'Ei tea / ei mõõda', en: "Don't know / don't measure" },
      { value: 1, et: 'Vähesed soovitaksid', en: 'Few would recommend' },
      { value: 2, et: 'Enamik soovitaksid', en: 'Most would recommend' },
      { value: 3, et: 'Aktiivselt soovitavad ja jagavad', en: 'Actively recommend and share' },
    ],
  },
  {
    id: 'leadership',
    et: 'Kui regulaarselt suhtleb juhtkond töötajatega?',
    en: 'How regularly does leadership communicate with employees?',
    options: [
      { value: 0, et: 'Harva või ainult kriisides', en: 'Rarely or only in crises' },
      { value: 1, et: 'Kord kvartalis', en: 'Once per quarter' },
      { value: 2, et: 'Kord kuus', en: 'Once per month' },
      { value: 3, et: 'Regulaarselt ja kahesuunaliselt', en: 'Regularly and two-way' },
    ],
  },
  {
    id: 'onboarding',
    et: 'Kas onboarding kajastab ettevõtte kultuuri ja väärtusi?',
    en: 'Does onboarding reflect company culture and values?',
    options: [
      { value: 0, et: 'Puudub struktureeritud onboarding', en: 'No structured onboarding' },
      { value: 1, et: 'Ainult administratiivne', en: 'Administrative only' },
      { value: 2, et: 'Sisaldab kultuuri elemente', en: 'Includes culture elements' },
      { value: 3, et: 'Terviklik kultuuri- ja brändikogemus', en: 'Comprehensive culture and brand experience' },
    ],
  },
  {
    id: 'social',
    et: 'Kas töötajad jagavad ettevõtte sisu sotsiaalmeedias?',
    en: 'Do employees share company content on social media?',
    options: [
      { value: 0, et: 'Mitte kunagi', en: 'Never' },
      { value: 1, et: 'Harva, ilma julgustamiseta', en: 'Rarely, without encouragement' },
      { value: 2, et: 'Mõnikord, kui küsitakse', en: 'Sometimes when asked' },
      { value: 3, et: 'Regulaarselt, sh ambassadooride programm', en: 'Regularly, including ambassador program' },
    ],
  },
  {
    id: 'careers',
    et: 'Kas karjäärileht ja värbamiskommunikatsioon peegeldavad tegelikku töökogemust?',
    en: 'Do career pages and recruitment comms reflect the real employee experience?',
    options: [
      { value: 0, et: 'Ei, suur lõhe lubaduse ja reaalsuse vahel', en: 'No, big gap between promise and reality' },
      { value: 1, et: 'Osaliselt', en: 'Partially' },
      { value: 2, et: 'Enamasti jah', en: 'Mostly yes' },
      { value: 3, et: 'Töötajad aitavad sisu luua', en: 'Employees help create content' },
    ],
  },
  {
    id: 'engagement',
    et: 'Kas mõõdate töötajate kaasatust regulaarselt?',
    en: 'Do you measure employee engagement regularly?',
    options: [
      { value: 0, et: 'Ei', en: 'No' },
      { value: 1, et: 'Harva (aastas või harvem)', en: 'Rarely (annually or less)' },
      { value: 2, et: 'Kord või kaks aastas', en: 'Once or twice a year' },
      { value: 3, et: 'Regulaarselt koos tegevuspunktidega', en: 'Regularly with action items' },
    ],
  },
  {
    id: 'culture',
    et: 'Kas kultuur ja väärtused on igapäevases töös nähtavad?',
    en: 'Are culture and values visible in daily work?',
    options: [
      { value: 0, et: 'Ainult seinakirjas', en: 'Only on the wall' },
      { value: 1, et: 'Juhtkonna tasemel', en: 'At leadership level' },
      { value: 2, et: 'Enamikus meeskondades', en: 'In most teams' },
      { value: 3, et: 'Kõikjal, sh tunnustus ja otsustes', en: 'Everywhere, including recognition and decisions' },
    ],
  },
  {
    id: 'retention',
    et: 'Kuidas on teie ettevõtte töötajate turnover võrreldes valdkonnaga?',
    en: 'How is your employee turnover compared to the industry?',
    options: [
      { value: 0, et: 'Märksa kõrgem', en: 'Significantly higher' },
      { value: 1, et: 'Veidi kõrgem', en: 'Slightly higher' },
      { value: 2, et: 'Keskmine', en: 'Average' },
      { value: 3, et: 'Madalam kui valdkonnas', en: 'Lower than industry' },
    ],
  },
  {
    id: 'feedback',
    et: 'Kas töötajad saavad anda anonüümset tagasisidet?',
    en: 'Can employees give anonymous feedback?',
    options: [
      { value: 0, et: 'Ei', en: 'No' },
      { value: 1, et: 'Ainult otse juhile', en: 'Only directly to manager' },
      { value: 2, et: 'Jah, aga harva kasutatakse', en: 'Yes, but rarely used' },
      { value: 3, et: 'Jah, aktiivne tagasiside kultuur', en: 'Yes, active feedback culture' },
    ],
  },
]

export function getEmployerBrandResult(score: number, lang: 'et' | 'en') {
  const max = employerBrandQuestions.length * 3
  const pct = Math.round((score / max) * 100)

  if (pct < 35) {
    return {
      pct,
      level: lang === 'et' ? 'Algfaas' : 'Early Stage',
      color: 'text-red-400',
      bg: 'bg-red-500/20',
      summary:
        lang === 'et'
          ? 'Tööandja bränd vajab tugevat alustamist. Keskenduge EVP loomisele, juhtkonna kommunikatsioonile ja töötajate kuulamisele.'
          : 'Employer brand needs a strong foundation. Focus on EVP creation, leadership communication, and employee listening.',
      priorities:
        lang === 'et'
          ? [
              'Kirjutage tööandja väärtuspakkumine (EVP) koos juhtkonnaga',
              'Alustage regulaarse juhtkonna kommunikatsiooniga',
              'Viige läbi esimene töötajate kaasatuse uuring',
            ]
          : [
              'Document your Employee Value Proposition with leadership',
              'Start regular leadership communications',
              'Conduct your first employee engagement survey',
            ],
    }
  }
  if (pct < 60) {
    return {
      pct,
      level: lang === 'et' ? 'Arendamisel' : 'Developing',
      color: 'text-honey',
      bg: 'bg-honey/20',
      summary:
        lang === 'et'
          ? 'Alused on olemas, kuid järjepidevus ja mõõtmine vajavad tugevdamist. Töötajate advokaatlus on suurim kasvuvõimalus.'
          : 'Foundations exist, but consistency and measurement need strengthening. Employee advocacy is the biggest growth opportunity.',
      priorities:
        lang === 'et'
          ? [
              'Ühtlustage värbamiskommunikatsiooni ja tegelikku töökogemust',
              'Käivitage brändisaadikute programm',
              'Seadke KPI-d kaasatusele ja turnoverile',
            ]
          : [
              'Align recruitment messaging with real employee experience',
              'Launch an employee ambassador program',
              'Set KPIs for engagement and turnover',
            ],
    }
  }
  if (pct < 80) {
    return {
      pct,
      level: lang === 'et' ? 'Tugev' : 'Strong',
      color: 'text-accent',
      bg: 'bg-accent/20',
      summary:
        lang === 'et'
          ? 'Hea positsioon. Järgmine samm on skaleerimine — töötajate advokaatlus ja andmepõhine optimeerimine.'
          : 'Good position. Next step is scaling — employee advocacy and data-driven optimization.',
      priorities:
        lang === 'et'
          ? [
              'Skaleerige ambassadooride programmi',
              'Loo töötajate lood värbamiskanalitesse',
              'Seo tööandja bränd värbamise ROI-ga',
            ]
          : [
              'Scale the ambassador program',
              'Add employee stories to recruitment channels',
              'Connect employer brand to recruitment ROI',
            ],
    }
  }
  return {
    pct,
    level: lang === 'et' ? 'Eeskujulik' : 'Exemplary',
    color: 'text-sage-soft',
    bg: 'bg-sage/20',
    summary:
      lang === 'et'
        ? 'Tööandja bränd on tugev ja järjepidev. Hoidke momentumit ja jagage kogemust.'
        : 'Employer brand is strong and consistent. Maintain momentum and share your approach.',
    priorities:
      lang === 'et'
        ? [
            'Dokumenteerige parimad praktikad',
            'Mõõtke värbamise kulu ja kvaliteeti',
            'Arendage töötajaid brändisaadikutena edasi',
          ]
        : [
            'Document best practices',
            'Measure recruitment cost and quality',
            'Develop employees as brand ambassadors further',
          ],
  }
}
