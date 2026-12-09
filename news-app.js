const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const SHOW = 5;
let expanded = false;

const when = d => { const [y, m, day] = d.split("-").map(Number); return I18N.t("date", y, m, day); };

const item = n => {
  const text = n.text[I18N.lang];
  let label = text;
  if (n.url) { label = el("a", "", text); label.href = n.url; if (/^https?:/.test(n.url)) { label.target = "_blank"; label.rel = "noopener"; } }
  return el("li", "", el("span", "when", when(n.date)), label);
};

const box = document.getElementById("news");
const render = () => {
  box.textContent = "";
  const shown = expanded ? NEWS : NEWS.slice(0, SHOW);
  box.append(el("h2", "", I18N.t("news.title")), el("ul", "news-list", ...shown.map(item)));
  if (NEWS.length > SHOW) {
    const b = el("button", "linkish", I18N.t(expanded ? "news.fewer" : "news.more"));
    b.type = "button";
    b.onclick = () => { expanded = !expanded; render(); };
    box.append(b);
  }
};
I18N.onChange(render);
render();
