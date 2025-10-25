# Rent Valg - Miljøvennlige valg i hverdagen

En responsiv webapplikasjon som hjelper brukere med å ta tryggere og mer miljøvennlige valg i hverdagen.

## Funksjoner

### 🏠 Hjem
- Oversikt over appens funksjoner
- Dagens fakta
- Populære produkter
- Hurtigtilgang til alle funksjoner

### 🔍 Søk
- Søk etter produkter i dummy-database
- Filtrer etter kategori
- Vis miljøpåvirkning med trafikklyssystem
- Populære søk

### 📷 Skann
- Simulert strekkode-skanning
- QR-kode skanning
- Bildeanalyse
- Automatisk produktidentifikasjon

### 🤖 RentValgAI Analyse
- Trafikklyssystem (grønt/gult/rødt)
- Detaljert miljøpåvirkning
- Mikroplast og kjemikalieanalyse
- Bærekraftsvurdering

### 💡 Bedre alternativer
- Miljøvennlige alternativer til produkter
- Detaljerte fordeler
- Miljøpåvirkningssammenligning
- Tips for tryggere valg

### 🧠 Quiz & Fun Facts
- Interaktiv quiz om miljøgifter
- Dagens fakta
- Kunnskapstesting
- Engasjerende læring

### 📚 Lær mer
- Faktaartikler om miljøgifter
- Tips for tryggere hjem
- Ytterligere ressurser
- Kategorisert innhold

### 👤 Profil
- Kontooversikt
- Innstillinger
- Varslingspreferanser
- Abonnementsinformasjon

## Teknologi

- **Frontend**: Next.js 14 med TypeScript
- **Styling**: Tailwind CSS
- **Ikoner**: Heroicons
- **Responsivt design**: Mobilvennlig
- **Tilstandshåndtering**: React hooks

## Design

- **Farger**: Miljøvennlige farger (grønn, blå, hvit)
- **Trafikklyssystem**: Konsistent bruk av grønt/gult/rødt
- **Moderne UI**: Ren og brukervennlig design
- **Responsivt**: Fungerer på alle enheter

## Installasjon

1. Installer avhengigheter:
```bash
npm install
```

2. Start utviklingsserver:
```bash
npm run dev
```

3. Åpne [http://localhost:3000](http://localhost:3000) i nettleseren

## Struktur

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styling
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Hjem-side
│   ├── search/            # Søk-funksjon
│   ├── scan/              # Skann-funksjon
│   ├── product/[id]/      # Produktanalyse
│   ├── alternatives/      # Bedre alternativer
│   ├── quiz/              # Quiz og fun facts
│   ├── learn/             # Lær mer
│   └── profile/           # Profil og innstillinger
├── components/            # Gjenbrukbare komponenter
│   └── Navigation.tsx     # Navigasjonskomponent
└── data/                  # Dummy-data
    └── dummyData.ts       # Produkter, quiz, artikler
```

## Dummy-data

Applikasjonen bruker dummy-data for testing:
- 6 produkter med miljøvurderinger
- 3 quiz-spørsmål
- 3 fun facts
- 3 artikler
- Miljøvennlige alternativer

## Fremtidige forbedringer

- Ekte database-integrasjon
- Kamera-funksjonalitet
- Brukerregistrering
- Abonnementsløsning
- Familieprofiler
- Push-varsler
- Offline-funksjonalitet


