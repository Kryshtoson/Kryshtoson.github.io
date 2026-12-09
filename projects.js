// To add a project, copy one block, paste it where it belongs (the page keeps this order) and edit it.
// image: picture in img/ shown on the left, pos: which part of it stays visible when it is cropped (CSS object-position).
// kind: "erc" | "acrp" | "gacr" | "own" (colored label), or leave it out. years: text shown first in the grey line (optional).
// who: who runs it / who funds it (optional). links: [{ en, cs, url }]. Every text is { en, cs }.
const PROJECTS = [
  {
    image: "img/proj-microclim.jpg", pos: "50% 50%",
    kind: "erc",
    years: { en: "2021–2025", cs: "2021–2025" },
    who: { en: "ERC Advanced Grant, PI Stefan Dullinger", cs: "ERC Advanced Grant, řešitel Stefan Dullinger" },
    title: { en: "MICROCLIM: a micro-scale perspective on alpine floras under climate change", cs: "MICROCLIM: mikroškálová perspektiva alpínské květeny v době změny klimatu" },
    text: {
      en: "Will cold-adapted alpine plants be wiped out by warming, or can they find refuge in cool microsites? The project combines long-term monitoring of mountain-summit floras with new models that simulate many interacting species at very fine resolution.",
      cs: "Vyhynou chladnomilné alpínské rostliny kvůli oteplování, nebo najdou útočiště v chladných mikrostanovištích? Projekt kombinuje dlouhodobý monitoring květeny horských vrcholů s novými modely, které ve velmi jemném rozlišení simulují mnoho vzájemně působících druhů.",
    },
    links: [{ en: "Project website", cs: "Web projektu", url: "https://www.mountainresearch.at/microclim/" }],
  },
  {
    image: "img/proj-refine-alps.jpg", pos: "50% 40%",
    kind: "acrp",
    years: { en: "2025–2028", cs: "2025–2028" },
    who: { en: "Austrian Climate Research Programme, PI Stefan Dullinger", cs: "Austrian Climate Research Programme, řešitel Stefan Dullinger" },
    title: { en: "Refine-Alps: fine-scale modelling of future alpine plant distribution in the Tyrolean Alps", cs: "Refine-Alps: jemnoškálové modelování budoucího rozšíření alpínských rostlin v Tyrolských Alpách" },
    text: {
      en: "Models of about 100 alpine plant species at a resolution of 1 m², compared with coarser 100 m models, to test whether accounting for microclimate changes the predicted loss of habitat. Run by the University of Vienna with the Austrian Academy of Sciences (GLORIA) and the University of Innsbruck.",
      cs: "Modely zhruba 100 druhů alpínských rostlin v rozlišení 1 m², srovnané s hrubšími modely o rozlišení 100 m, ukazují, zda zohlednění mikroklimatu mění předpovídanou ztrátu stanovišť. Projekt vedou Vídeňská univerzita spolu s Rakouskou akademií věd (GLORIA) a Univerzitou v Innsbrucku.",
    },
    links: [],
  },
  {
    image: "img/proj-trtina.jpg", pos: "30% 55%",
    kind: "own",
    years: { en: "2019–2026", cs: "2019–2026" },
    who: { en: "independent work for the Nature Conservation Agency of the Czech Republic (AOPK ČR), with Veronika Kalníková", cs: "samostatná průběžná práce pro Agenturu ochrany přírody a krajiny ČR (AOPK ČR), s Veronikou Kalníkovou" },
    title: { en: "Reed grass Calamagrostis pseudophragmites on gravel-bed rivers of the Beskids", cs: "Třtina pobřežní (Calamagrostis pseudophragmites) na štěrkonosných řekách Beskyd" },
    text: {
      en: "Repeated surveys of the critically endangered populations along the Morávka, Ostravice and Olza rivers. The grass is an indicator of the state of our gravel-bed rivers.",
      cs: "Opakované sledování kriticky ohrožených populací na řekách Morávka, Ostravice a Olza. Tato tráva je indikátorem stavu našich štěrkonosných řek.",
    },
    links: [
      { en: "Article in Ochrana přírody", cs: "Článek v Ochraně přírody", url: "https://www.casopis.ochranaprirody.cz/vyzkum-a-dokumentace/trtina-pobrezni-v-beskydech/" },
      { en: "Article in Příroda", cs: "Článek v Přírodě", url: "https://doi.org/10.83171/kpzb-6j48" },
      { en: "Article in Deník N", cs: "Článek v Deníku N", url: "https://denikn.cz/2011191/kdyz-rekam-nedovolime-divocit-prispivame-k-vetsim-povodnim-i-ke-ztrate-nenahraditelnych-zivych-druhu/" },
    ],
  },
  {
    image: "img/proj-ziva-dyje.jpg", pos: "50% 50%",
    kind: "own",
    who: { en: "independent initiative", cs: "nezávislá iniciativa" },
    title: { en: "Živá Dyje", cs: "Živá Dyje" },
    text: {
      en: "An initiative calling for public and expert debate on draining part of the Nové Mlýny reservoirs and restoring the floodplain of the Dyje below Pálava. It has no formal structure; scientists, local residents and people from universities, politics, associations and companies take part and speak in their own names.",
      cs: "Iniciativa, která volá po veřejné a odborné debatě o vypuštění části Novomlýnských nádrží a obnově nivy Dyje pod Pálavou. Nemá žádnou formální strukturu; zapojují se vědci, místní obyvatelé i lidé z univerzit, politiky, spolků a firem a vystupují vlastním jménem.",
    },
    links: [
      { en: "In the media", cs: "V médiích", url: "outreach.html#rivers" },
    ],
  },
  {
    image: "img/proj-fevin.jpg", pos: "50% 55%",
    kind: "own",
    title: { en: "Fevín and Fenomor: phenological mapping of dry grasslands", cs: "Fevín a Fenomor: fenologické mapování suchých trávníků" },
    text: {
      en: "Phenological mapping of dry grasslands on Děvín and in the wider Pálava area. Related outputs: two papers with Felicia Fischer and the diploma thesis of Branislav Kopčan on climate change in dry grasslands, which I supervised.",
      cs: "Fenologické mapování suchých trávníků na Děvíně a v širším okolí Pálavy. Související výstupy: dva články s Felicií Fischer a diplomová práce Branislava Kopčana o klimatické změně v suchých trávnících, kterou jsem vedl.",
    },
    links: [
      { en: "Kopčan: diploma thesis (supervisor)", cs: "Kopčan: diplomová práce (vedoucí)", url: "https://is.muni.cz/th/vzuog/" },
      { en: "Fischer et al. 2023", cs: "Fischer et al. 2023", url: "https://doi.org/10.1111/jvs.13182" },
      { en: "Fischer et al. 2020", cs: "Fischer et al. 2020", url: "https://doi.org/10.1111/jvs.12895" },
      { en: "In the media", cs: "V médiích", url: "outreach.html#grasslands+media" },
    ],
  },
  {
    image: "img/proj-hemiparasites.jpg", pos: "50% 22%",
    kind: "gacr",
    years: { en: "2021–2024", cs: "2021–2024" },
    who: { en: "Czech Science Foundation (GA21-22488S), PI Jakub Těšitel, with Kateřina Knotková", cs: "GAČR (GA21-22488S), řešitel Jakub Těšitel, s Kateřinou Knotkovou" },
    title: { en: "Biological control of plant invasions and expansions by native hemiparasites", cs: "Biologická kontrola rostlinných invazí a expanzí pomocí původních poloparazitických rostlin" },
    text: {
      en: "Can native root hemiparasites suppress invasive and expansive plants, and can they help restore overgrown grasslands? Tested in field and cultivation experiments.",
      cs: "Dokážou původní kořenoví poloparazité potlačovat invazní a expanzivní rostliny a pomáhat při obnově zarostlých trávníků? Ověřováno v polních a kultivačních pokusech.",
    },
    links: [
      { en: "Knotková et al. 2025", cs: "Knotková et al. 2025", url: "https://doi.org/10.1111/1365-2664.70183" },
      { en: "Těšitel et al. 2025", cs: "Těšitel et al. 2025", url: "https://doi.org/10.1016/j.jenvman.2025.124120" },
    ],
  },
  {
    image: "img/proj-legumes.jpg", pos: "50% 70%",
    kind: "gacr",
    years: { en: "ongoing", cs: "probíhá" },
    who: { en: "Czech Science Foundation, PI Jakub Těšitel, with Nina Fahs", cs: "GAČR, řešitel Jakub Těšitel, s Ninou Fahs" },
    title: { en: "Hemiparasites and legumes", cs: "Poloparazité a bobovité" },
    text: {
      en: "Ecology of nitrogen-fixing legumes, parasitic plants and their interaction, from pot experiments to continental-scale syntheses.",
      cs: "Ekologie bobovitých rostlin fixujících dusík, parazitických rostlin a jejich vzájemného působení, od nádobových pokusů po syntézy v kontinentálním měřítku.",
    },
    links: [],
  },
  {
    image: "img/proj-hotspots.jpg", pos: "50% 60%",
    kind: "gacr",
    years: { en: "2025–2027", cs: "2025–2027" },
    who: { en: "Czech Science Foundation (GA25-15235S), PI Milan Chytrý", cs: "GAČR (GA25-15235S), řešitel Milan Chytrý" },
    title: { en: "European hotspots of local plant community species richness: origin and current changes", cs: "Evropské hotspoty druhové bohatosti lokálních rostlinných společenstev: původ a současné změny" },
    text: {
      en: "Where in Europe are plant communities richest in species at fine scales, why are they so rich, and how are they changing today?",
      cs: "Kde v Evropě jsou na jemných měřítkách nejbohatší rostlinná společenstva, čím to je a jak se dnes mění?",
    },
    links: [],
  },
  {
    image: "img/proj-lesostep.jpg", pos: "45% 50%",
    who: { en: "bachelor's and master's thesis, Masaryk University", cs: "bakalářská a diplomová práce, Masarykova univerzita" },
    title: { en: "Lesostep: forest-steppe in Central Europe", cs: "Lesostep ve střední Evropě" },
    text: {
      en: "Exposure-related forest-steppe, a mosaic of forest and steppe grassland on slopes of different aspect. Three research papers from 2022 came out of it.",
      cs: "Expoziční lesostep, mozaika lesa a stepních trávníků na svazích různé orientace. Vzešly z ní tři odborné články z roku 2022.",
    },
    links: [
      { en: "Bachelor's thesis", cs: "Bakalářská práce", url: "https://is.muni.cz/th/tq01u/" },
      { en: "Master's thesis", cs: "Diplomová práce", url: "https://theses.cz/id/bv9bh0/?lang=en" },
      { en: "Chytrý et al. 2022 (Preslia)", cs: "Chytrý et al. 2022 (Preslia)", url: "https://doi.org/10.23855/preslia.2022.215" },
      { en: "Chytrý et al. 2022 (J Veg Sci)", cs: "Chytrý et al. 2022 (J Veg Sci)", url: "https://doi.org/10.1111/jvs.13149" },
      { en: "Chytrý et al. 2022 (J Biogeogr)", cs: "Chytrý et al. 2022 (J Biogeogr)", url: "https://doi.org/10.1111/jbi.14364" },
    ],
  },
];
