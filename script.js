/* Verne Engineering — Carrusel y proyectos ES / EN — revisión JPG */
(() => {
  "use strict";

  const root = new URL("./", document.currentScript.src);
  const en = document.documentElement.lang.toLowerCase().startsWith("en");
  const t = (es, english) => en ? english : es;
  const id = t("proyectos", "projects");
  const home = new URL(en ? "en/" : "./", root);
  const images = [
    ["preview.JPG", "Modelo CAD — vista de conjunto", "CAD model — assembly view"],
    ["7.JPG", "Diseño mecánico — vista 7", "Mechanical design — view 7"],
    ["preview4.JPG", "Modelo CAD — detalle 4", "CAD model — detail 4"],
    ["10.JPG", "Diseño mecánico — vista 10", "Mechanical design — view 10"],
    ["Vista_2.JPG", "Modelo CAD — vista 2", "CAD model — view 2"],
    ["Vista_3.JPG", "Modelo CAD — vista 3", "CAD model — view 3"],
    ["11.JPG", "Diseño mecánico — vista 11", "Mechanical design — view 11"],
    ["Vista_10.JPG", "Modelo CAD — vista de detalle", "CAD model — detail view"],
    ["preview5.JPG", "Modelo CAD — detalle 5", "CAD model — detail 5"],
    ["Vista_8.JPG", "Modelo CAD — vista 8", "CAD model — view 8"],
    ["Vista_6.JPG", "Modelo CAD — vista 6", "CAD model — view 6"],
    ["preview6.JPG", "Modelo CAD — detalle 6", "CAD model — detail 6"]
  ];
  const url = i => new URL("images/" + images[i][0], root).href;
  const caption = i => images[i][en ? 2 : 1];

  function init() {
    document.querySelectorAll("#year").forEach(el => {
      el.textContent = new Date().getFullYear();
    });

    const hero = document.querySelector(".hero-grid");
    const services = document.querySelector(".services");
    const isHome = Boolean(hero && services);
    const nav = document.querySelector("header nav");

    if (nav && !nav.querySelector(".ve-project-link")) {
      const link = document.createElement("a");
      link.className = "ve-project-link";
      link.href = isHome ? "#" + id : home.href + "#" + id;
      link.textContent = t("Proyectos", "Projects");
      const second = nav.querySelectorAll("a")[1];
      nav.insertBefore(link, second || null);
    }

    if (!isHome || document.getElementById(id)) return;

    const style = document.createElement("style");
    style.textContent = `
      .hero-grid.ve-hero {display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)!important;align-items:center;gap:clamp(22px,3vw,44px);min-height:0!important;padding:clamp(28px,4vw,60px) 0}
      .ve-hero .hero-copy {padding:0!important;min-width:0;max-width:none!important}
      .ve-hero h1 {font-size:clamp(38px,4.2vw,64px);line-height:1.12;letter-spacing:-.045em}
      .ve-hero .hero-foot {display:none!important}
      .ve-carousel {position:relative;min-width:0;width:100%;isolation:isolate;color:#14283d}
      .ve-stage {position:relative;aspect-ratio:1.77;overflow:hidden;border-radius:12px;background:#e8edf2}
      .ve-stage img {display:block;width:100%;height:100%;object-fit:cover;object-position:55% center}
      .ve-arrow,.ve-pause,.ve-close,.ve-dialog-arrow {font:inherit;cursor:pointer;border:0;background:#fff;color:#123248;display:grid;place-items:center;box-shadow:0 2px 14px #132c4520}
      .ve-arrow {position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;font-size:30px;line-height:1;z-index:2}
      .ve-prev {left:12px}.ve-next {right:12px}
      .ve-controls {display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 0 0}
      .ve-dot {border:0;background:transparent;cursor:pointer;width:22px;height:28px;display:grid;place-items:center;padding:0}
      .ve-dot::after {content:"";width:9px;height:9px;border-radius:50%;background:#aabdc8}
      .ve-dot[aria-current="true"]::after {background:#007c89;outline:2px solid #fff;box-shadow:0 0 0 3px #007c89}
      .ve-pause {width:36px;height:36px;border-radius:50%;font-size:16px;margin-left:6px}
      .ve-carousel-caption {font:inherit;font-weight:600;font-size:13px;line-height:1.5;text-align:center;margin:5px 0 0;color:inherit}
      .ve-gallery {background:#eaf4f8;color:#14283d;padding:clamp(42px,6vw,82px) 0;scroll-margin-top:100px;position:relative;isolation:isolate}
      .ve-gallery .ve-heading {display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:24px}
      .ve-gallery h2 {font-size:clamp(30px,3vw,44px);line-height:1.15;letter-spacing:-.045em;margin:0;color:#14283d}
      .ve-gallery .section-label {color:#087f89;margin:0 0 10px}
      .ve-gallery .ve-copy {color:#526a79;margin:12px 0 0;max-width:680px;line-height:1.6}
      .ve-show-all {font:inherit;font-weight:700;font-size:14px;line-height:1.4;color:#076878;background:transparent;border:0;padding:10px 0;cursor:pointer;white-space:nowrap}
      .ve-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
      .ve-card {font:inherit;display:block;width:100%;text-align:left;color:#14283d;overflow:hidden;background:#fff;padding:0;border:1px solid #d9e5eb;border-radius:10px;box-shadow:0 2px 5px #14283d0c;cursor:zoom-in}
      .ve-card[hidden] {display:none}
      .ve-card img {width:100%;aspect-ratio:1.75;display:block;object-fit:cover;object-position:55% center;background:#e8edf2}
      .ve-card span {display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px;font-weight:650;font-size:13px;line-height:1.4;min-height:54px}
      .ve-card span::after {content:"↗";color:#087f89;font-size:17px}
      .ve-card:hover {box-shadow:0 6px 18px #14283d20}
      .ve-dialog {padding:0;border:0;border-radius:12px;width:min(1100px,94vw);max-width:94vw;max-height:92vh;background:#f6fafc;color:#14283d;overflow:auto}
      .ve-dialog::backdrop {background:#081a2ade}
      .ve-dialog-bar {display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px}
      .ve-dialog-title {font-weight:700;margin:0}
      .ve-close,.ve-dialog-arrow {width:42px;height:42px;border-radius:50%;font-size:25px;flex-shrink:0}
      .ve-dialog img {display:block;width:100%;height:auto;max-height:72vh;object-fit:contain;background:#e7edf1}
      .ve-dialog-footer {display:flex;justify-content:center;align-items:center;gap:20px;padding:12px}
      .ve-carousel button:focus-visible,.ve-gallery button:focus-visible,.ve-dialog button:focus-visible {outline:3px solid #007c89;outline-offset:3px}
      @media(min-width:901px) {header .nav:has(.ve-project-link){gap:clamp(10px,1.6vw,24px)}header nav:has(.ve-project-link){gap:clamp(12px,1.7vw,23px)}}
      @media(max-width:1020px) {.ve-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:900px) {.hero-grid.ve-hero{grid-template-columns:1fr!important;gap:24px}.ve-carousel{max-width:720px;margin:auto}.ve-hero h1{font-size:clamp(36px,6vw,57px)}}
      @media(max-width:650px) {.ve-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ve-gallery .ve-heading{align-items:flex-start;flex-direction:column;gap:8px}.ve-card span{font-size:12px;padding:10px;min-height:58px}.ve-arrow{width:36px;height:36px}}
      @media(max-width:350px) {.ve-grid{grid-template-columns:1fr}.ve-dot{width:16px}}
    `;
    document.head.append(style);

    // Portada: cuatro imágenes representativas, con rotación cada 6 segundos.
    const featured = [0, 1, 3, 4];
    const carousel = document.createElement("div");
    carousel.className = "ve-carousel";
    carousel.setAttribute("role", "region");
    carousel.setAttribute("aria-label", t("Proyectos destacados", "Featured projects"));
    carousel.innerHTML = `
      <div class="ve-stage">
        <img alt="" fetchpriority="high" decoding="async">
        <button type="button" class="ve-arrow ve-prev" aria-label="${t("Imagen anterior","Previous image")}">‹</button>
        <button type="button" class="ve-arrow ve-next" aria-label="${t("Imagen siguiente","Next image")}">›</button>
      </div>
      <div class="ve-controls"></div>
      <p class="ve-carousel-caption" aria-live="off"></p>
    `;
    hero.classList.add("ve-hero");
    hero.append(carousel);

    const stage = carousel.querySelector("img");
    const controls = carousel.querySelector(".ve-controls");
    const carouselCaption = carousel.querySelector(".ve-carousel-caption");
    let active = 0;
    let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    let hovering = false;

    const dots = featured.map((i, n) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "ve-dot";
      dot.setAttribute("aria-label", caption(i));
      dot.addEventListener("click", () => { pause(); show(n); });
      controls.append(dot);
      return dot;
    });

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "ve-pause";
    controls.append(toggle);

    function show(n) {
      active = (n + featured.length) % featured.length;
      const i = featured[active];
      stage.src = url(i);
      stage.alt = caption(i);
      carouselCaption.textContent = caption(i);
      dots.forEach((dot, k) => dot.setAttribute("aria-current", String(k === active)));
    }

    function restart() {
      clearInterval(timer);
      if (!paused && !hovering && !document.hidden && !carousel.contains(document.activeElement)) {
        timer = setInterval(() => show(active + 1), 6000);
      }
    }

    function syncPause() {
      const label = paused ? t("Reanudar carrusel", "Resume carousel") : t("Pausar carrusel", "Pause carousel");
      toggle.textContent = paused ? "▶" : "Ⅱ";
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
      carouselCaption.setAttribute("aria-live", paused ? "polite" : "off");
      restart();
    }

    function pause() { paused = true; syncPause(); }

    toggle.addEventListener("click", () => { paused = !paused; syncPause(); });
    carousel.querySelector(".ve-prev").addEventListener("click", () => { pause(); show(active - 1); });
    carousel.querySelector(".ve-next").addEventListener("click", () => { pause(); show(active + 1); });
    carousel.addEventListener("mouseenter", () => { hovering = true; restart(); });
    carousel.addEventListener("mouseleave", () => { hovering = false; restart(); });
    carousel.addEventListener("focusin", restart);
    carousel.addEventListener("focusout", () => setTimeout(restart, 0));
    document.addEventListener("visibilitychange", restart);
    show(0);
    syncPause();

    // Botón secundario al portfolio, manteniendo el enlace de contacto del menú.
    const actions = hero.querySelector(".actions");
    if (actions && !actions.querySelector('a[href="#' + id + '"]')) {
      const projectButton = actions.querySelector(".secondary") || document.createElement("a");
      projectButton.className = "btn secondary";
      projectButton.href = "#" + id;
      projectButton.textContent = t("Ver proyectos", "View projects");
      actions.append(projectButton);
    }

    // Galería con las doce imágenes, insertada después de los servicios.
    const section = document.createElement("section");
    section.id = id;
    section.className = "ve-gallery";
    section.innerHTML = `
      <div class="wrap">
        <div class="ve-heading">
          <div>
            <p class="section-label">${t("PROYECTOS", "PROJECTS")}</p>
            <h2>${t("Del concepto a la solución", "From concept to solution")}</h2>
            <p class="ve-copy">${t("Diseño mecánico, modelado CAD y desarrollo de soluciones técnicas.", "Mechanical design, CAD modelling and technical solution development.")}</p>
          </div>
          <button type="button" class="ve-show-all" aria-expanded="false" aria-controls="ve-project-grid">${t("Ver todos los proyectos", "View all projects")} →</button>
        </div>
        <div class="ve-grid" id="ve-project-grid"></div>
      </div>
    `;
    services.after(section);

    const dialog = document.createElement("dialog");
    dialog.className = "ve-dialog";
    dialog.setAttribute("aria-labelledby", "ve-dialog-title");
    dialog.innerHTML = `
      <div class="ve-dialog-bar">
        <p class="ve-dialog-title" id="ve-dialog-title"></p>
        <button type="button" class="ve-close" aria-label="${t("Cerrar", "Close")}">×</button>
      </div>
      <img alt="">
      <div class="ve-dialog-footer">
        <button type="button" class="ve-dialog-arrow ve-dialog-prev" aria-label="${t("Imagen anterior", "Previous image")}">‹</button>
        <span class="ve-count" aria-live="polite"></span>
        <button type="button" class="ve-dialog-arrow ve-dialog-next" aria-label="${t("Imagen siguiente", "Next image")}">›</button>
      </div>
    `;
    document.body.append(dialog);

    const full = dialog.querySelector("img");
    let current = 0;
    let trigger = null;
    function enlarge(i) {
      current = (i + images.length) % images.length;
      full.src = url(current);
      full.alt = caption(current);
      dialog.querySelector(".ve-dialog-title").textContent = caption(current);
      dialog.querySelector(".ve-count").textContent = (current + 1) + " / " + images.length;
    }

    function openImage(i, button) {
      pause();
      trigger = button;
      enlarge(i);
      dialog.showModal();
      dialog.querySelector(".ve-close").focus();
    }

    dialog.querySelector(".ve-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".ve-dialog-prev").addEventListener("click", () => enlarge(current - 1));
    dialog.querySelector(".ve-dialog-next").addEventListener("click", () => enlarge(current + 1));
    dialog.addEventListener("click", e => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      }
    });
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); enlarge(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); enlarge(current + 1); }
    });
    dialog.addEventListener("close", () => { if (trigger) trigger.focus(); });

    const order = [1, 2, 3, 4, 0, 5, 6, 7, 8, 9, 10, 11];
    const grid = section.querySelector(".ve-grid");
    const cards = order.map((i, n) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ve-card";
      button.hidden = n >= 4;
      button.setAttribute("aria-label", t("Ampliar: ", "Enlarge: ") + caption(i));
      const img = document.createElement("img");
      img.src = url(i);
      img.alt = caption(i);
      img.loading = "lazy";
      img.decoding = "async";
      const label = document.createElement("span");
      label.textContent = caption(i);
      button.append(img, label);
      button.addEventListener("click", () => openImage(i, button));
      grid.append(button);
      return button;
    });

    const all = section.querySelector(".ve-show-all");
    all.addEventListener("click", () => {
      const expanded = all.getAttribute("aria-expanded") !== "true";
      all.setAttribute("aria-expanded", String(expanded));
      cards.forEach((card, i) => { card.hidden = !expanded && i >= 4; });
      all.textContent = expanded ? t("Ver menos ↑", "Show fewer ↑") : t("Ver todos los proyectos →", "View all projects →");
    });

    if (location.hash === "#" + id) {
      requestAnimationFrame(() => section.scrollIntoView());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
