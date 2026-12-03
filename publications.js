// To add a paper, copy one block, paste it at the top and edit it.
const PUBLICATIONS = [
  {
    "year": 2026,
    "authors": "Chytrý K., Lenoir J., Moser D., Hülber K., Helm N., Hausharter J., Wessely J., Dullinger S.",
    "title": "Why finer spatial resolutions do not necessarily improve species distribution models",
    "journal": "Journal of Ecology",
    "details": "114: e70451",
    "doi": "10.1111/1365-2745.70451"
  },
  {
    "year": 2026,
    "authors": "Paradisiotis M., Chytrý K., Helm N., Hausharter J., Hülber K., Moser D., Wessely J., Kollert A., Mayr A., Rutzinger M., Dullinger S.",
    "title": "Effects of fine-scale topographic variation on climatic connectivity in alpine landscapes",
    "journal": "Alpine Botany",
    "details": "136: 189–202",
    "doi": "10.1007/s00035-026-00373-3"
  },
  {
    "year": 2026,
    "authors": "Wessely J., Chytrý K., Gattringer A., Hausharter J., Helm N., Hülber K., Moser D., Abdaladze O., Andrews C., Barni E., Barolin D., Benito Alonso J.L., von Büren R., Carbognani M., Carnicero P., Di Cecco V., Choler P., Dick J., Fernández Calzado R., De Frenne P., García Lino M.C., Ghosn D., Gigauri K., Graae B., Hilpold A., Jiménez J.J., Kagerl K., Kanka R., Kollar J., Lamprecht A., Lembrechts J., Lenoir J., Lorite J., Nyktas P., Puscas M., Randin C., Rixen C., Rossi G., Saccone P., Ursu T.-M., Vanneste T., Varricchione M., Vittoz P., Winkler M., Wipf S., Pauli H., Dullinger S.",
    "title": "Rising plant extinction rates on European mountain summits",
    "journal": "Science",
    "details": "393: 1021–1026",
    "doi": "10.1126/science.aed2974"
  },
  {
    "year": 2026,
    "authors": "Hausharter J., Wessely J., Helm N., Chytrý K., Hülber K., Moser D., García Lino M.C., Kagerl K., Lamprecht A., Lenoir J., Kollert A., Mayr A., Rutzinger M., Choler P., De Frenne P., Lembrechts J.J., Abdaladze O., Andrews C., Barančok P., Benito-Alonso J.-L., Cañadas E.M., Carbognani M., Carnicero P., Corcket E., Di Musciano M., Dick J., Gigauri K., Hilpold A., Jiménez J.J., Lorite J., Morra di Cella U., Nyktas P., Orsenigo S., Palaj A., Petey M., Pușcaș M., Randin C., Remoundou I., Rixen C., Saccone P., Stanisci A., Theurillat J.-P., Ursu T.-M., Vanneste T., von Büren R.S., Wipf S., Winkler M., Pauli H., Dullinger S.",
    "title": "Widespread thermophilization but weak link to climate warming in Europe’s summit plant communities",
    "journal": "Nature Ecology & Evolution",
    "details": "10: 1838–1851",
    "doi": "10.1038/s41559-026-03150-x",
    "correction": "10.1038/s41559-026-03189-w"
  },
  {
    "year": 2026,
    "authors": "Chytrý K., Clark A.T., Dullinger S., Chytrý M., Těšitel J., Bruelheide H., Doležal J., Fenu G., Hájek M., Hájková P., Jandt U., Kertész M., Ónodi G., Petřík P., Černý T., Friesová K.",
    "title": "Can we trust vegetation resurveys?",
    "journal": "Journal of Ecology",
    "details": "114: e70425",
    "doi": "10.1111/1365-2745.70425"
  },
  {
    "year": 2026,
    "authors": "Vrábel B., Chytrý K., Moser D., Hülber K., Wessely J., Helm N., Kollert A., Mayr A., Hausharter J., Pauli H., Fallgatter M., Eden W., Dullinger S.",
    "title": "Beyond temperature: the environmental constraints of high-mountain microrefugia",
    "journal": "Journal of Ecology",
    "details": "e70422",
    "doi": "10.1111/1365-2745.70422"
  },
  {
    "year": 2026,
    "authors": "Dietrichstein L., Helm N., Chytrý K., Mayr A., Wessely J., Kollert A., Herberich M.M.",
    "title": "Mesoclimatic origin affects alpine plant germination but not its plasticity",
    "journal": "Oikos",
    "details": "e12095",
    "doi": "10.1002/oik.12095"
  },
  {
    "year": 2026,
    "authors": "Peters F., Dullinger S., Watzinger A., Mayer M., Hülber K., Helm N., Chytrý K., Matijević V., García P.O., Türk N., Hietz P.",
    "title": "Inter- and intraspecific variation in foliar elemental concentrations in alpine plants",
    "journal": "Alpine Botany",
    "details": "",
    "doi": "10.1007/s00035-026-00371-5"
  },
  {
    "year": 2026,
    "authors": "Di Pietro R., Proietti E., Di Marzio P., Noor Hussain A., Budde K.B., Chytrý K., Filesi L., Gailing O., Gianguzzi L., Iamonico D., Kuzmanović N., Lakušić D., Loidi J., Masin R., Škvorc Ž., Spampinato G., Stevanoski I., Vincent B., Willner W., Fortini P.",
    "title": "Genetic and morphological variation in taxonomically critical populations of Quercus petraea s.l. in Southern Europe",
    "journal": "European Journal of Forest Research",
    "details": "145: 107",
    "doi": "10.1007/s10342-026-01938-x"
  },
  {
    "year": 2026,
    "authors": "Chytrý K., Helm N., Hausharter J., Hülber K., Moser D., Wessely J., De Frenne P., Kollert A., Lembrechts J.J., Lenoir J., Mayr A., Pauli H., Rutzinger M., Saccone P., Winkler M., Dullinger S.",
    "title": "Reconsidering climatic predictors for high-resolution niche models of alpine plants",
    "journal": "Oikos",
    "details": "e11545",
    "doi": "10.1002/oik.11545"
  },
  {
    "year": 2026,
    "authors": "Kollert A., Chytrý K., Helm N., Hülber K., Moser D., Wessely J., Lhermitte S., Gascoin S., Mayr A., Saccone P., Hausharter J., Warscher M., Strasser U., Dullinger S., Rutzinger M.",
    "title": "Does meter-scale snow data matter for modelling alpine plant distribution? A comparison of four data sources at two resolutions",
    "journal": "Ecological Modelling",
    "details": "511: 111366",
    "doi": "10.1016/j.ecolmodel.2025.111366"
  },
  {
    "year": 2025,
    "authors": "Knotková K., Těšitelová T., Knotek A., Axmanová I., Chytrý K., Chytrá H., Plesková Z., Preislerová Z., Těšitel J.",
    "title": "Biocontrol by a native hemiparasite: rapid suppression of noxious invasive plants in a field experiment",
    "journal": "Journal of Applied Ecology",
    "details": "62: 3514–3524",
    "doi": "10.1111/1365-2664.70183"
  },
  {
    "year": 2025,
    "authors": "Bricca A., Jiménez-Alfaro B., Chytrý M., Chytrý K., Padullés Cubino J., Fernández-González F., Ciaramella D., Alessi N., Argagnon O., Cerabolini B., Chiarucci A., Dang-Le A.T., Dalle Fratte M., Dziuba T., Kavgacı A., Jandt U., Niinemets Ü., Šibíková M., Vassilev K., Valachovič M., Willner W., Bonari G.",
    "title": "Biodiversity within and beyond the native distribution of tree species: the case of Pinus nigra forests in Europe",
    "journal": "Global Ecology and Biogeography",
    "details": "34: e70036",
    "doi": "10.1111/geb.70036"
  },
  {
    "year": 2025,
    "authors": "Fallgatter M., Dullinger S., Hülber K., Moser D., Helm N., Chytrý K., Hausharter J., Wessely J.",
    "title": "How well do SDMs calibrated at large extents predict distribution in sub-areas: a case study",
    "journal": "Ecological Modelling",
    "details": "507: 111170",
    "doi": "10.1016/j.ecolmodel.2025.111170"
  },
  {
    "year": 2025,
    "authors": "Těšitel J., Chytrý K., Vašíček M., Blažek P., Galvánek D., Fajmon K., Holá E., Horník J., Jiráská Š., Machač O., Mládek J., Mudrák O., Řehounková K., Těšitelová T., Turisová I., Malenovský I.",
    "title": "Hemiparasitic plants facilitate ecological restoration of encroached European grasslands",
    "journal": "Journal of Environmental Management",
    "details": "374: 124120",
    "doi": "10.1016/j.jenvman.2025.124120",
    "code": "https://github.com/Kryshtoson/Hemiparasitic_plants_facilitate_ecological_restoration_of_European_grassland_ecosystems"
  },
  {
    "year": 2025,
    "authors": "De Frenne P., Beugnon R., Klinges D., Lenoir J., Niittynen P., Pincebourde S., Senior R.A., Aalto J., Chytrý K., Gillingham P.K., Greiser C., Gril E., Haesen S., Kearney M., Kopecký M., le Roux P.C., Luoto M., Maclean I., Man M., Penczykowski R., van den Brink L., Van de Vondel S., De Pauw K., Lembrechts J.J., Kemppinen J., Van Meerbeek K.",
    "title": "Ten practical guidelines for microclimate research in terrestrial ecosystems",
    "journal": "Methods in Ecology and Evolution",
    "details": "16: 269–294",
    "doi": "10.1111/2041-210x.14476"
  },
  {
    "year": 2024,
    "authors": "Chytrý K., Helm N., Hülber K., Moser D., Wessely J., Hausharter J., Kollert A., Mayr A., Rutzinger M., Winkler M., Pauli H., Saccone P., Paetzolt M., Hietz P., Dullinger S.",
    "title": "Limited impact of microtopography on alpine plant distribution",
    "journal": "Ecography",
    "details": "2024: e06744",
    "doi": "10.1111/ecog.06744"
  },
  {
    "year": 2024,
    "authors": "Ciaramella D., Viti M.M., Landi M., Chytrý K., Angiolini C., Bonari G.",
    "title": "Vegetation diversity of Pinus pinaster forests in the Italian Peninsula",
    "journal": "Vegetation Classification and Survey",
    "details": "5: 289–300",
    "doi": "10.3897/vcs.118023"
  },
  {
    "year": 2024,
    "authors": "Helm N., Chytrý K., Hülber K., Moser D., Wessely J., Gattringer A., Hausharter J., Pauli H., Winkler M., Saccone P., Lamprecht A., Rutzinger M., Mayr A., Kollert A., Dullinger S.",
    "title": "Fine-scale alpine plant community assembly: relative roles of environmental sorting, dispersal processes and species interactions",
    "journal": "Journal of Ecology",
    "details": "112: 2745–2757",
    "doi": "10.1111/1365-2745.14401"
  },
  {
    "year": 2024,
    "authors": "Axmanová I., Chytrý K., Boublík K., Chytrý M., Dřevojan P., Ekrtová E., Fajmon K., Hájková P., Härtel H., Hejda M., Horáková V., Jongepier J.W., Kalníková V., Kaplan Z., Koutecký P., Lustyk P., Pergl J., Prach K., Pyšek P., Sádlo J., Vojík M., Těšitel J.",
    "title": "Catalogue of expansive plants of the Czech Republic",
    "journal": "Preslia",
    "details": "96: 299–327",
    "doi": "10.23855/preslia.2024.299"
  },
  {
    "year": 2024,
    "authors": "Knollová I., Chytrý M., Bruelheide H., Dullinger S., Jandt U., Bernhardt-Römermann M., Biurrun I., de Bello F., Glaser M., Hennekens S., Jansen F., Jiménez-Alfaro B., Kadaš D., Kaplan E., Klinkovská K., Lenzner B., Pauli H., Sperandii M.G., Verheyen K., Winkler M., Abdaladze O., Aćić S., Acosta A.T.R., Alignier A., Andrews C., Arlettaz R., Attorre F., Axmanová I., Babbi M., Baeten L., Baran J., Barni E., Benito-Alonso J.-L., Berg C., Bergamini A., Berki I., Boch S., Bock B., Bode F., Bonari G., Boublík K., Britton A.J., Brunet J., Bruzzaniti V., Buholzer S., Burrascano S., Campos J.A., Carlsson B.-G., Carranza M.L., Černý T., Charmillot K., Chiarucci A., Choler P., Chytrý K., Corcket E., Csecserits A., Cutini M., Czarniecka-Wiera M., Danihelka J., de Francesco M.C., De Frenne P., Di Musciano M., De Sanctis M., Deák B., Decocq G., Dembicz I., Dengler J., Di Cecco V., Dick J., Diekmann M., Dierschke H., Dirnböck T., Doerfler I., Doležal J., Döring U., Durak T., Dwyer C., Ejrnæs R., Ermakova I., Erschbamer B., Fanelli G., Fernández-Calzado M.-R., Fickert T., Fischer A., Fischer M., Foremnik K., Frouz J., García-González R., García-Magro D., García-Mijangos I., Gavilán R.G., Germ M., Ghosn D., Gigauri K., Gizela J., Golob A., Golub V., Gómez-García D., Gowing D., Grytnes J.-A., Güler B., Gutiérrez-Girón A., Haase P., Haider S., Hájek M., Halassy M., Harásek M., Härdtle W., Heinken T., Hester A., Humbert J.-Y., Ibáñez R., Illa E., Jaroszewicz B., Jensen K., Jentsch A., Jiroušek M., Kalníková V., Kanka R., Kapfer J., Kazakis G., Kermavnar J., Kesting S., Khanina L., Kindermann E., Kotrík M., Koutecký T., Kozub Ł., Kuhn G., Kutnar L., La Montagna D., Lamprecht A., Lenoir J., Lepš J., Leuschner C., Lorite J., Madsen B., Ugarte R.M., Malicki M., Maliniemi T., Máliš F., Maringer A., Marrs R., Matesanz S., Metze K., Meyer S., Millett J., Mitchell R.J., Moeslund J.E., Moiseev P., di Cella U.M., Mudrák O., Müller F., Müller N., Naaf T., Nagy L., Napoleone F., Nascimbene J., Navrátilová J., Ninot J.M., Niu Y., Normand S., Ogaya R., Onipchenko V., Orczewska A., Ortmann-Ajkai A., Pakeman R.J., Pardo I., Pätsch R., Peet R.K., Penuelas J., Peppler-Lisbach C., Pérez-Hernández J., Pérez-Haase A., Petraglia A., Petřík P., Pielech R., Piórkowski H., Pladevall-Izard E., Poschlod P., Prach K., Praleskouskaya S., Prokhorov V., Provoost S., Pușcaș M., Pustková Š., Randin C.F., Rašomavičius V., Reczyńska K., Rédei T., Řehounková K., Richner N., Risch A.C., Rixen C., Rosbakh S., Roscher C., Rosenthal G., Rossi G., Rötzer H., Roux C., Rumpf S.B., Ruprecht E., Rūsiņa S., Sanz-Zubizarreta I., Schindler M., Schmidt W., Schories D., Schrautzer J., Schubert H., Schuetz M., Schwabe A., Schwaiger H., Schwartze P., Šebesta J., Seiler H., Šilc U., Silva V., Šmilauer P., Šmilauerová M., Sperle T., Stachurska-Swakoń A., Stanik N., Stanisci A., Steffen K., Storm C., Stroh H.G., Sugorkina N., Świerkosz K., Świerszcz S., Szymura M., Teleki B., Thébaud G., Theurillat J.-P., Tichý L., Treier U.A., Turtureanu P.D., Ujházy K., Ujházyová M., Ursu T.M., Uziębło A.K., Valkó O., Van Calster H., Van Meerbeek K., Vandevoorde B., Vandvik V., Varricchione M., Vassilev K., Villar L., Virtanen R., Vittoz P., Voigt W., von Hessberg A., von Oheimb G., Wagner E., Walther G.-R., Wellstein C., Wesche K., Wilhelm M., Willner W., Wipf S., Wittig B., Wohlgemuth T., Woodcock B.A., Wulf M., Essl F.",
    "title": "ReSurveyEurope: a database of resurveyed vegetation plots in Europe",
    "journal": "Journal of Vegetation Science",
    "details": "35: e13235",
    "doi": "10.1111/jvs.13235"
  },
  {
    "year": 2024,
    "authors": "Lososová Z., Danihelka J., Dřevojan P., Hájek O., Kalusová V., Večeřa M., Chytrý K., Chytrý M., Čeplová N., Filippov P., Jiroušek M., Kadaš D., Kalníková V., Knollová I., Macků M., Niederle J., Novák P., Rohel J., Rotreklová O., Řepka R., Řezníčková M., Šmerdová E., Šumberová K., Veselý P., Vymazalová M., Wirth T., Tichý L.",
    "title": "Flora of the city of Brno, Czech Republic",
    "journal": "Preslia",
    "details": "96: 123–147",
    "doi": "10.23855/preslia.2024.123"
  },
  {
    "year": 2024,
    "authors": "Chytrá H., Borovyk D., Krejčová M., Kadaš D., Kizek K., Večerík Z., Chytrý K.",
    "title": "Méně kosení, méně diverzity: vliv frekvence kosení na vegetaci suchých trávníků na jižní Moravě [Less mowing, less diversity: the effect of mowing frequency on vegetation of dry grasslands in southern Moravia]",
    "journal": "Příroda",
    "details": "44: 87–104",
    "doi": ""
  },
  {
    "year": 2024,
    "authors": "Sedláček J., Vavrouchová H., Chytrý K., Ulrich O., Oppeltová P., Geršl M., Kohoutková K., Klepárník R., Kučera P., Vlček V., Šimečková J., Žallmannová E.",
    "title": "Spatially Explicit Model for Assessing the Impacts of Groundwater Protection Measures in the Vicinity of the Hranice Abyss",
    "journal": "Land",
    "details": "13: 1747",
    "doi": "10.3390/land13111747"
  },
  {
    "year": 2024,
    "authors": "Sedláček J., Štefl L., Klepárník R., Chytrý K., Zhurauskaya N., Hrušková L., Kučera P.",
    "title": "Advancing Urban Ecology Research with UAV: A Study on NDVI and Individual Tree Vitality Assessment in Species-rich Parks",
    "journal": "Journal of Digital Landscape Architecture",
    "details": "2024: 592–604",
    "doi": "10.14627/537752054"
  },
  {
    "year": 2023,
    "authors": "Fischer F.M., Chytrý K., Chytrá H., Chytrý M., Těšitel J.",
    "title": "Seasonal beta-diversity of dry grassland vegetation: divergent peaks of aboveground biomass and species richness",
    "journal": "Journal of Vegetation Science",
    "details": "34: e13182",
    "doi": "10.1111/jvs.13182"
  },
  {
    "year": 2022,
    "authors": "Hiebl B., Mayr A., Kollert A., Rutzinger M., Bremer M., Helm N., Chytrý K.",
    "title": "Vegetation cover mapping from RGB webcam time series for land surface emissivity retrieval in high mountain areas",
    "journal": "ISPRS Annals of the Photogrammetry, Remote Sensing and Spatial Information Sciences",
    "details": "V-2-2022: 367–374",
    "doi": "10.5194/isprs-annals-v-2-2022-367-2022"
  },
  {
    "year": 2022,
    "authors": "Chytrý K., Prokešová H., Duchoň M., Grulich V., Chytrý M., Divíšek J.",
    "title": "Substrate associated biogeographical patterns in the north-western Pannonian forest-steppe",
    "journal": "Preslia",
    "details": "94: 215–232",
    "doi": "10.23855/preslia.2022.215"
  },
  {
    "year": 2022,
    "authors": "Chytrý K., Prokešová H., Duchoň M., Klinkovská K., Novák P., Chytrý M., Divíšek J.",
    "title": "Ecotones in Central European forest-steppe: edge effect occurs on hard rocks but not on loess",
    "journal": "Journal of Vegetation Science",
    "details": "33: e13149",
    "doi": "10.1111/jvs.13149"
  },
  {
    "year": 2022,
    "authors": "Chytrý K., Willner W., Chytrý M., Divíšek J., Dullinger S.",
    "title": "Central European forest-steppe: an ecosystem shaped by climate, topography and disturbances",
    "journal": "Journal of Biogeography",
    "details": "49: 1006–1020",
    "doi": "10.1111/jbi.14364"
  },
  {
    "year": 2022,
    "authors": "Danihelka J., Chytrý K., Harásek M., Hubatka P., Klinkovská K., Kratoš F., Kučerová A., Slachová K., Szokala D., Prokešová H., Šmerdová E., Večeřa M., Chytrý M.",
    "title": "Halophytic flora and vegetation in southern Moravia and northern Lower Austria: past and present",
    "journal": "Preslia",
    "details": "94: 13–110",
    "doi": "10.23855/preslia.2022.013"
  },
  {
    "year": 2022,
    "authors": "Divíšek J., Večeřa M., Welk E., Danihelka J., Chytrý K., Douda J., Chytrý M.",
    "title": "Origin of the Central European steppe flora: insights from palaeodistribution modelling and migration simulations",
    "journal": "Ecography",
    "details": "2022: e06293",
    "doi": "10.1111/ecog.06293"
  },
  {
    "year": 2021,
    "authors": "Bonari G., Fernández-González F., Çoban S., Monteiro-Henriques T., Bergmeier E., Didukh Y.P., Xystrakis F., Angiolini C., Chytrý K., Acosta A.T.R., Agrillo E., Costa J.C., Danihelka J., Hennekens S.M., Kavgacı A., Knollová I., Neto C.S., Sağlam C., Škvorc Ž., Tichý L., Chytrý M.",
    "title": "Classification of the Mediterranean pine forest vegetation",
    "journal": "Applied Vegetation Science",
    "details": "24: e12544",
    "doi": "10.1111/avsc.12544"
  },
  {
    "year": 2021,
    "authors": "Kalníková V., Chytrý K., Biţa-Nicolae C., Bracco F., Font X., Iakushenko D., Kącki Z., Kudrnovsky H., Landucci F., Lustyk P., Milanović Đ., Šibík J., Šilc U., Uziębło A.K., Villani M., Chytrý M.",
    "title": "Vegetation of the European mountain river gravel bars: a formalized classification",
    "journal": "Applied Vegetation Science",
    "details": "24: e12542",
    "doi": "10.1111/avsc.12542"
  },
  {
    "year": 2020,
    "authors": "Fischer F.M., Chytrý K., Těšitel J., Danihelka J., Chytrý M.",
    "title": "Weather fluctuations drive short-term dynamics and long-term stability in plant communities: a 25-year study in a Central European dry grassland",
    "journal": "Journal of Vegetation Science",
    "details": "31: 711–721",
    "doi": "10.1111/jvs.12895",
    "note": "Fischer and Chytrý K. share first authorship",
    "shared": true
  },
  {
    "year": 2020,
    "authors": "Kalníková V., Chytrý K., Novák P., Zukal D., Chytrý M.",
    "title": "Natural habitat and vegetation types of river gravel bars in the Caucasus Mountains",
    "journal": "Folia Geobotanica",
    "details": "55: 41–62",
    "doi": "10.1007/s12224-020-09364-6",
    "correction": "10.1007/s12224-020-09373-5"
  },
  {
    "year": 2020,
    "authors": "Bonari G., Chytrý K., Çoban S., Chytrý M.",
    "title": "Natural forests of Pinus pinea in western Turkey: a priority for conservation",
    "journal": "Biodiversity and Conservation",
    "details": "29: 3877–3898",
    "doi": "10.1007/s10531-020-02052-z"
  },
  {
    "year": 2020,
    "authors": "Vančurová L., Kalníková V., Peksa O., Škvorová Z., Malíček J., Moya P., Chytrý K., Černajová I., Škaloud P.",
    "title": "Symbiosis between river and dry lands: phycobiont dynamics on river gravel bars",
    "journal": "Algal Research",
    "details": "51: 102062",
    "doi": "10.1016/j.algal.2020.102062"
  },
  {
    "year": 2019,
    "authors": "Chytrý K., Novák P., Kalníková V., Večeřa M., Prokešová H., Dřevojan P., Chytrý M.",
    "title": "Dry grassland vegetation in the Transcarpathian Lowland (western Ukraine)",
    "journal": "Tuexenia",
    "details": "39: 335–355",
    "doi": "10.14471/2019.39.009"
  },
  {
    "year": 2019,
    "authors": "Novák P., Zukal D., Kalníková V., Chytrý K., Kavgacı A.",
    "title": "Ecology and syntaxonomy of Colchic forests in south-western Georgia (Caucasus region)",
    "journal": "Phytocoenologia",
    "details": "49: 231–248",
    "doi": "10.1127/phyto/2019/0250"
  },
  {
    "year": 2019,
    "authors": "Bonari G., Fiaschi T., Chytrý K., Biagioli M., Angiolini C.",
    "title": "Coriaria myrtifolia-dominated vegetation: Syntaxonomic considerations on a newly found community type in Tuscany (Italy)",
    "journal": "Plant Sociology",
    "details": "56: 99–112",
    "doi": "10.7338/pls2019562/07"
  },
  {
    "year": 2018,
    "authors": "Kalníková V., Chytrý K., Chytrý M.",
    "title": "Early vegetation succession on gravel bars of Czech Carpathian streams",
    "journal": "Folia Geobotanica",
    "details": "53: 317–332",
    "doi": "10.1007/s12224-018-9323-6"
  },
  {
    "year": 2018,
    "authors": "Kalníková V., Chytrý K., Novák P., Kubešová S.",
    "title": "Bryum klinggraeffii, a moss new to Georgia – first record for the Greater Caucasus",
    "journal": "Herzogia",
    "details": "31: 982–987",
    "doi": "10.13158/heia.31.2.2018.982"
  }
];
