(() => {
  const box = document.getElementById("gallery");
  if (!PHOTOS.length) return;
  const strip = box.querySelector(".strip");
  PHOTOS.forEach(p => {
    const img = document.createElement("img");
    img.src = p.file; img.alt = p.caption || ""; img.loading = "lazy";
    strip.append(img);
  });
  const current = () => Math.round(strip.scrollLeft / strip.clientWidth);
  const label = () => {
    const i = current();
    box.querySelector(".caption").textContent = PHOTOS[i]?.caption || "";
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
})();
