const TYPES = ["interview", "media", "talk", "article"];
const TOPICS = ["climate", "grasslands", "rivers"];

const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const when = iso => { const [y, m, d] = iso.split("-").map(Number); return I18N.t("date", y, m, d); };
const picture = d => {
  const yt = (d.url || "").match(/youtube\.com\/watch\?v=([\w-]{11})/);
  return d.image || (yt ? "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg" : "");
};
const tagOf = key => "#" + I18N.t("topic." + key);

const card = d => {
  const outlet = I18N.outlet(d.outlet);
  const media = el("div", d.fit === "contain" ? "media contain" : "media");
  const src = picture(d);
  const fallback = () => { media.textContent = ""; media.classList.add("none"); media.append(el("span", "", outlet)); };
  if (src) {
    const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = fallback; media.append(img);
  } else fallback();
  let title;
  if (d.url) { title = el("a", "", d.title); title.href = d.url; title.target = "_blank"; title.rel = "noopener"; }
  else title = el("span", "", d.title);
  if (d.lang && d.lang !== "en") title.lang = d.lang;
  const tags = el("p", "tags", el("span", "type", I18N.t("type." + d.type)), ...(d.topics || []).map(t => el("span", "", tagOf(t))));
  // a bare year that is already part of the outlet name ("RegioM 2018") is not repeated
  const meta = el("p", "meta", /^\d{4}$/.test(d.date) && d.outlet.includes(d.date) ? outlet : outlet + " · " + when(d.date));
  const text = I18N.lang === "cs" && d.textCs ? d.textCs : d.text;
  return el("li", "", media, el("div", "body", meta, el("h3", "", title), el("p", "text", text), tags));
};

const topicBar = document.getElementById("topics");
const typeBar = document.getElementById("types");
const state = { topic: null, type: null };
const list = document.getElementById("list");

const render = () => {
  const items = OUTREACH
    .filter(d => (!state.topic || (d.topics || []).includes(state.topic)) && (!state.type || d.type === state.type))
    .sort((a, b) => b.date.localeCompare(a.date));
  list.textContent = "";
  if (items.length) list.append(el("ul", "grid", ...items.map(card)));
  else list.append(el("p", "intro-text", I18N.t("out.none")));
  document.getElementById("count").textContent = I18N.t("out.count", items.length);
  topicBar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === (state.topic || ""))));
  typeBar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === (state.type || ""))));
  const h = [state.topic, state.type].filter(Boolean).join("+");
  history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
};

const chips = (bar, keys, field, labelOf) => {
  bar.textContent = "";
  ["", ...keys].forEach(k => {
    const b = el("button", "", k ? labelOf(k) : I18N.t("out.all"));
    b.type = "button"; b.dataset.key = k;
    b.onclick = () => { state[field] = k || null; render(); };
    bar.append(b);
  });
};
const buildChips = () => {
  chips(topicBar, TOPICS, "topic", tagOf);
  chips(typeBar, TYPES, "type", k => I18N.t("type." + k));
};

location.hash.slice(1).split("+").forEach(k => {
  if (TOPICS.includes(k)) state.topic = k;
  if (TYPES.includes(k)) state.type = k;
});
I18N.onChange(() => { buildChips(); render(); });
buildChips();
render();
