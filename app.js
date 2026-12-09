const ME = "Chytrý K.";
const ITALIC = ["Quercus petraea", "Pinus nigra", "Pinus pinaster", "Pinus pinea", "Bryum klinggraeffii"];
const list = document.getElementById("list");
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const fold = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function authorsNode(str) {
  const all = str.split(", ");
  const p = el("p", "authors");
  const draw = full => {
    p.textContent = "";
    let shown = all.map((_, i) => i);
    if (!full && all.length > 12) shown = shown.filter(i => i < 6 || all[i] === ME || i === all.length - 1);
    shown.forEach((i, k) => {
      if (k) p.append(i - shown[k - 1] > 1 ? ", … " : ", ");
      p.append(all[i] === ME ? el("strong", "", all[i]) : all[i]);
    });
    if (all.length > 12) {
      const b = el("button", "more", full ? I18N.t("pub.fewer") : I18N.t("pub.all", all.length));
      b.type = "button"; b.onclick = () => draw(!full); p.append(" ", b);
    }
  };
  draw(false);
  return p;
}

function titleNode(t) {
  const h = el("h3");
  t.split(new RegExp("(" + ITALIC.join("|") + ")")).forEach(s => h.append(ITALIC.includes(s) ? el("em", "", s) : s));
  return h;
}

function link(cls, text, href) { const a = el("a", cls, text); a.href = href; return a; }

function item(d) {
  const li = el("li");
  li.append(titleNode(d.title), authorsNode(d.authors));
  const meta = el("p", "meta");
  meta.append(el("em", "", d.journal), d.details ? " " + d.details : "");
  const tags = el("p", "tags");
  if (d.doi) tags.append(link("tag", "doi:" + d.doi, "https://doi.org/" + d.doi));
  if (d.correction) tags.append(link("tag alt", I18N.t("pub.correction"), "https://doi.org/" + d.correction));
  if (d.code) tags.append(link("tag alt", I18N.t("pub.code"), d.code));
  li.append(meta, tags);
  if (d.note) li.append(el("p", "note", d.note));
  return li;
}

function render() {
  const q = fold(document.getElementById("q").value.trim());
  const first = document.getElementById("first").checked;
  const hits = PUBLICATIONS.filter(d =>
    (!first || d.authors.startsWith(ME) || d.shared) &&
    fold([d.title, d.authors, d.journal, d.year].join(" ")).includes(q));
  const years = [...new Set(hits.map(d => d.year))].sort((a, b) => b - a);
  list.textContent = "";
  const jump = document.getElementById("years"); jump.textContent = "";
  years.forEach(y => {
    jump.append(link("", y, "#y" + y));
    const s = el("section"); s.id = "y" + y;
    const ul = el("ul");
    hits.filter(d => d.year === y).forEach(d => ul.append(item(d)));
    s.append(el("h2", "", y), ul); list.append(s);
  });
  if (!hits.length) list.append(el("p", "", I18N.t("pub.none")));
  document.getElementById("count").textContent = I18N.t("pub.count", hits.length, PUBLICATIONS.length);
}
document.getElementById("q").addEventListener("input", render);
document.getElementById("first").addEventListener("change", render);
I18N.onChange(render);
render();
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
