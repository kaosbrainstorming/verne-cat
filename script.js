/* Verne Engineering — Carrusel y proyectos ES / CA / EN — revisión JPG · galería sin textos · banner y galería deslizantes automáticos R06 */
(() => {
  "use strict";

  const root = new URL("./", document.currentScript.src);
  const en = document.documentElement.lang.toLowerCase().startsWith("en");
  const ca = document.documentElement.lang.toLowerCase().startsWith("ca");
  const t = (es, english, catalan) => ca ? catalan : en ? english : es;
  const id = t("proyectos", "projects", "projectes");
  const home = new URL(ca ? "ca/" : en ? "en/" : "./", root);
  const images = [
    ["preview.JPG", "Modelo CAD — vista de conjunto", "CAD model — assembly view", "Model CAD — vista de conjunt"],
    ["7.JPG", "Diseño mecánico — vista 7", "Mechanical design — view 7", "Disseny mecànic — vista 7"],
    ["preview4.JPG", "Modelo CAD — detalle 4", "CAD model — detail 4", "Model CAD — detall 4"],
    ["10.JPG", "Diseño mecánico — vista 10", "Mechanical design — view 10", "Disseny mecànic — vista 10"],
    ["Vista_2.JPG", "Modelo CAD — vista 2", "CAD model — view 2", "Model CAD — vista 2"],
    ["Vista_3.JPG", "Modelo CAD — vista 3", "CAD model — view 3", "Model CAD — vista 3"],
    ["11.JPG", "Diseño mecánico — vista 11", "Mechanical design — view 11", "Disseny mecànic — vista 11"],
    ["Vista_10.JPG", "Modelo CAD — vista de detalle", "CAD model — detail view", "Model CAD — vista de detall"],
    ["preview5.JPG", "Modelo CAD — detalle 5", "CAD model — detail 5", "Model CAD — detall 5"],
    ["Vista_8.JPG", "Modelo CAD — vista 8", "CAD model — view 8", "Model CAD — vista 8"],
    ["Vista_6.JPG", "Modelo CAD — vista 6", "CAD model — view 6", "Model CAD — vista 6"],
    ["preview6.JPG", "Modelo CAD — detalle 6", "CAD model — detail 6", "Model CAD — detall 6"],
    ["mecanismo-cad-1.jpg", "Conjunto mecánico — vista general", "Mechanical assembly — overview", "Conjunt mecànic — vista general"],
    ["mecanismo-cad-2.jpg", "Conjunto mecánico — vista de detalle", "Mechanical assembly — detail view", "Conjunt mecànic — vista de detall"],
    ["mecanismo-fabricado.jpg", "Conjunto mecánico fabricado", "Manufactured mechanical assembly", "Conjunt mecànic fabricat"],
    ["inspeccion-superficial.mp4", "Vídeo de inspección superficial automatizada", "Automated surface inspection video", "Vídeo d'inspecció superficial automatitzada"]
  ];
  const url = i => new URL("images/" + images[i][0], root).href;
  const caption = i => images[i][ca ? 3 : en ? 2 : 1];
  // Selección independiente de la portada, en el orden de las fotos originales.
  const processImages = [
    ["comprobacion-polea-prototipo.webp", "Comprobación de polea en prototipo", "Pulley inspection on prototype", "Comprovació de politja en prototip"],
    ["comprobacion-polea-metalica.webp", "Comprobación de polea metálica", "Metal pulley inspection", "Comprovació de politja metàl·lica"],
    ["mecanismo-transmision.webp", "Detalle de mecanismo de transmisión", "Transmission mechanism detail", "Detall del mecanisme de transmissió"],
    ["conjunto-cad.webp", "Modelo CAD de conjunto", "CAD assembly model", "Model CAD de conjunt"],
    ["estructura-fabricada.webp", "Estructura mecánica fabricada", "Fabricated mechanical structure", "Estructura mecànica fabricada"],
    ["detalle-cad.webp", "Detalle del modelo CAD", "CAD model detail", "Detall del model CAD"],
    ["conjunto-montado.webp", "Conjunto mecánico montado", "Assembled mechanical system", "Conjunt mecànic muntat"],
    ["plataforma-mecanica.webp", "Detalle de plataforma mecánica", "Mechanical platform detail", "Detall de la plataforma mecànica"]
  ];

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
      link.textContent = t("Proyectos", "Projects", "Projectes");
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
      .ve-track {position:absolute;inset:0;display:flex;width:100%;height:100%;transform:translateX(-100%);will-change:transform}
      .ve-track .ve-slide {flex:0 0 100%;min-width:0;display:block;width:100%;height:100%;object-fit:cover;object-position:55% center}
      .ve-arrow {font:inherit;cursor:pointer;border:0;background:#fff;color:#123248;display:grid;place-items:center;box-shadow:0 2px 14px #132c4520}
      .ve-arrow {position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;font-size:30px;line-height:1;z-index:2}
      .ve-prev {left:12px}.ve-next {right:12px}
      .ve-controls {display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 0 0}
      .ve-dot {border:0;background:transparent;cursor:pointer;width:22px;height:28px;display:grid;place-items:center;padding:0}
      .ve-dot::after {content:"";width:9px;height:9px;border-radius:50%;background:#aabdc8}
      .ve-dot[aria-current="true"]::after {background:#007c89;outline:2px solid #fff;box-shadow:0 0 0 3px #007c89}
      .ve-gallery {background:#eaf4f8;color:#14283d;padding:clamp(42px,6vw,82px) 0;scroll-margin-top:100px;position:relative;isolation:isolate}
      .ve-gallery .ve-heading {display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:24px}
      .ve-gallery h2 {font-size:clamp(30px,3vw,44px);line-height:1.15;letter-spacing:-.045em;margin:0;color:#14283d}
      .ve-gallery .section-label {color:#087f89;margin:0 0 10px}
      .ve-gallery .ve-copy {color:#526a79;margin:12px 0 0;max-width:680px;line-height:1.6}
      .ve-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
      .ve-card {font:inherit;display:block;width:100%;text-align:left;color:#14283d;overflow:hidden;background:#fff;padding:0;border:1px solid #d9e5eb;border-radius:10px;box-shadow:0 2px 5px #14283d0c}
      .ve-card img {width:100%;aspect-ratio:1.75;display:block;object-fit:cover;object-position:55% center;background:#e8edf2}
      .ve-carousel button:focus-visible,.ve-gallery button:focus-visible {outline:3px solid #007c89;outline-offset:3px}
      @media(min-width:901px) {header .nav:has(.ve-project-link){gap:clamp(10px,1.6vw,24px)}header nav:has(.ve-project-link){gap:clamp(12px,1.7vw,23px)}}
      @media(max-width:1020px) {.ve-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:900px) {.hero-grid.ve-hero{grid-template-columns:1fr!important;gap:24px}.ve-carousel{max-width:720px;margin:auto}.ve-hero h1{font-size:clamp(36px,6vw,57px)}}
      @media(max-width:650px) {.ve-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ve-gallery .ve-heading{align-items:flex-start;flex-direction:column;gap:8px}.ve-arrow{width:36px;height:36px}}
      @media(max-width:350px) {.ve-grid{grid-template-columns:1fr}.ve-dot{width:16px}}
    `;
    document.head.append(style);

    // Portada: vídeo inicial completo seguido por siete imágenes a 6 s.
    const featured = [15, 0, 4, 1, 3, 12, 13, 14];
    const carousel = document.createElement("div");
    carousel.className = "ve-carousel";
    carousel.setAttribute("role", "region");
    carousel.setAttribute("aria-label", t("Proyectos destacados", "Featured projects", "Projectes destacats"));
    carousel.innerHTML = `
      <div class="ve-stage">
        <div class="ve-track"></div>
        <button type="button" class="ve-arrow ve-prev" aria-label="${t("Imagen anterior", "Previous image", "Imatge anterior")}">‹</button>
        <button type="button" class="ve-arrow ve-next" aria-label="${t("Imagen siguiente", "Next image", "Imatge següent")}">›</button>
      </div>
      <div class="ve-controls"></div>
    `;
    hero.classList.add("ve-hero");
    carousel.classList.add("ve-banner");
    hero.closest(".hero").before(carousel);

    const track = carousel.querySelector(".ve-track");
    const controls = carousel.querySelector(".ve-controls");
    const count = featured.length;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const delay = 6000;
    const duration = 650;
    let active = 0;
    let position = 1;
    let moving = false;
    let timer;
    let finishTimer;

    // Copias de los extremos para un bucle continuo en ambas direcciones.
    const slideIndices = [featured[count - 1], ...featured, featured[0]];
    const poster = new URL("images/inspeccion-superficial.jpg", root).href;
    const mobileMotionURL = new URL("images/inspeccion-movil-r33.webp", root).href;
    // En móvil, la misma secuencia se anima como imagen sin restricciones de autoplay.
    const useMobileMotion = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const slides = slideIndices.map((i, n) => {
      const isVideo = images[i][0].endsWith(".mp4");
      const isClone = n === 0 || n === count + 1;
      const isMotionImage = isVideo && !isClone && useMobileMotion;
      const slide = document.createElement(isVideo && !isClone && !isMotionImage ? "video" : "img");
      slide.className = "ve-slide" + (isVideo ? " ve-video" : "") + (isMotionImage ? " ve-mobile-motion" : "");
      if (isVideo && !isClone && !isMotionImage) {
        slide.muted = true;
        slide.defaultMuted = true;
        slide.playsInline = true;
        slide.setAttribute("muted", "");
        slide.setAttribute("playsinline", "");
        slide.setAttribute("webkit-playsinline", "");
        if (n === 1) slide.autoplay = true;
        slide.preload = "auto";
        slide.poster = poster;
        slide.src = url(i);
      } else {
        if (isVideo) slide.src = poster;
        else slide.dataset.deferredSrc = url(i);
        slide.alt = "";
        slide.decoding = "async";
        slide.loading = "eager";
        slide.fetchPriority = n === 1 ? "high" : "low";
      }
      slide.setAttribute("role", "img");
      slide.setAttribute("aria-label", caption(i));
      slide.setAttribute("aria-hidden", n === 1 ? "false" : "true");
      track.append(slide);
      return slide;
    });
    const video = slides.find(slide => slide.tagName === "VIDEO");
    const mobileMotion = slides.find(slide => slide.classList.contains("ve-mobile-motion"));
    let motionStartedAt = 0;
    let waitingForSlide = false;

    // Prioriza la portada; el resto se solicita antes de necesitarlo.
    function prepareFeatured(index, priority = "low") {
      const imageIndex = featured[((index % count) + count) % count];
      const elements = slides.filter((slide, n) => slideIndices[n] === imageIndex && slide.dataset.deferredSrc);
      return Promise.all(elements.map(slide => {
        if (!slide.src) {
          slide.fetchPriority = priority;
          slide.src = slide.dataset.deferredSrc;
        }
        if (slide.complete) return Promise.resolve();
        return new Promise(resolve => {
          let fallback;
          const done = () => {
            clearTimeout(fallback);
            slide.removeEventListener("load", done);
            slide.removeEventListener("error", done);
            resolve();
          };
          slide.addEventListener("load", done, {once:true});
          slide.addEventListener("error", done, {once:true});
          fallback = setTimeout(done, 8000);
        });
      }));
    }

    const dots = featured.map((i, n) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "ve-dot";
      dot.setAttribute("aria-label", caption(i));
      dot.addEventListener("click", () => { show(n); restart(); });
      controls.append(dot);
      return dot;
    });

    function syncIndicators() {
      slides.forEach((img, n) => img.setAttribute("aria-hidden", String(n !== active + 1)));
      dots.forEach((dot, n) => dot.setAttribute("aria-current", String(n === active)));
    }

    function snap(index) {
      track.style.transition = "none";
      track.style.transform = "translateX(" + (-100 * index) + "%)";
      position = index;
    }

    function finish() {
      if (!moving) return;
      clearTimeout(finishTimer);
      if (position === 0 || position === count + 1) snap(active + 1);
      moving = false;
      restart();
    }

    async function show(n, direction = 0) {
      if (moving || waitingForSlide) return;
      const next = ((n % count) + count) % count;
      if (next === active) return;
      waitingForSlide = true;
      await prepareFeatured(next, "high");
      waitingForSlide = false;
      let target = next + 1;
      if (direction > 0 && active === count - 1 && next === 0) target = count + 1;
      if (direction < 0 && active === 0 && next === count - 1) target = 0;
      active = next;
      syncIndicators();

      // La preferencia de movimiento reducido elimina la animación,
      // pero no desactiva el avance automático de las imágenes.
      if (reducedMotion.matches) {
        snap(active + 1);
        restart();
        return;
      }
      moving = true;
      // Garantiza que el salto sin animación del bucle ya se ha aplicado.
      void track.offsetWidth;
      track.style.transition = "transform " + duration + "ms cubic-bezier(.22,.61,.36,1)";
      position = target;
      track.style.transform = "translateX(" + (-100 * target) + "%)";
      // Respaldo por si el navegador no emite transitionend.
      finishTimer = setTimeout(finish, duration + 120);
    }

    function canAdvance() {
      return !document.hidden && !carousel.querySelector(":focus-visible");
    }

    function restart() {
      clearTimeout(timer);
      if (moving || waitingForSlide) return;
      const activeVideo = video && slides[active + 1] === video;
      const activeMotion = mobileMotion && slides[active + 1] === mobileMotion;
      if (video && !activeVideo) {
        video.autoplay = false;
        video.pause();
        if (video.currentTime > 0) video.currentTime = 0;
      }
      if (mobileMotion && !activeMotion) {
        if (mobileMotion.src !== poster) mobileMotion.src = poster;
        motionStartedAt = 0;
      }
      if (document.hidden) {
        if (video) video.pause();
        return;
      }
      // En la diapositiva inicial, la animación se solicita primero.
      if (activeMotion) {
        if (mobileMotion.src !== mobileMotionURL) {
          motionStartedAt = 0;
          mobileMotion.src = mobileMotionURL;
        }
        if (motionStartedAt) prepareFeatured(active + 1);
        if (canAdvance()) {
          const remaining = motionStartedAt ? Math.max(100, 10000 - (Date.now() - motionStartedAt)) : 20000;
          timer = setTimeout(() => show(active + 1, 1), remaining);
        }
        return;
      }
      if (activeVideo) {
        if (video.ended) {
          if (canAdvance()) timer = setTimeout(() => show(active + 1, 1), 250);
        } else {
          video.autoplay = true;
          video.play().then(() => prepareFeatured(active + 1)).catch(() => prepareFeatured(active + 1));
          // Respaldo si el navegador no puede reproducir el archivo.
          if (canAdvance()) timer = setTimeout(() => show(active + 1, 1), 15000);
        }
      } else if (canAdvance()) {
        prepareFeatured(active + 1);
        timer = setTimeout(() => show(active + 1, 1), delay);
      }
    }

    if (mobileMotion) {
      mobileMotion.addEventListener("load", () => {
        if (!moving && slides[active + 1] === mobileMotion && mobileMotion.src === mobileMotionURL) {
          motionStartedAt = Date.now();
          restart();
        }
      });
      mobileMotion.addEventListener("error", () => {
        if (!moving && slides[active + 1] === mobileMotion && mobileMotion.src === mobileMotionURL) {
          clearTimeout(timer);
          timer = setTimeout(() => show(active + 1, 1), delay);
        }
      });
    }
    if (video) video.addEventListener("ended", () => {
      if (!moving && slides[active + 1] === video && canAdvance()) {
        clearTimeout(timer);
        show(active + 1, 1);
      }
    });

    track.addEventListener("transitionend", e => {
      if (e.target === track && e.propertyName === "transform") finish();
    });
    carousel.querySelector(".ve-prev").addEventListener("click", () => { show(active - 1, -1); restart(); });
    carousel.querySelector(".ve-next").addEventListener("click", () => { show(active + 1, 1); restart(); });
    carousel.addEventListener("focusin", restart);
    carousel.addEventListener("focusout", () => setTimeout(restart, 0));
    document.addEventListener("visibilitychange", restart);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", () => {
      finish();
      snap(active + 1);
      restart();
    });
    snap(1);
    syncIndicators();
    restart();

    // Botón secundario al portfolio, manteniendo el enlace de contacto del menú.
    const actions = hero.querySelector(".actions");
    if (actions && !actions.querySelector('a[href="#' + id + '"]')) {
      const projectButton = actions.querySelector(".secondary") || document.createElement("a");
      projectButton.className = "btn secondary";
      projectButton.href = "#" + id;
      projectButton.textContent = t("Ver proyectos", "View projects", "Veure projectes");
      actions.append(projectButton);
    }

    // Galería de proyectos: ocho originales, desplazamiento horizontal continuo.
    const section = document.createElement("section");
    section.id = id;
    section.className = "ve-gallery";
    section.innerHTML = `
      <div class="wrap">
        <div class="ve-heading">
          <div>
            <p class="section-label">${t("PROYECTOS", "PROJECTS", "PROJECTES")}</p>
            <h2>${t("Del concepto a la solución", "From concept to solution", "Del concepte a la solució")}</h2>
            <p class="ve-copy">${t("Diseño mecánico, modelado CAD y desarrollo de soluciones técnicas.", "Mechanical design, CAD modelling and technical solution development.", "Disseny mecànic, modelatge CAD i desenvolupament de solucions tècniques.")}</p>
          </div>
        </div>
        <div class="ve-project-carousel" role="region" aria-label="${t("Galería de proyectos", "Project gallery", "Galeria de projectes")}" tabindex="0">
          <div class="ve-project-viewport">
            <div class="ve-project-track" id="ve-project-grid"></div>
          </div>
          <button type="button" class="ve-project-arrow ve-project-prev" aria-label="${t("Imagen anterior", "Previous image", "Imatge anterior")}">‹</button>
          <button type="button" class="ve-project-arrow ve-project-next" aria-label="${t("Imagen siguiente", "Next image", "Imatge següent")}">›</button>
        </div>
      </div>
    `;
    services.after(section);

    const gallery = section.querySelector(".ve-project-carousel");
    const viewport = gallery.querySelector(".ve-project-viewport");
    const galleryTrack = gallery.querySelector(".ve-project-track");
    const galleryCount = processImages.length;
    const cloneCount = 4;
    const galleryDuration = 650;
    const galleryDelay = 4000;
    let galleryActive = 0;
    let galleryPosition = cloneCount;
    let galleryMoving = false;
    let galleryTimer;
    let galleryFinishTimer;
    let galleryVisible = !("IntersectionObserver" in window);
    let touchStart = null;

    // Copias a ambos lados para que el paso de 8 a 1 no deje huecos.
    const indexes = Array.from({length: galleryCount + cloneCount * 2},
      (_, n) => (n - cloneCount + galleryCount) % galleryCount);
    const galleryCards = indexes.map((i, n) => {
      const [file, es, english, catalan] = processImages[i];
      const clone = n < cloneCount || n >= galleryCount + cloneCount;
      const card = document.createElement("div");
      card.className = "ve-card";
      if (clone) card.setAttribute("aria-hidden", "true");
      const img = document.createElement("img");
      img.alt = clone ? "" : t(es, english, catalan);
      img.loading = "lazy";
      img.fetchPriority = "low";
      img.decoding = "async";
      img.src = new URL("images/process/" + file, root).href;
      card.append(img);
      galleryTrack.append(card);
      return card;
    });

    function galleryOffset(index) {
      return galleryCards[index].offsetLeft - galleryCards[0].offsetLeft;
    }
    function gallerySnap(index) {
      galleryTrack.style.transition = "none";
      galleryTrack.style.transform = "translate3d(" + (-galleryOffset(index)) + "px,0,0)";
      galleryPosition = index;
    }
    function galleryFinish() {
      if (!galleryMoving) return;
      clearTimeout(galleryFinishTimer);
      if (galleryPosition < cloneCount || galleryPosition >= cloneCount + galleryCount) {
        gallerySnap(cloneCount + galleryActive);
      }
      galleryMoving = false;
    }
    function galleryStep(direction) {
      if (galleryMoving) return;
      galleryActive = (galleryActive + direction + galleryCount) % galleryCount;
      if (direction === 1 && galleryActive === 0) {
        galleryPosition = cloneCount + galleryCount;
      } else if (direction === -1 && galleryActive === galleryCount - 1) {
        galleryPosition = cloneCount - 1;
      } else {
        galleryPosition = cloneCount + galleryActive;
      }
      if (reducedMotion.matches) {
        gallerySnap(cloneCount + galleryActive);
        return;
      }
      galleryMoving = true;
      void galleryTrack.offsetWidth;
      galleryTrack.style.transition = "transform " + galleryDuration + "ms cubic-bezier(.22,.61,.36,1)";
      galleryTrack.style.transform = "translate3d(" + (-galleryOffset(galleryPosition)) + "px,0,0)";
      galleryFinishTimer = setTimeout(galleryFinish, galleryDuration + 120);
    }
    function galleryRestart() {
      clearInterval(galleryTimer);
      if (galleryVisible && !document.hidden && !reducedMotion.matches && !gallery.matches(":focus-visible") && !gallery.querySelector(":focus-visible")) {
        galleryTimer = setInterval(() => galleryStep(1), galleryDelay);
      }
    }
    function galleryResize() {
      galleryFinish();
      gallerySnap(cloneCount + galleryActive);
    }
    galleryTrack.addEventListener("transitionend", e => {
      if (e.target === galleryTrack && e.propertyName === "transform") galleryFinish();
    });
    gallery.querySelector(".ve-project-prev").addEventListener("click", () => { galleryStep(-1); galleryRestart(); });
    gallery.querySelector(".ve-project-next").addEventListener("click", () => { galleryStep(1); galleryRestart(); });
    gallery.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        galleryStep(e.key === "ArrowLeft" ? -1 : 1);
      }
    });
    viewport.addEventListener("pointerdown", e => {
      if (e.pointerType === "touch" || e.pointerType === "pen") touchStart = {x:e.clientX, y:e.clientY};
    });
    viewport.addEventListener("pointerup", e => {
      if (!touchStart) return;
      const dx = e.clientX - touchStart.x, dy = e.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        galleryStep(dx < 0 ? 1 : -1);
        galleryRestart();
      }
    });
    viewport.addEventListener("pointercancel", () => { touchStart = null; });
    gallery.addEventListener("focusin", galleryRestart);
    gallery.addEventListener("focusout", () => setTimeout(galleryRestart, 0));
    document.addEventListener("visibilitychange", galleryRestart);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", () => {
      galleryResize();
      galleryRestart();
    });
    if ("ResizeObserver" in window) {
      new ResizeObserver(galleryResize).observe(viewport);
    } else {
      window.addEventListener("resize", galleryResize);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        galleryVisible = entries[0].isIntersecting;
        galleryRestart();
      }, {threshold:0.1}).observe(gallery);
    }
    gallerySnap(cloneCount);
    galleryRestart();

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
