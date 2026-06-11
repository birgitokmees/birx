export type AmbassadorInput = {
  companySize: string
  goal: string
  channels: string[]
  hasEvp: boolean
  leadershipSupport: string
}

export type AmbassadorBlueprint = {
  phases: { title: string; titleEn: string; duration: string; durationEn: string; tasks: { et: string; en: string }[] }[]
  kpis: { et: string; en: string }[]
  governance: { et: string; en: string }[]
  risks: { et: string; en: string }[]
}

export function generateAmbassadorBlueprint(input: AmbassadorInput): AmbassadorBlueprint {
  const isSmall = input.companySize === '20-50' || input.companySize === '51-100'
  const ambassadorCount = isSmall ? '5–8' : input.companySize === '101-250' ? '10–15' : '15–25'

  const phases = [
    {
      title: 'Ettevalmistus',
      titleEn: 'Preparation',
      duration: 'Nädalad 1–2',
      durationEn: 'Weeks 1–2',
      tasks: [
        {
          et: input.hasEvp
            ? 'Kinnitage EVP ja sõnumid ambassadooride programmi aluseks'
            : 'Koostage lühike tööandja väärtuspakkumine enne programmi käivitamist',
          en: input.hasEvp
            ? 'Confirm EVP and key messages as program foundation'
            : 'Draft a short EVP before launching the program',
        },
        {
          et: `Määrake programmi juht ja ${input.leadershipSupport === 'high' ? 'kaasake juhtkond käivitusele' : 'veenke juhtkonda programmi toetama avalikult'}`,
          en: `Assign program lead and ${input.leadershipSupport === 'high' ? 'involve leadership in launch' : 'secure visible leadership endorsement'}`,
        },
        {
          et: 'Määratlege ambassadooride roll, ootused ja ajakava',
          en: 'Define ambassador role, expectations, and time commitment',
        },
      ],
    },
    {
      title: 'Rekrut ja valik',
      titleEn: 'Recruit & Select',
      duration: 'Nädalad 3–4',
      durationEn: 'Weeks 3–4',
      tasks: [
        {
          et: `Kutsuge vabatahtlikke kõikidest osakondadest — sihtgrupp ${ambassadorCount} inimest`,
          en: `Invite volunteers from all departments — target ${ambassadorCount} people`,
        },
        {
          et: 'Valige mitmekesisus: erinevad rollid, kogemused, kanalid',
          en: 'Select for diversity: different roles, experiences, channels',
        },
        {
          et: 'Korraldage tutvustav kohtumine ja programmi ülevaade',
          en: 'Hold an intro session and program overview',
        },
      ],
    },
    {
      title: 'Koolitus ja käivitamine',
      titleEn: 'Training & Launch',
      duration: 'Nädalad 5–8',
      durationEn: 'Weeks 5–8',
      tasks: [
        {
          et: 'Koolitage sõnumites, sotsiaalmeedias ja avalikus esinemises',
          en: 'Train on messaging, social media, and public speaking',
        },
        {
          et: input.channels.includes('events')
            ? 'Planeerige esimene avalik sündmus või värbamisüritus ambassadooridega'
            : 'Käivitage esimene sisemine sündmus ambassadooride kaasamisega',
          en: input.channels.includes('events')
            ? 'Plan first public event or recruitment activity with ambassadors'
            : 'Launch first internal event with ambassador involvement',
        },
        {
          et: 'Looge sisupank: fotod, faktid, hashtagid, juhised',
          en: 'Create content toolkit: photos, facts, hashtags, guidelines',
        },
      ],
    },
    {
      title: 'Skaleerimine',
      titleEn: 'Scale',
      duration: 'Kuud 3–6',
      durationEn: 'Months 3–6',
      tasks: [
        {
          et: input.goal === 'recruitment'
            ? 'Integreerige ambassadoorid värbamiskampaaniatesse ja karjäärilehele'
            : 'Mõõtke kaasatust ja jagage töötajate lugusid regulaarselt',
          en: input.goal === 'recruitment'
            ? 'Integrate ambassadors into recruitment campaigns and career page'
            : 'Measure engagement and share employee stories regularly',
        },
        {
          et: 'Korraldage igakuine ambassadooride kohtumine ja sisuväljakutse',
          en: 'Hold monthly ambassador meetup and content challenge',
        },
        {
          et: 'Tunnustage panustajaid ja laiendage programmi vajadusel',
          en: 'Recognize contributors and expand program as needed',
        },
      ],
    },
  ]

  const kpis = [
    {
      et: `Aktiivsete ambassadooride arv (siht: ${ambassadorCount})`,
      en: `Active ambassadors (target: ${ambassadorCount})`,
    },
    {
      et: input.channels.includes('linkedin')
        ? 'LinkedIni postituste ja jagamiste arv kuus'
        : 'Sisemiste kanalite kaasatus (vaatamised, reaktsioonid)',
      en: input.channels.includes('linkedin')
        ? 'LinkedIn posts and shares per month'
        : 'Internal channel engagement (views, reactions)',
    },
    {
      et: input.goal === 'recruitment' ? 'Värbamiskampaaniate ulatus ja kandideerimiste arv' : 'Töötajate soovituste arv (eNPS või sarnane)',
      en: input.goal === 'recruitment' ? 'Recruitment campaign reach and applications' : 'Employee referrals (eNPS or similar)',
    },
    {
      et: 'Ambassadooride rahulolu programmiga (kvartaalne küsitlus)',
      en: 'Ambassador program satisfaction (quarterly survey)',
    },
  ]

  const governance = [
    { et: 'Programmi juht: kommunikatsiooni või HR spetsialist', en: 'Program lead: communications or HR specialist' },
    { et: 'Juhtkonna sponsor: nähtav toetus ja osalemine käivitustel', en: 'Executive sponsor: visible support and launch participation' },
    { et: 'Igakuine ambassadooride koosolek (45 min)', en: 'Monthly ambassador meeting (45 min)' },
    { et: 'Sisujuhised: mida jagada, mida mitte, kriisiprotseduur', en: 'Content guidelines: what to share, what not to, crisis procedure' },
    { et: 'Kvartaalne programmi ülevaade juhtkonnale', en: 'Quarterly program review to leadership' },
  ]

  const risks = [
    {
      et: input.leadershipSupport !== 'high' ? '⚠ Madal juhtkonna toetus — lahendus: kaasake juht käivitusele isiklikult' : 'Juhtkonna toetus on tugev — hoidke seda nähtavana',
      en: input.leadershipSupport !== 'high' ? '⚠ Low leadership support — solution: involve executive personally in launch' : 'Leadership support is strong — keep it visible',
    },
    {
      et: 'Ambassadooride ülekoormus — lahendus: selge ajakava ja tunnustus',
      en: 'Ambassador burnout — solution: clear time commitment and recognition',
    },
    {
      et: 'Sõnumite ebaühtsus — lahendus: sisupank ja regulaarne koolitus',
      en: 'Inconsistent messaging — solution: content toolkit and regular training',
    },
  ]

  return { phases, kpis, governance, risks }
}
