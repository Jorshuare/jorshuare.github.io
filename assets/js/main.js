{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* footer year */
  const yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* light / dark switch (remembered in this browser only) */
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* mobile menu */
  const menu = $("#menu"), navMenu = $("#nav-menu");
  menu.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  $$(".nav-link").forEach((a) => a.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));

  /* header shadow once the page scrolls */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("shadow", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* underline the menu item of the section in view */
  const links = $$(".nav-link");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.map((a) => $(a.getAttribute("href"))).filter(Boolean).forEach((s) => spy.observe(s));

  /* BibTeX */
  $$(".bib").forEach((b) => b.addEventListener("click", () => {
    const pre = document.getElementById(b.dataset.bib);
    if (pre) pre.hidden = !pre.hidden;
  }));

  /* Education / Work tabs */
  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    $$(".tab").forEach((x) => { x.classList.toggle("on", x === t); x.setAttribute("aria-selected", x === t); });
    $$(".timeline").forEach((tl) => tl.classList.toggle("on", tl.id === t.dataset.tab));
  }));

  /* gallery: masonry wall built from assets/js/gallery.js */
  const photos = Array.isArray(window.GALLERY) ? window.GALLERY : [];
  const grid = $("#grid");
  grid.innerHTML = photos.length
    ? photos.map((p, i) => `<button class="tile" data-i="${i}" aria-label="${esc(p.caption || "Open photo")}"><img src="${esc(p.src)}" alt="${esc(p.caption || "")}" loading="lazy"></button>`).join("")
    : `<p class="empty">Photos coming soon.</p>`;

  /* lightbox */
  const lb = $("#lb"), lbimg = $("#lbimg"), lbcap = $("#lbcap");
  let idx = 0, lastFocus = null;
  const show = (i) => {
    idx = (i + photos.length) % photos.length;
    lbimg.src = photos[idx].src;
    lbimg.alt = photos[idx].caption || "";
    lbcap.textContent = photos[idx].caption || "";
  };
  const open = (i) => { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbx").focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
  grid.addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) open(+t.dataset.i); });
  $("#lbx").addEventListener("click", close);
  $("#lbp").addEventListener("click", () => show(idx - 1));
  $("#lbn").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
}
