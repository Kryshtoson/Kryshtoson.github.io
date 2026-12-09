(() => {
  const box = document.getElementById("gallery");
  const say = c => (c && typeof c === "object" ? c[I18N.lang] : c) || "";
  if (!PHOTOS.length) return;
  const strip = box.querySelector(".strip");
  PHOTOS.forEach(p => {
    const img = document.createElement("img");
    img.src = p.file; img.alt = say(p.caption); img.loading = "lazy";
    strip.append(img);
  });
  const current = () => Math.round(strip.scrollLeft / strip.clientWidth);
  const label = () => {
    const i = current();
    box.querySelector(".caption").textContent = say(PHOTOS[i]?.caption);
    box.querySelector(".counter").textContent = (i + 1) + " / " + PHOTOS.length;
  };
  const move = step => {
    const i = (current() + step + PHOTOS.length) % PHOTOS.length; // wraps around at both ends
    strip.scrollTo({ left: i * strip.clientWidth, behavior: "smooth" });
  };
  box.querySelector(".prev").onclick = () => move(-1);
  box.querySelector(".next").onclick = () => move(1);
  strip.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1); }
  });
  strip.addEventListener("scroll", label, { passive: true });
  box.hidden = false;
  label();
  I18N.onChange(() => { label(); strip.querySelectorAll("img").forEach((im, i) => { im.alt = say(PHOTOS[i].caption); }); });
})();
