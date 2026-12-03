# Tidsrejsen

Interaktiv historie-app: udforsk historien på en tidslinje og et kort. Hver side samler tekst, billeder,
museumsgenstande og bøger fra åbne kilder. Bygget som PWA med React, TypeScript og Vite.

## Funktioner

- **Tidslinje** med filtre på periode, emne og land. Filtrene ligger i URL'en, så en filtreret visning kan deles.
  Derudover fanerne "På dato" og "I dag", som bruger History API.
- **Verdenskort** (Leaflet) med markører for begivenheder, filtre og et klik-for-land-panel.
- **Detaljeside** for begivenheder og personer: tekst fra Wikipedia, billedgalleri (Wikimedia Commons),
  museumsgenstande (The Met) og bøger (Open Library).
- **Land** med flag, hovedstad, region, indbyggertal (REST Countries), historie og begivenheder.
- **Søg** med forslag fra Wikipedia og **"Historie nær mig"** (kræver browserens tilladelse til placering).
- **Sammenlign** to perioder side om side. Valget gemmes i linket, og en knap kopierer det.
- **Quiz**: "Gæt årstallet" med point og runder, og "Gæt personen" med billeder.
- **Favoritter, ratings (1-5) og samlinger** med fuld CRUD (opret, redigér, slet, tilføj og fjern begivenheder).
- **Tema**: pergament (standard), lys og mørk.
- **Sprog**: dansk og engelsk, også for Wikipedia-indhold.
- **Cookie-banner** og **privatlivspolitik**.
- **PWA**: manifest, service worker og offline-cache af app og API-svar.

Favoritter, ratings og samlinger gemmes i browseren indtil login er på plads (se "Mangler").

## Kom i gang

Kræver Node.js 22 eller nyere.

```bash
npm install
npm run dev        # udviklingsserver
npm run lint       # oxlint
npm test           # enhedstests (Node test runner)
npm run build      # type-check og produktionsbuild i dist/
npm run preview    # tjek builden lokalt
```

Byggeet bruger `BASE_PATH` til at vælge den URL, appen ligger under. Standard er GitHub Pages-stien
`/aflevering-praktik-2026/`. Netlify sætter `BASE_PATH=/` i `netlify.toml`.

## Login med Google (Supabase)

Login kører via Supabase Auth med Google som udbyder. Appen kører uden login, hvis værdierne ikke er sat.

### 1. Google Cloud: OAuth-klient

1. Opret et projekt på https://console.cloud.google.com.
2. Gå til **APIs & Services -> OAuth consent screen**. Vælg _External_, udfyld app-navn og supportmail,
   og tilføj scopes `openid`, `.../auth/userinfo.email` og `.../auth/userinfo.profile`.
   Mens appen er i _Testing_, skal dine testbrugere tilføjes under _Test users_.
3. Gå til **APIs & Services -> Credentials -> Create credentials -> OAuth client ID**.
   Vælg _Web application_. Under **Authorized redirect URIs** indsættes den callback-URL, Supabase viser under
   Google-udbyderen (se trin 2). Det er `https://<projekt-ref>.supabase.co/auth/v1/callback`.
4. Kopiér **Client ID** og **Client secret**.

### 2. Supabase: udbyder og redirect-URL'er

1. Under **Authentication -> Providers -> Google**: slå den til, og indsæt Client ID og Client secret.
2. Under **Authentication -> URL Configuration**:
   - **Site URL**: produktions-URL'en, fx `https://<bruger>.github.io/aflevering-praktik-2026/`.
   - **Redirect URLs**: tilføj alle steder appen kører, fx
     `http://localhost:5173/aflevering-praktik-2026/`, GitHub Pages-URL'en og Netlify-URL'en (med `/` til sidst).
     Det er den adresse, appen sender brugeren tilbage til efter login.

### 3. Lokalt og i CI

