const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const when = iso => { const [y, m, d] = iso.split("-").map(Number); return d + " " + MONTHS[m - 1] + " " + y; };
const picture = d => {
  const yt = d.url.match(/youtube\.com\/watch\?v=([\w-]{11})/);
  return d.image || (yt ? "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg" : "");
};
const grid = document.getElementById("grid");
[...OUTREACH].sort((a, b) => b.date.localeCompare(a.date)).forEach(d => {
  const media = el("div", "media");
  const src = picture(d);
  const fallback = () => { media.textContent = ""; media.classList.add("none"); media.append(el("span", "", d.outlet)); };
  if (src) {
    const img = el("img"); img.src = src; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = fallback; media.append(img);
  } else fallback();
  const a = el("a", "", d.title); a.href = d.url; a.target = "_blank"; a.rel = "noopener";
  if (d.lang && d.lang !== "en") a.lang = d.lang;
  const meta = el("p", "meta", d.outlet + " · " + when(d.date) + (d.lang === "sk" ? " · in Slovak" : ""));
  grid.append(el("li", "", media, el("div", "body", meta, el("h3", "", a), el("p", "text", d.text))));
});
