const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const SHOW = 8;
let expanded = false;

const say = v => (typeof v === "string" ? v : v[I18N.lang]);
const when = d => { const [y, m, day] = d.split("-").map(Number); return I18N.t("date", y, m, day); };
const picture = n => {
  const yt = (n.url || "").match(/youtube\.com\/watch\?v=([\w-]{11})/);
  return n.image || (yt ? "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg" : "");
};

const card = n => {
  const title = say(n.title);
  let head = el("span", "", title);
  if (n.url) {
    head = el("a", "", title, el("span", "ext", " \u2197"));
    head.href = n.url; head.target = "_blank"; head.rel = "noopener";
  }
  const src = picture(n);
  const media = el("div", n.fit === "contain" ? "media contain" : "media");
  const plain = () => { media.textContent = ""; media.classList.add("none"); media.append(el("span", "", n.outlet || "")); };
  if (src) {
    const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = plain;
    media.append(img);
  } else plain();
  return el("li", "", media, el("p", "when", when(n.date) + (n.outlet ? " \u00b7 " + n.outlet : "")), el("h3", "", head), el("p", "text", say(n.text)));
};

const box = document.getElementById("news");
const render = () => {
  box.textContent = "";
  const shown = expanded ? NEWS : NEWS.slice(0, SHOW);
  box.append(el("h2", "", I18N.t("news.title")), el("ul", "news-grid", ...shown.map(card)));
  if (NEWS.length > SHOW) {
    const b = el("button", "linkish", I18N.t(expanded ? "news.fewer" : "news.more"));
    b.type = "button";
    b.onclick = () => { expanded = !expanded; render(); };
    box.append(b);
  }
};
I18N.onChange(render);
render();
