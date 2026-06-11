export type Lang = 'et' | 'en'

export const LANGS: Lang[] = ['et', 'en']

export const DEFAULT_LANG: Lang = 'et'

export const LANG_STORAGE_KEY = 'birx-lang'

export type LocalizedText = { et: string; en: string }

export type Translations = {
  meta: { title: string; description: string }
  brand: { tagline: string }
  nav: {
    label: string
    home: string
    cv: string
    tools: string
    howIWork: string
    allTools: string
    employerBrand: string
    commsMaturity: string
    ambassador: string
    media: string
    aria: string
  }
  media: {
    title: string
    subtitle: string
    intro: string
    photos: string
    publicWork: string
    close: string
    viewAll: string
  }
  lang: { switch: string; et: string; en: string }
  common: {
    back: string
    startOver: string
    changeInputs: string
    generate: string
    question: string
    of: string
    priorities: string
    nextSteps: string
    score: string
    points: string
    viewReference: string
  }
  home: {
    greeting: string
    intro: string
    viewCv: string
    viewLinkedIn: string
    heroBadge: string
    tryTools: string
    achievements: string
    allAchievements: string
    projects: string
    allProjects: string
    frameworks: string
    practicalTools: string
    howIWork: string
    howIWorkIntro: string
    howIWorkLink: string
    toolsIntro: string
    toolEmployerBrand: { title: string; desc: string }
    toolComms: { title: string; desc: string }
    toolAmbassador: { title: string; desc: string }
    media: string
    viewMedia: string
    sports: string
    sportsIntro: string
    disciplines: string
    mindset: string
    story: {
      title: string
      lead: string
      quote: string
      worldview: { title: string; text: string }
      values: { title: string; items: readonly { label: string; text: string }[] }
      principles: { title: string; items: readonly string[] }
      howIHelp: { title: string; intro: string; items: readonly { title: string; desc: string }[] }
      ambition: { title: string; paragraphs: readonly string[] }
    }
    aiTeaser: { text: string; link: string }
  }
  cv: {
    title: string
    subtitle: string
    profile: string
    competencies: string
    achievements: string
    experience: string
    projects: string
    education: string
    certifications: string
    volunteer: string
    languages: string
    sports: string
    references: string
  }
  tools: {
    title: string
    subtitle: string
    intro: string
    philosophy: {
      title: string
      paragraphs: readonly string[]
    }
    approach: {
      title: string
      steps: readonly { title: string; desc: string }[]
    }
    whyTools: {
      title: string
      intro: string
      reasons: readonly { title: string; desc: string }[]
    }
    ai: {
      badge: string
      title: string
      lead: string
      vibecoder: { title: string; text: string }
      accelerate: {
        title: string
        intro: string
        items: readonly { title: string; desc: string }[]
      }
      humanRole: { title: string; items: readonly string[] }
      proof: string
    }
    tryYourself: string
    contactCta: {
      title: string
      desc: string
      button: string
    }
    employerBrand: {
      title: string
      desc: string
      why: string
      context: string
      time: string
      pageTitle: string
      pageSubtitle: string
    }
    commsMaturity: {
      title: string
      desc: string
      why: string
      context: string
      time: string
      pageTitle: string
      pageSubtitle: string
      maturityLevel: string
      scale: readonly string[]
      categories: {
        leadership: string
        channels: string
        change: string
        feedback: string
        governance: string
      }
      avgScore: string
    }
    ambassador: {
      title: string
      desc: string
      why: string
      context: string
      time: string
      pageTitle: string
      pageSubtitle: string
      companySize: string
      primaryGoal: string
      channels: string
      leadershipSupport: string
      hasEvp: string
      governance: string
      risks: string
      footer: string
      sizes: Record<'20-50' | '51-100' | '101-250' | '251-500', string>
      goals: Record<'recruitment' | 'engagement' | 'visibility' | 'culture', string>
      channelOptions: Record<'linkedin' | 'events' | 'internal' | 'careers', string>
      support: Record<'high' | 'medium' | 'low', string>
    }
  }
}