1. Kopiér `.env.example` til `.env.local` og udfyld `VITE_SUPABASE_URL` og `VITE_SUPABASE_ANON_KEY`
   (Supabase: **Project Settings -> API**). Brug kun _anon_-nøglen i appen, aldrig _service_role_.
2. Læg de samme to værdier som GitHub-secrets med navnene `VITE_SUPABASE_URL` og `VITE_SUPABASE_ANON_KEY`.
   Workflow'en sender dem ind under build.
3. Start `npm run dev`, gå til **Log ind**, og klik **Fortsæt med Google**.

### Typiske fejl

- **`redirect_uri_mismatch`** fra Google: callback-URL'en i Google Cloud matcher ikke Supabase-projektets URL.
- **Bliver sendt til Site URL i stedet for den lokale adresse**: adressen mangler under _Redirect URLs_ i Supabase.
- **"Access blocked" / app ikke verificeret**: brugeren er ikke tilføjet som _Test user_ mens appen er i Testing.
- **Login virker, men man er ikke logget ind efter redirect**: tjek at Supabase-værdierne er sat i den build, du tester.

Login identificerer kun brugeren. Favoritter, ratings og samlinger gemmes stadig i browseren, og næste trin er at
gemme dem i Supabase-tabeller med Row Level Security, så de følger brugeren på tværs af enheder.

## Deployment

`.github/workflows/deploy.yml` kører ved hvert push til `main`:

1. **test**: lint, tests og build. De andre jobs kører kun, hvis dette lykkes.
2. **pages**: bygger og deployer til GitHub Pages.
3. **netlify**: bygger med `BASE_PATH=/` og deployer til Netlify.

Netlify kræver to GitHub-secrets: `NETLIFY_AUTH_TOKEN` og `NETLIFY_SITE_ID`.

## Projektstruktur

```
src/
  components/   delte komponenter (common/) og layout (layout/)
  context/      tema, sprog, brugerdata (favoritter, ratings, samlinger) og reducer
  data/         kuraterede begivenheder med koordinater, landenavne, featured-lister
  hooks/        datahooks for Wikipedia, Commons, Met, Open Library, REST Countries, geolokation
  locales/      oversættelser (da.ts er kilden, en.ts skal have samme nøgler)
  pages/        en fil pr. rute
  services/     API-kald og parsere for hver ekstern kilde
  utils/        rene funktioner: filtre, point, links, datoformat, geo-afstande
scripts/test.mjs  bundler testfilerne med esbuild og kører node:test
```

## Datakilder

| Kilde                              | Bruges til                                                   |
| ---------------------------------- | ------------------------------------------------------------ |
| Wikipedia (da og en)               | tekst, billeder, søgeforslag, "historie nær mig" (geosearch) |
| Wikimedia Commons                  | billedgalleri                                                |
| The Met Museum                     | museumsgenstande med billede                                 |
| Open Library                       | bøger og forsidebilleder                                     |
| REST Countries                     | landefakta og flag                                           |
| OpenStreetMap (Nominatim og tiles) | kort og land ved klik                                        |
| History API (muffinlabs)           | "På denne dag", "I dag" og "På dato"                         |

## Kendte begrænsninger

- **Supabase er kun delvist på plads.** Login med Google virker når opsætningen er lavet (se ovenfor). Favoritter,
  ratings og samlinger gemmes stadig lokalt og synkroniseres ikke endnu. Tabeller, REST API og Postman-dokumentation mangler.
- **Privatlivspolitikken er kun på dansk.** Den beskriver det, der gælder i dag: alt gemmes i browseren.
- **Tekst fra History API er engelsk**, fordi API'et ikke har dansk indhold.
- **Kuraterede begivenheder**: Wikipedia-titlerne i `src/data/events.ts` er valgt ud fra kendte artikelnavne.
  Hvis en artikel ikke findes i den valgte sprogudgave, vises fejlbeskeden på detaljesiden.
- **Landehistorie i kortpanelet** hentes fra engelsk Wikipedia, fordi "History of ..."-artiklerne findes der.
