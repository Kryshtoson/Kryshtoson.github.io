const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
const say = v => (typeof v === "string" ? v : v[I18N.lang]);

const project = p => {
  const meta = [p.years && say(p.years), p.who && say(p.who)].filter(Boolean).join(" · ");
  const tags = el("p", "tags");
  if (p.kind) tags.append(el("span", "type", I18N.t("kind." + p.kind)));
  (p.links || []).forEach(l => {
    const a = el("a", "tag alt", say(l)); a.href = l.url;
    if (/^https?:/.test(l.url)) { a.target = "_blank"; a.rel = "noopener"; }
    tags.append(a);
  });
  const body = el("div", "body", el("h3", "", say(p.title)), meta ? el("p", "meta", meta) : "", el("p", "text", say(p.text)), tags.children.length ? tags : "");
  if (!p.image) return el("li", "", body);
  const img = el("img"); img.src = p.image; img.alt = ""; img.loading = "lazy";
  if (p.pos) img.style.objectPosition = p.pos;
  return el("li", "with-pic", el("div", "pic", img), body);
};

const list = document.getElementById("list");
const render = () => { list.textContent = ""; list.append(el("ul", "", ...PROJECTS.map(project))); };
I18N.onChange(render);
render();
