const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TYPES = [
  ["interview", "Interviews"],
  ["media", "In the media"],
  ["talk", "Recorded talks"],
  ["article", "Articles"],
];
const TOPICS = [["climate", "climate change"], ["grasslands", "grasslands"], ["rivers", "rivers"]];

const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const when = iso => {
  const [y, m, d] = iso.split("-").map(Number);
  return (d ? d + " " : "") + (m ? MONTHS[m - 1] + " " : "") + y;
};
const picture = d => {
  const yt = (d.url || "").match(/youtube\.com\/watch\?v=([\w-]{11})/);
  return d.image || (yt ? "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg" : "");
};

const card = d => {
  const media = el("div", d.fit === "contain" ? "media contain" : "media");
  const src = picture(d);
  const fallback = () => { media.textContent = ""; media.classList.add("none"); media.append(el("span", "", d.outlet)); };
  if (src) {
    const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = fallback; media.append(img);
  } else fallback();
  let title;
  if (d.url) { title = el("a", "", d.title); title.href = d.url; title.target = "_blank"; title.rel = "noopener"; }
  else title = el("span", "", d.title);
  if (d.lang && d.lang !== "en") title.lang = d.lang;
  const typeLabel = (TYPES.find(x => x[0] === d.type) || [, ""])[1];
  const tags = el("p", "tags", ...(typeLabel ? [el("span", "type", typeLabel)] : []), ...(d.topics || []).map(t => el("span", "", tagOf(TOPICS.find(x => x[0] === t) || [t, t]))));
  const meta = el("p", "meta", /^\d{4}$/.test(d.date) && d.outlet.includes(d.date) ? d.outlet : d.outlet + " · " + when(d.date));
  return el("li", "", media, el("div", "body", meta, el("h3", "", title), el("p", "text", d.text), tags));
};

const topicBar = document.getElementById("topics");
const typeBar = document.getElementById("types");
const state = { topic: null, type: null };
const list = document.getElementById("list");
const tagOf = t => "#" + t[1].replace(/ /g, "-");

const render = () => {
  const items = OUTREACH
    .filter(d => (!state.topic || (d.topics || []).includes(state.topic)) && (!state.type || d.type === state.type))
    .sort((a, b) => b.date.localeCompare(a.date));
  list.textContent = "";
  const years = [...new Set(items.map(d => d.date.slice(0, 4)))];
  years.forEach(y => {
    const inYear = items.filter(d => d.date.startsWith(y));
    list.append(el("section", "group", el("h2", "", y, el("span", "count", String(inYear.length))), el("ul", "grid", ...inYear.map(card))));
  });
  if (!items.length) list.append(el("p", "intro-text", "Nothing here yet."));
  document.getElementById("count").textContent = items.length + (items.length === 1 ? " item" : " items");
  topicBar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === (state.topic || ""))));
  typeBar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === (state.type || ""))));
  const h = [state.topic, state.type].filter(Boolean).join("+");
  history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
};

const chips = (bar, rows, key, labelOf) => {
  [["", "All"], ...rows].forEach(r => {
    const b = el("button", "", r[0] ? labelOf(r) : "All");
    b.type = "button"; b.dataset.key = r[0];
    b.onclick = () => { state[key] = r[0] || null; render(); };
    bar.append(b);
  });
};
chips(topicBar, TOPICS, "topic", tagOf);
chips(typeBar, TYPES, "type", r => r[1]);
location.hash.slice(1).split("+").forEach(k => {
  if (TOPICS.some(t => t[0] === k)) state.topic = k;
  if (TYPES.some(t => t[0] === k)) state.type = k;
});
render();
