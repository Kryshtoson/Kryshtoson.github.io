const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const SHOW = 6;
let expanded = false;

const when = d => { const [y, m, day] = d.split("-").map(Number); return I18N.t("date", y, m, day); };
const picture = n => {
  const yt = (n.url || "").match(/youtube\.com\/watch\?v=([\w-]{11})/);
  return n.image || (yt ? "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg" : "");
};

const card = n => {
  const text = n.text[I18N.lang];
  let title = text;
  if (n.url) { title = el("a", "", text); title.href = n.url; if (/^https?:/.test(n.url)) { title.target = "_blank"; title.rel = "noopener"; } }
  const src = picture(n);
  const media = el("div", n.fit === "contain" ? "media contain" : "media");
  if (src) {
    const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = () => media.remove();
    media.append(img);
  }
  return el("li", "", src ? media : "", el("div", "body", el("p", "meta", when(n.date)), el("h3", "", title)));
};

const box = document.getElementById("news");
const render = () => {
  box.textContent = "";
  const shown = expanded ? NEWS : NEWS.slice(0, SHOW);
  box.append(el("h2", "", I18N.t("news.title")), el("ul", "grid", ...shown.map(card)));
  if (NEWS.length > SHOW) {
    const b = el("button", "linkish", I18N.t(expanded ? "news.fewer" : "news.more"));
    b.type = "button";
    b.onclick = () => { expanded = !expanded; render(); };
    box.append(b);
  }
};
I18N.onChange(render);
render();
