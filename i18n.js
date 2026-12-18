// Language switch (EN / CZ). Loaded in <head> on every page so the right language shows from the first paint.
// Static page text is written twice in the HTML (class="en" and class="cs"); CSS hides the one not in use.
// Text built by scripts (publications, outreach) is taken from the dictionary below via I18N.t("key").
(() => {
  const root = document.documentElement;
  const plural = (n, one, few, many) => n + " " + (n === 1 ? one : n > 1 && n < 5 ? few : many);

  const T = {
    en: {
      "title.home": "Kryštof Chytrý",
      "title.proj": "Projects · Kryštof Chytrý",
      "title.pub": "Publications · Kryštof Chytrý",
      "title.out": "Outreach · Kryštof Chytrý",
      "title.maps": "Maps · Kryštof Chytrý",
      "desc.home": "Kryštof Chytrý: ecologist, vigneron and conservationist.",
      "desc.proj": "Research projects of Kryštof Chytrý.",
      "desc.pub": "Kryštof Chytrý, plant ecologist at the University of Vienna.",
      "desc.out": "Media appearances, talks and statements by Kryštof Chytrý.",
      "desc.maps": "Interactive maps of temperature, NDVI, snow cover and soil carbon in the Refine-Alps study area.",
      "alt.avatar": "Kryštof Chytrý standing next to tall grasses by a river",
      "pub.search": "Search title, author, journal…",
      "pub.searchLabel": "Search publications",
      "pub.years": "Jump to year",
      "pub.count": (n, total) => n + " of " + total,
      "pub.none": "No publications match.",
      "pub.fewer": "show fewer",
      "pub.all": n => "all " + n + " authors",
      "pub.correction": "Correction",
      "pub.code": "Code",
      "out.topicLabel": "Filter by topic",
      "out.typeLabel": "Filter by type",
      "out.all": "All",
      "out.none": "Nothing here yet.",
      "news.title": "News",
      "news.more": "show older",
      "news.fewer": "show fewer",
      "viewer.title": "Maps of the Refine-Alps study area",
      "out.count": n => n + (n === 1 ? " item" : " items"),
      "kind.erc": "ERC",
      "kind.acrp": "ACRP",
      "kind.gacr": "Czech Science Foundation",
      "kind.own": "Independent",
      "topic.climate": "climate change",
      "topic.grasslands": "grasslands",
      "topic.rivers": "rivers",
      "type.interview": "Interviews",
      "type.media": "In the media",
      "type.talk": "Recorded talks",
      "type.article": "Articles",
      "date": (y, m, d) => (d ? d + " " : "") + (m ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1] + " " : "") + y,
    },
    cs: {
      "title.home": "Kryštof Chytrý",
      "title.proj": "Projekty · Kryštof Chytrý",
      "title.pub": "Publikace · Kryštof Chytrý",
      "title.out": "Popularizace · Kryštof Chytrý",
      "title.maps": "Mapy · Kryštof Chytrý",
      "desc.home": "Kryštof Chytrý: ekolog, vinař a ochránce přírody.",
      "desc.proj": "Výzkumné projekty Kryštofa Chytrého.",
      "desc.pub": "Kryštof Chytrý, rostlinný ekolog na Vídeňské univerzitě.",
      "desc.out": "Mediální vystoupení, přednášky a stanoviska Kryštofa Chytrého.",
      "desc.maps": "Interaktivní mapy teploty, NDVI, sněhové pokrývky a půdního uhlíku ve studijním území Refine-Alps.",
      "alt.avatar": "Kryštof Chytrý stojící u vysokých trav u řeky",
      "pub.search": "Hledat v názvu, autorech, časopise…",
      "pub.searchLabel": "Hledat v publikacích",
      "pub.years": "Přejít na rok",
      "pub.count": (n, total) => n + " z " + total,
      "pub.none": "Žádné publikace neodpovídají hledání.",
      "pub.fewer": "zobrazit méně",
      "pub.all": n => "všech " + n + " autorů",
      "pub.correction": "Oprava",
      "pub.code": "Kód",
      "out.topicLabel": "Filtrovat podle tématu",
      "out.typeLabel": "Filtrovat podle typu",
      "out.all": "Vše",
      "out.none": "Zatím tu nic není.",
      "news.title": "Novinky",
      "news.more": "zobrazit starší",
      "news.fewer": "zobrazit méně",
      "viewer.title": "Mapy zájmového území Refine-Alps",
      "out.count": n => plural(n, "položka", "položky", "položek"),
      "kind.erc": "ERC",
      "kind.acrp": "ACRP",
      "kind.gacr": "GAČR",
      "kind.own": "Nezávislé",
      "topic.climate": "změna-klimatu",
      "topic.grasslands": "travní-porosty",
      "topic.rivers": "řeky",
      "type.interview": "Rozhovory",
      "type.media": "V médiích",
      "type.talk": "Nahrané přednášky",
      "type.article": "Články",
      "date": (y, m, d) => d
        ? d + ". " + ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"][m - 1] + " " + y
        : m ? ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"][m - 1] + " " + y : String(y),
    },
  };
  // Outlet names that differ between the languages (everything else is shown as it is).
  const OUTLETS = {
    cs: {
      "Faculty of Science, Masaryk University": "Přírodovědecká fakulta Masarykovy univerzity",
      "Czech Botanical Society": "Česká botanická společnost",
      "Utrecht University": "Univerzita Utrecht",
    },
  };

  const saved = () => { try { return localStorage.getItem("lang"); } catch (e) { return null; } };
  const asked = new URLSearchParams(location.search).get("lang"); // ?lang=cs makes a link that opens in Czech
  const guess = /^(cs|sk)/i.test(navigator.language || "") ? "cs" : "en";
  let lang = [asked, saved()].find(l => l === "en" || l === "cs") || guess;
  const listeners = [];
  const page = root.dataset.page;

  const t = (key, ...args) => { const v = T[lang][key]; return typeof v === "function" ? v(...args) : v; };

  const apply = () => {
    root.lang = lang; root.dataset.lang = lang;
    if (page) document.title = t("title." + page);
    const meta = document.querySelector('meta[name="description"]');
    if (meta && page) meta.content = t("desc." + page);
    document.querySelectorAll("[data-i18n-attr]").forEach(e =>
      e.dataset.i18nAttr.split(",").forEach(pair => { const [a, k] = pair.split(":"); e.setAttribute(a, t(k)); }));
    document.querySelectorAll("[data-set-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)));
  };

  window.I18N = {
    get lang() { return lang; },
    t,
    outlet: name => (OUTLETS[lang] || {})[name] || name,
    onChange: fn => listeners.push(fn),
    set(next) {
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem("lang", lang); } catch (e) { /* private mode: the choice just isn't remembered */ }
      apply();
      listeners.forEach(fn => fn());
    },
  };

  apply();
  document.addEventListener("DOMContentLoaded", apply);
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-set-lang]");
    if (b) I18N.set(b.dataset.setLang);
  });
})();
