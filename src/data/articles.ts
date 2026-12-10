import type { ServiceBlock } from './services';

/**
 * Bloggen på /blogg/ (bare norsk). Så lenge listen er tom, bygges ingen
 * bloggsider, og «Blogg» står ikke i menyen. Ny artikkel = et nytt objekt her.
 */
export type Article = {
  slug: string;
  title: string;
  /** Tittel i Google, uten « – Dekmar AS». Standard: title */
  seoTitle?: string;
  /** Ingress, og teksten under tittelen i Google (helst under 155 tegn) */
  description: string;
  /** ÅÅÅÅ-MM-DD */
  date: string;
  updated?: string;
  /** Bilde i /public/images/…, helst fra et Dekmar-prosjekt */
  image?: string;
  imageAlt?: string;
  body: ServiceBlock[];
  /** Kilder som vises nederst i artikkelen */
  sources?: { label: string; url: string }[];
  /** Tjenestesider artikkelen lenker til (slug) */
  services?: string[];
};

export const articles: Article[] = [
  {
    slug: 'istapper-pa-taket',
    title: 'Istapper på taket: hvorfor de kommer, og når de er farlige',
    seoTitle: 'Istapper på taket: årsak, fare og hva du gjør',
    description:
      'Mange istapper betyr som regel at varme lekker ut gjennom taket. Se årsakene, hva du kan gjøre, og hvem som har ansvaret når isen faller.',
    date: '2026-12-10',
    image: '/images/references/ashallen/19.jpeg',
    imageAlt: 'Takrenne langs kanten av et platetak på Åshallen',
    body: [
      {
        paragraphs: [
          'Litt is i takrennene på ettervinteren er ikke uvanlig. Når sola tiner snøen om dagen og det fryser på igjen om natten, kan det henge noen istapper også fra et tak som er helt i orden.',
          'Henger det derimot lange istapper langs hele taket mens det er stabilt kaldt, er det som regel varme fra huset som smelter snøen. Da er isen et tegn på noe du bør finne ut av.',
        ],
      },
      {
        heading: 'Hvorfor blir det istapper?',
        paragraphs: [
          'Varme fra huset stiger opp i taket og smelter snøen nedenfra. Snø isolerer godt, så det skal ikke mye varme til. Smeltevannet renner ned til takfoten, der det er kaldere, og fryser.',
          'Ifølge SINTEF er dette de vanlige årsakene:',
        ],
        list: [
          'For lite isolasjon. Boliger fra 1950- og 60-tallet har ofte bare 10 cm i taket.',
          'For dårlig lufting, så undersiden av taktekkingen ikke holder seg kald.',
          'Luftlekkasjer, for eksempel gjennom loftsluken eller rundt innfelte lamper.',
          'Noe som gir fra seg varme på loftet, for eksempel ventilasjonskanaler med lite isolasjon.',
        ],
        after: ['Ofte er det flere av dem på én gang.'],
      },
      {
        heading: 'Slik finner du årsaken',
        paragraphs: ['Se på taket fra bakken en kald dag, helst noen dager etter at det har snødd.'],
        list: [
          'Er taket bart noen steder, mens resten er hvitt? Da lekker det trolig varme akkurat der.',
          'Er det groper i snøen? Det kan være en varmekilde under, eller isolasjon som mangler.',
          'Er åpningene for lufting under takutstikket tette?',
          'Har naboen et likt hus fra samme tid? Henger det istapper der også, ligger årsaken trolig i måten husene er bygget på.',
        ],
        after: [
          'Litt is under et takvindu, rundt pipa eller ved en ark er vanlig, og betyr sjelden at noe er galt.',
        ],
      },
      {
        heading: 'Når er isen farlig?',
        paragraphs: [
          'En stor istapp som faller, kan være livsfarlig. Henger den over en inngang, en gangvei eller et sted der barn leker, må den bort med en gang.',
          'Isen kan også skade huset. Legger den seg som en demning ved takfoten, kommer ikke smeltevannet ned i takrenna. Vannet blir stående på taket og kan finne veien inn. Derfor kan et tak lekke om vinteren selv om det er tett når det regner. Isen ødelegger dessuten takrenner og nedløp.',
        ],
      },
      {
        heading: 'Dette gjør du nå',
        list: [
          'Sperr av området under isen, også for biler.',
          'Få istappene fjernet. Ingen må stå under når de slås ned, og du bør ikke gå opp på taket selv.',
          'Ikke hakk is på selve taket eller i takrenna. Da kan du skade taktekkingen og beslagene.',
          'Ta bilder som viser hvor på taket isen ligger. De er nyttige når årsaken skal finnes.',
        ],
      },
      {
        heading: 'Slik blir du kvitt problemet',
        paragraphs: ['Istappene kommer tilbake så lenge varmen slipper ut. Gjør tiltakene i denne rekkefølgen:'],
        list: [
          'Tett først luftlekkasjene fra rommene under.',
          'Se så på luftingen. SINTEF anbefaler 50 mm åpning ved takfoten på tak med kaldt loft, og en like stor luftespalte fra takfot til møne på isolerte skråtak.',
          'Etterisoler til slutt, og behold luftingen. Isolerer du før lekkasjene er tettet, kan du få kondens på loftet.',
        ],
        after: [
          'Varmekabler kan holde takrenner og nedløp åpne, men de gjør ikke noe med varmen som lekker ut. På flate tak anbefaler SINTEF nedløp inne i bygget, så smeltevannet ikke fryser på vei ned.',
          'Snøfangere hindrer at snøen raser. De hindrer ikke istapper.',
        ],
      },
      {
        heading: 'Hvem har ansvaret?',
        paragraphs: [
          'Det har eieren. I borettslag og sameier betyr det i praksis styret.',
          'I Oslo sier politivedtekten at eieren straks må sette opp avvisere når snø eller is truer med å falle mot fortau og andre offentlige steder. Taket skal ryddes så snart som mulig, og avviserne skal være borte senest etter sju dager, med mindre du kan dokumentere at du venter på hjelp du har bestilt. Det er altså ikke nok å sette ut skilt. Bryter du reglene, kan du få miljøgebyr.',
        ],
      },
    ],
    sources: [
      {
        label: 'SINTEF Byggforsk: Tiltak mot isdannelser og istapper på tak (PDF)',
        url: 'https://byggforsk.no/file/index/316',
      },
      {
        label: 'Huseierne: Istapper, brøyting og strøing – hvem har ansvaret i sameier og borettslag?',
        url: 'https://www.huseierne.no/alt-om-bolig/sameier-og-borettslag/istapper-broyting-og-stroing-hvem-har-ansvaret/',
      },
      {
        label: 'Huseierne: Slik vedlikeholder du taket',
        url: 'https://www.huseierne.no/alt-om-bolig/vedlikehold-og-oppussing/tak-sjekkliste-vedlikehold/',
      },
      {
        label: 'Oslo kommune: Gårdeier sine plikter og miljøgebyr',
        url: 'https://www.oslo.kommune.no/gate-transport-og-parkering/miljogebyr/',
      },
      {
        label: 'Klikk.no: Istapper kan være tegn på at noe er galt (intervju med forskere i SINTEF)',
        url: 'https://www.klikk.no/bolig/vedlikehold/istapper-pa-huset-er-tegn-pa-at-noe-er-galt-2435543',
      },
    ],
    services: ['takrenner', 'snofangere'],
  },
  {
    slug: 'kondens-pa-loftet',
    title: 'Kondens på loftet: lekker taket, eller kommer fukten innenfra?',
    seoTitle: 'Kondens på loftet: årsaker, råd og forsikring',
    description:
      'Vått på loftet betyr ikke alltid at taket lekker. Slik ser du om det er kondens, hva du kan gjøre, og hva forsikringen vanligvis dekker.',
    date: '2026-12-10',
    image: '/images/references/jacob-aalsgt-14/02.jpeg',
    imageAlt: 'Undertak og lekter på et skråtak før taktekkingen legges',
    body: [
      {
        paragraphs: [
          'Det drypper fra undersiden av taket, eller bordene har fått svarte flekker. Da er det lett å tro at taket lekker. Men om vinteren kommer fukten ofte fra rommene under.',
          'Forskjellen betyr mye. Nytt tak hjelper ikke mot fukt som kommer innenfra, og forsikringen behandler de to skadene ulikt.',
        ],
      },
      {
        heading: 'Hva er kondens?',
        paragraphs: [
          'Varm luft kan holde på mer fuktighet enn kald luft. Når fuktig luft fra bad, kjøkken og soverom slipper opp på et kaldt loft, blir den avkjølt. Da legger vannet seg på det kaldeste det treffer, og det er som regel undersiden av taket.',
          'Er det kaldt nok, fryser vannet til rim. Når det blir mildt, tiner rimet og drypper. Derfor oppdager mange vannet først når været slår om, uten at det har regnet.',
        ],
      },
      {
        heading: 'Dette tyder på lekkasje',
        list: [
          'Det blir vått når det regner, eller når snøen på taket smelter.',
          'Fukten er samlet på ett sted, ofte ved pipa, et takvindu eller en luftehatt.',
          'Du ser rennemerker som går nedover fra ett punkt.',
        ],
      },
      {
        heading: 'Dette tyder på kondens',
        list: [
          'Det er rim eller dråper i kulda, eller det drypper når det blir mildt etter en kald periode.',
          'Fukten ligger spredt over en stor flate.',
          'Spikerspissene på undersiden av taket er hvite av rim.',
          'Det er verst over badet eller rundt loftsluken.',
        ],
        after: [
          'Er du i tvil, gå opp på loftet to ganger: en kald, tørr dag og en dag med regn. Ta bilder begge gangene. Det kan også være begge deler på samme tak.',
        ],
      },
      {
        heading: 'Hvorfor blir det kondens på kaldt loft?',
        paragraphs: [
          'På et kaldt loft ligger isolasjonen i gulvet, og det skal være omtrent like kaldt der som ute. Da må to ting være på plass: Lite fuktig luft skal komme opp, og den som kommer, skal luftes ut. Vanlige feil er:',
        ],
        list: [
          'Loftsluken er utett.',
          'Det er hull i taket under loftet etter rør, kabler og innfelte lamper.',
          'Avtrekket fra badet eller kjøkkenet ender på loftet i stedet for ute.',
          'Åpningene for lufting ved takfoten er tette.',
          'Loftet er etterisolert uten at utetthetene ble tettet først.',
        ],
      },
      {
        heading: 'Hva kan du gjøre?',
        list: [
          'Tett loftsluken med en pakning, og tett rundt rør og kabler.',
          'Sjekk at avtrekket fra bad og kjøkken er ført helt ut.',
          'Sørg for at luftingen ved takfoten er åpen. SINTEF anbefaler 50 mm åpning der på tak med kaldt loft.',
          'Bruk viften når du dusjer og lager mat, og hold ventilene i boligen åpne.',
          'Vent med å legge på mer isolasjon til det er tett.',
        ],
        after: [
          'Se etter igjen neste vinter. Huseierne anbefaler å gå gjennom loftet midt på vinteren, for da er fukten lettest å oppdage.',
          'Finner du mugg eller mykt treverk, bør en fagperson vurdere skaden.',
        ],
      },
      {
        heading: 'Kaldt loft uten lufting',
        paragraphs: [
          'Noen nyere tak er bygget for å stå uten lufting på loftet, med et undertak som slipper fukten ut. Der kan åpningene være tettet med vilje. Finn derfor ut hvordan taket er bygget, før du lager nye.',
          'Skal taket legges om, er det riktig tidspunkt å avklare om loftet skal være luftet eller ikke.',
        ],
      },
      {
        heading: 'Dekker forsikringen kondens på loftet?',
        paragraphs: [
          'Som regel ikke. I flere saker hos Finansklagenemnda har forsikringen hatt unntak for skade som skyldes kondens. Vann som kommer inn gjennom et utett tak, kan derimot være dekket. Det kommer an på hvilken forsikring du har.',
          'Derfor er årsaken avgjørende, og den bør slås fast tidlig. I en sak som ble avgjort i 2025, hadde forsikringsselskapet avslått en fuktskade på loftet fordi det mente at den skyldtes kondens. Eieren la fram en rapport om utett tak sju år etter skaden, og tapte. Kravet var for gammelt, og nemnda la mindre vekt på en rapport som var laget så sent.',
        ],
        list: [
          'Ta bilder, og noter hvordan været var da du oppdaget fukten.',
          'Meld fra til forsikringsselskapet med en gang.',
          'Be om en skriftlig vurdering av årsaken.',
          'Er du uenig i svaret, sjekk hvor lang klagefristen er.',
        ],
        after: ['Vilkårene er ulike, så les dine egne.'],
      },
    ],
    sources: [
      {
        label: 'SINTEF Byggforsk: Tiltak mot isdannelser og istapper på tak (PDF)',
        url: 'https://byggforsk.no/file/index/316',
      },
      {
        label: 'Huseierne: Sørg for godt inneklima i boligen din',
        url: 'https://www.huseierne.no/alt-om-bolig/inneklima-og-miljo/godt-inneklima-i-boligen/',
      },
      {
        label: 'Klikk.no: Istapper kan være tegn på at noe er galt (om etterisolering, med forskere i SINTEF)',
        url: 'https://www.klikk.no/bolig/vedlikehold/istapper-pa-huset-er-tegn-pa-at-noe-er-galt-2435543',
      },
      {
        label: 'Finansklagenemnda: FinKN 2025-823, fuktskader på loft (PDF)',
        url: 'https://publisering.finkn.no/api/statements/openPDF/2025-823',
      },
      {
        label: 'Finansklagenemnda: FinKN 2023-873, kondens på loft (PDF)',
        url: 'https://publisering.finkn.no/api/statements/openPDF/2023-873',
      },
    ],
    services: ['diffusjonsapne-taklosninger', 'omlegging-av-tak'],
  },
  {
    slug: 'hvor-ofte-ma-man-bytte-tak',
    title: 'Hvor ofte må man bytte tak?',
    seoTitle: 'Hvor ofte må man bytte tak? Levetid for ulike tak',
    description:
      'Takstein varer gjerne 30–50 år og shingel 20–30. Se levetiden for ditt tak, tegnene på at det må byttes, og når det holder å reparere.',
    date: '2026-12-10',
    image: '/images/references/frogner-kirke/05.jpg',
    imageAlt: 'To taktekkere legger skifer på taket av Frogner kirke',
    body: [
      {
        paragraphs: [
          'De fleste tak varer et sted mellom 20 og 50 år, og skifer kan vare i hundre. Alderen alene betyr likevel ikke at taket må byttes. Et tak som er godt lagt og godt vedlikeholdt, kan vare lenger enn tallene sier, og et dårlig lagt tak kan være ferdig lenge før.',
        ],
      },
      {
        heading: 'Så lenge varer ulike tak',
        paragraphs: ['Huseierne oppgir denne forventede levetiden:'],
        list: [
          'Skifer: 50–100 år',
          'Takstein av betong eller tegl: 30–50 år',
          'Takplater av stål eller aluminium: 30–50 år',
          'Falsede plater av sink eller kobber: vanligvis vesentlig lenger enn 30–50 år',
          'Takshingel: 20–30 år',
        ],
        after: [
          'For takpapp har ikke Huseierne noe tall. På Klikk.no anslår en fagperson fra takbransjen 30–40 år. Den samme kilden setter levetiden for takstein og takplater noe høyere enn Huseierne, så se på tallene som et anslag.',
        ],
      },
      {
        heading: 'Det du ikke ser, betyr mest',
        paragraphs: [
          'Under taksteinen ligger lekter, sløyfer og undertak. Det er undertaket som holder huset tørt når vinden presser vann og snø inn under steinen. Ifølge Huseierne er det tilstanden på alt under taktekkingen som i størst grad bestemmer hvor lenge taket varer.',
          'Derfor kan taksteinen se fin ut mens taket likevel må legges om, fordi lektene under er råtne. Da er det ikke sikkert at alt må kastes. Skifer kan tas ned og legges på igjen flere ganger, og hel takstein kan noen ganger brukes på nytt.',
        ],
      },
      {
        heading: 'Tegn på at taket må byttes',
        list: [
          'Flere takstein er sprukne, eller et område på taket siger. Det kan bety at lektene under råtner.',
          'Det lekker på nye steder etter at du har reparert.',
          'Takpapp eller shingel har blærer eller sår, eller har løsnet fra underlaget.',
          'Platene ruster, eller overflaten flasser av.',
          'Treverket på loftet er vått eller mykt. Sjekk først om det kan være kondens.',
        ],
        after: [
          'Én knust takstein eller et løst beslag er ikke grunn til å bytte taket. Det skjer på de fleste tak, også nye, og kan repareres.',
        ],
      },
      {
        heading: 'Når holder det å reparere?',
        paragraphs: [
          'Er skaden liten, sitter den på ett sted, og er undertaket tørt, holder det som regel å reparere.',
          'Nærmer taket seg slutten av levetiden, og kommer skadene flere steder, er det som regel bedre å legge om hele flaten. Huseierne anbefaler å gjøre det før taket begynner å lekke. Da slipper du følgeskadene inne i huset.',
        ],
      },
      {
        heading: 'Flate tak',
        paragraphs: [
          'Flate tak er mer utsatt enn skråtak, fordi vann lettere blir stående på dem. Er sluket tett, kan taket fylles som et basseng. Rens sluket, og se etter blærer i takpappen og skader rundt gjennomføringene.',
        ],
      },
      {
        heading: 'Gamle eternittplater',
        paragraphs: [
          'Bølgeplater av eternitt var vanlige fram til rundt 1975, og de inneholder asbest. Ikke sag, bor eller spyl dem. Når taket skal byttes, må platene fjernes riktig og leveres som spesialavfall. Bruk fagfolk til det.',
        ],
      },
      {
        heading: 'Slik varer taket lenger',
        list: [
          'Se over taket vår og høst, gjerne fra bakken med kikkert.',
          'Rens takrenner, nedløp og sluk for løv.',
          'Bytt knust takstein raskt, før undertaket tar skade.',
          'Fjern mose, men ikke bruk høytrykksspyler. Enkle undertak tåler ikke strålen.',
          'Sjekk beslagene rundt pipe, takvinduer og luftehatter. Det er ofte der det begynner å lekke.',
        ],
      },
    ],
    sources: [
      {
        label: 'Huseierne: Taktyper og levetid',
        url: 'https://www.huseierne.no/alt-om-bolig/vedlikehold-og-oppussing/taktyper-og-levetid/',
      },
      {
        label: 'Huseierne: Slik vedlikeholder du taket',
        url: 'https://www.huseierne.no/alt-om-bolig/vedlikehold-og-oppussing/tak-sjekkliste-vedlikehold/',
      },
      {
        label: 'Klikk.no: Taksjekken er enkel med vår veiledning',
        url: 'https://www.klikk.no/bolig/vedlikehold/taktekking--ta-en-taksjekk-2370241',
      },
    ],
    services: ['omlegging-av-tak', 'takstein', 'shingel', 'flate-tak'],
  },
  {
    slug: 'ma-du-soke-om-a-bytte-tak',
    title: 'Må du søke om å bytte tak?',
    seoTitle: 'Må du søke om å bytte tak? Reglene i Oslo',
    description:
      'Legger du samme type tak som før, slipper du som regel å søke. Men ny taktype, verneverdig hus eller høyere tak kan endre svaret.',
    date: '2026-12-10',
    image: '/images/references/darresgate-2/22.jpg',
    imageAlt: 'Bygård med metalltak og stillas i Darresgate 2 i Oslo',
    body: [
      {
        paragraphs: [
          'Som regel ikke. Bytter du taket med et som er likt det gamle, er det vedlikehold, og det trenger du ikke å søke om. Velger du en annen type tak, bygger du høyere, eller er huset verneverdig, kan svaret bli et annet.',
          'Vi bruker Oslo som eksempel. Loven er den samme i hele landet, men planene er forskjellige fra kommune til kommune, og fra eiendom til eiendom.',
        ],
      },
      {
        heading: 'Dette slipper du som regel å søke om',
        list: [
          'Å bytte ut takstein, takshingel eller takplater med tilsvarende.',
          'Små reparasjoner og vanlig vedlikehold.',
          'Å føre taket tilbake til slik det var før, når du kan dokumentere hvordan det så ut.',
        ],
        after: [
          'Arbeidet må likevel følge reguleringsplanen for eiendommen. Noen planer bestemmer hvilket materiale, hvilken farge eller hvilken form taket skal ha.',
        ],
      },
      {
        heading: 'Dette kan du måtte søke om',
        paragraphs: [
          'Taket er en del av fasaden. Får bygningen en annen karakter når du endrer fasaden, må du søke.',
        ],
        list: [
          'Ny type tak, for eksempel plater i stedet for takstein. I et rekkehusområde eller en hageby, der husene er like, skal det mindre til før du må søke.',
          'Isolasjon utenpå taket. På småhus kan du legge på inntil 15 cm uten å søke, men bare hvis du oppfyller alle kommunens vilkår. Huset kan blant annet ikke være verneverdig.',
          'Ark, takopplett eller heving av taket. Det må du søke om, med hjelp av fagfolk.',
          'Inngrep i bærende konstruksjoner eller brannvegger. Det må du også søke om.',
          'Solceller og grønt tak. Kommunen har egne sider om begge.',
        ],
        after: [
          'Pass også på avstanden til naboen. I Oslo må du søke om en fasadeendring som ligger nærmere nabogrensen enn fire meter. Det gjelder ikke vanlig vedlikehold.',
        ],
      },
      {
        heading: 'Står huset på gul liste?',
        paragraphs: [
          'Gul liste er Byantikvarens oversikt over kulturminner i Oslo. På den står både fredede bygg, bygg som er vernet etter plan- og bygningsloven, og bygg som bare er listeført. For alle tre er det strengere regler enn for vanlige hus.',
        ],
        list: [
          'Listeført eller vernet i en plan: Også små endringer på taket kan kreve søknad, særlig mot gaten. Skal du skifte ut originale deler av bygget, må du søke med hjelp av fagfolk.',
          'Fredet: Du må i tillegg søke Byantikvaren om dispensasjon fra kulturminneloven. Ta kontakt med dem før du gjør noe.',
        ],
        after: [
          'Du finner huset i kartet på Kulturminnesøk. Rødt betyr fredet, oransje betyr vernet etter plan- og bygningsloven, og gult betyr listeført.',
        ],
      },
      {
        heading: 'Slik sjekker du',
        list: [
          'Slå opp adressen i Planinnsyn hos Oslo kommune, og se hva reguleringsplanen sier om tak.',
          'Finn huset på Kulturminnesøk.',
          'Svar på spørsmålene i kommunens veileder «Må jeg søke om fasadeendring?».',
          'Er du fortsatt i tvil, kan du be Plan- og bygningsetaten om en skriftlig vurdering. Den tar kommunen betalt for.',
        ],
        after: ['Ta vare på svaret. Det er greit å ha hvis noen spør senere, eller når du skal selge.'],
      },
      {
        heading: 'Hvem har ansvaret for å søke?',
        paragraphs: [
          'Det er du som eier, som må finne ut om du må søke. Kommunen kan føre tilsyn også med arbeid som ikke krever søknad, og ulovlig arbeid kan gi gebyr.',
          'Bor du i borettslag eller sameie, er taket som regel felles. Da er det styret som må avklare dette før arbeidet bestilles.',
          'Vi leste reglene 10. desember 2026. Sjekk kommunens egne sider før du setter i gang.',
        ],
      },
    ],
    sources: [
      {
        label: 'Oslo kommune: Byggesøknad for vedlikehold',
        url: 'https://www.oslo.kommune.no/plan-bygg-og-eiendom/skal-du-bygge-rive-eller-endre/ma-du-sende-byggesoknad/byggesoknad-for-vedlikehold/',
      },
      {
        label: 'Oslo kommune: Byggesøknad for å endre fasaden',
        url: 'https://www.oslo.kommune.no/plan-bygg-og-eiendom/skal-du-bygge-rive-eller-endre/ma-du-sende-byggesoknad/endre-fasaden/',
      },
      {
        label: 'Oslo kommune: Byggesøknad for etterisolering',
        url: 'https://www.oslo.kommune.no/plan-bygg-og-eiendom/skal-du-bygge-rive-eller-endre/ma-du-sende-byggesoknad/byggesoknad-for-etterisolering/',
      },
      {
        label: 'Oslo kommune: Gul liste',
        url: 'https://www.oslo.kommune.no/plan-bygg-og-eiendom/gul-liste-kulturminner-og-kulturmiljo/gul-liste/',
      },
      {
        label: 'Direktoratet for byggkvalitet: Tiltak som ikke krever søknad og tillatelse (SAK10 § 4-1)',
        url: 'https://www.dibk.no/regelverk/sak/2/4/4-1',
      },
      {
        label: 'Lovdata: Plan- og bygningsloven § 20-5',
        url: 'https://lovdata.no/dokument/NL/lov/2008-06-27-71/KAPITTEL_4-1',
      },
    ],
    services: ['omlegging-av-tak', 'taktekking', 'takstein'],
  },
];

/** Nyeste først */
export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('nb-NO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Oslo',
  });
