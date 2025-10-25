export interface Product {
  id: string
  name: string
  category: string
  brand?: string
  rating: 'green' | 'yellow' | 'red'
  description: string
  environmentalImpact: {
    microplastics: number // 0-100
    chemicals: number // 0-100
    sustainability: number // 0-100
  }
  alternatives?: string[]
  barcode?: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface FunFact {
  id: string
  title: string
  content: string
  category: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Teflon stekepanne',
    category: 'Kjøkken',
    brand: 'Tefal',
    rating: 'red',
    description: 'Teflon inneholder PFAS-kjemikalier som kan være skadelige for miljøet og helsen.',
    environmentalImpact: {
      microplastics: 85,
      chemicals: 95,
      sustainability: 20
    },
    alternatives: ['Stålstekepanne', 'Gjennomstekepanne i støpejern', 'Keramisk stekepanne']
  },
  {
    id: '2',
    name: 'Plastflaske vann',
    category: 'Drikke',
    brand: 'Evian',
    rating: 'yellow',
    description: 'Plastflasker kan frigjøre mikroplast og kjemikalier, spesielt ved varme.',
    environmentalImpact: {
      microplastics: 70,
      chemicals: 60,
      sustainability: 30
    },
    alternatives: ['Glassflaske', 'Rustfri stålflaske', 'Gjenbrukbar vannflaske']
  },
  {
    id: '3',
    name: 'Naturlig sjampo',
    category: 'Hygiene',
    brand: 'Urtekram',
    rating: 'green',
    description: 'Naturlig sjampo uten skadelige kjemikalier og mikroplast.',
    environmentalImpact: {
      microplastics: 5,
      chemicals: 10,
      sustainability: 90
    },
    alternatives: ['Fast sjampo', 'Naturlig sjampo med økologisk sertifisering']
  },
  {
    id: '4',
    name: 'Plastmatboks',
    category: 'Kjøkken',
    brand: 'IKEA',
    rating: 'yellow',
    description: 'Plastmatbokser kan frigjøre kjemikalier, spesielt ved oppvarming.',
    environmentalImpact: {
      microplastics: 50,
      chemicals: 70,
      sustainability: 40
    },
    alternatives: ['Glassmatboks', 'Rustfri stålmatboks', 'Bambusmatboks']
  },
  {
    id: '5',
    name: 'Mikrofiberklut',
    category: 'Rengjøring',
    brand: 'Vileda',
    rating: 'red',
    description: 'Mikrofiberkluter frigjør mikroplast ved hver vask.',
    environmentalImpact: {
      microplastics: 95,
      chemicals: 30,
      sustainability: 10
    },
    alternatives: ['Bomullsklut', 'Bambusklut', 'Gjenbrukbar mikrofiberklut']
  },
  {
    id: '6',
    name: 'Økologisk te',
    category: 'Drikke',
    brand: 'Pukka',
    rating: 'green',
    description: 'Økologisk te uten pesticider og skadelige kjemikalier.',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 5,
      sustainability: 95
    },
    alternatives: ['Løs te', 'Økologisk løs te', 'Hjemmelaget te']
  }
]

export const quizQuestions: QuizQuestion[] = [
  {
    id: '1',
    question: 'Hvor mye mikroplast frigjør en mikrofiberklut ved hver vask?',
    options: ['1-2 gram', '5-10 gram', '15-20 gram', 'Over 20 gram'],
    correctAnswer: 2,
    explanation: 'En mikrofiberklut frigjør 15-20 gram mikroplast ved hver vask, som tilsvarer 50 plastposer!'
  },
  {
    id: '2',
    question: 'Hvilken type stekepanne er mest miljøvennlig?',
    options: ['Teflon', 'Stål', 'Aluminium', 'Keramisk'],
    correctAnswer: 1,
    explanation: 'Stålstekepanner er mest miljøvennlige da de ikke inneholder skadelige kjemikalier som PFAS.'
  },
  {
    id: '3',
    question: 'Hvor lang tid tar det før en plastflaske brytes ned i naturen?',
    options: ['10 år', '100 år', '450 år', '1000 år'],
    correctAnswer: 2,
    explanation: 'En plastflaske tar 450 år å bryte ned i naturen, og frigjør mikroplast under nedbrytingsprosessen.'
  }
]

export const funFacts: FunFact[] = [
  {
    id: '1',
    title: 'Mikroplast i drikkevannet',
    content: 'En person spiser i gjennomsnitt 5 gram mikroplast per uke - det tilsvarer en kredittkort!',
    category: 'Mikroplast'
  },
  {
    id: '2',
    title: 'PFAS-kjemikalier',
    content: 'PFAS-kjemikalier kalles "evighetskjemikalier" fordi de aldri brytes ned i naturen.',
    category: 'Kjemikalier'
  },
  {
    id: '3',
    title: 'Plast i havet',
    content: 'Det er anslått at det vil være mer plast enn fisk i havet innen 2050.',
    category: 'Miljø'
  }
]

export const articles = [
  {
    id: '1',
    title: 'Hva er mikroplast og hvorfor er det farlig?',
    content: 'Mikroplast er små plastpartikler som finnes i mange hverdagsprodukter. De kan påvirke hormonbalansen og kroppens funksjoner.',
    category: 'Mikroplast',
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'PFAS-kjemikalier i hverdagen',
    content: 'PFAS-kjemikalier finnes i mange produkter vi bruker daglig, fra stekepanner til regnjakker. Lær hvordan du kan unngå dem.',
    category: 'Kjemikalier',
    readTime: '7 min'
  },
  {
    id: '3',
    title: '10 tips for et mer miljøvennlig hjem',
    content: 'Enkle endringer du kan gjøre i hjemmet for å redusere eksponering for skadelige kjemikalier og mikroplast.',
    category: 'Tips',
    readTime: '10 min'
  }
]


