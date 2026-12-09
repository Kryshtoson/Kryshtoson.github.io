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
  const media = el("div", "media");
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
  const tags = el("p", "tags", ...(d.topics || []).map(t => el("span", "", "#" + (TOPICS.find(x => x[0] === t) || [, t])[1].replace(/ /g, "-"))));
  const meta = el("p", "meta", d.outlet + " · " + when(d.date));
  return el("li", "", media, el("div", "body", meta, el("h3", "", title), el("p", "text", d.text), tags));
};

const bar = document.getElementById("filters");
const root = document.getElementById("groups");
let active = null;

const render = () => {
  root.textContent = "";
  TYPES.forEach(([type, label]) => {
    const items = OUTREACH
      .filter(d => d.type === type && (!active || (d.topics || []).includes(active)))
      .sort((a, b) => b.date.localeCompare(a.date));
    if (!items.length) return;
    const ul = el("ul", "grid", ...items.map(card));
    root.append(el("section", "group", el("h2", "", label, el("span", "count", String(items.length))), ul));
  });
  if (!root.children.length) root.append(el("p", "intro-text", "Nothing here yet."));
  bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.topic === (active || ""))));
};

[["", "all"], ...TOPICS].forEach(([key, label]) => {
  const b = el("button", "", key ? "#" + label.replace(/ /g, "-") : "All");
  b.type = "button"; b.dataset.topic = key;
  b.onclick = () => { active = key || null; history.replaceState(null, "", key ? "#" + key : location.pathname); render(); };
  bar.append(b);
});
const fromHash = location.hash.slice(1);
if (TOPICS.some(t => t[0] === fromHash)) active = fromHash;
render();
