/**
 * RFI — Rehabilitación Física Integral (Demo v2 Editorial)
 * Motor 60fps Ultra Fluido:
 *   - Lenis ágil y ligero (cero sensación pesada/trabada)
 *   - Hero Sticky que se oculta en profundidad bajo la hoja editorial (.page-sheet)
 *   - Animaciones GPU puras (solo transform + opacity, sin clip-path pesados en scroll)
 */

document.addEventListener("DOMContentLoaded", () => {
  const content = window.RFI_CONTENT;
  if (!content) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ force3D: true   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
  }

  // =========================================================================
  // 1. LENIS ÁGIL Y LIGERO (60fps reales, sin arrastre pesado)
  // =========================================================================
  let lenis = null;
  if (!prefersReduced && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.2,
      smoothWheel: true
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -16, duration: 0.95   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      } else {
        target.scrollIntoView({ behavior: "smooth"   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      }
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

  // =========================================================================
  // 2. POBLAR DATOS REALES DESDE content.js
  // =========================================================================
  const yearEl = document.getElementById("year-now");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const waBase = `https://wa.me/${content.brand.whatsappNumber}`;
  const b2bWa = document.getElementById("b2b-wa-link");
  if (b2bWa) {
    b2bWa.href = `${waBase}?text=${encodeURIComponent(content.b2b.whatsappMessage)}`;
  }

  const googleReviewsLink = document.getElementById("google-reviews-link");
  if (googleReviewsLink) {
    googleReviewsLink.href = content.brand.googleReviewsUrl;
  }

  const ftIg = document.getElementById("ft-ig");
  const ftFb = document.getElementById("ft-fb");
  const ftTt = document.getElementById("ft-tt");
  if (ftIg) ftIg.href = content.brand.socials.instagram;
  if (ftFb) ftFb.href = content.brand.socials.facebook;
  if (ftTt) ftTt.href = content.brand.socials.tiktok;

  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid && Array.isArray(content.reviews)) {
    reviewsGrid.innerHTML = content.reviews
      .map(
        (r) => `
          <article class="review-col" data-stagger>
            <div>
              <div class="review-col__metric">${r.metric}</div>
              <div class="review-col__sub">${r.metricSub}</div>
            </div>
            <p class="review-col__quote">“${r.quote}”</p>
            <div class="review-col__author">
              ${r.author}
              <span>${r.city}</span>
            </div>
          </article>
        `
      )
      .join("");
  }

  const branchesContainer = document.getElementById("branches-container");
  if (branchesContainer) {
    branchesContainer.innerHTML = Object.values(content.branches)
      .map((b) => {
        const servicesHtml = b.services
          .map(
            (s) => `
              <div class="branch-ed__service-row">
                <strong>${s.name}</strong>
                <span>${s.duration}</span>
              </div>
            `
          )
          .join("");

        const waMsg = `Hola RFI, quiero agendar mi valoración biomecánica en la sucursal ${b.city} (${b.address}).`;
        const waUrl = `${waBase}?text=${encodeURIComponent(waMsg)}`;

        return `
          <article class="branch-ed-card" data-stagger>
            <div>
              <span class="ed-kicker" style="margin-bottom: 4px;">Sede ${b.state}</span>
              <h3 class="branch-ed__city">${b.city}</h3>
              <p class="branch-ed__address">${b.address}</p>

              <div class="branch-ed__services">${servicesHtml}</div>
              <div class="branch-ed__hours">${b.hoursWeekday} · ${b.hoursSaturday}</div>
            </div>

            <div class="branch-ed__actions">
              <a href="${b.bookingUrl}" target="_blank" rel="noopener noreferrer" class="btn-ed btn-ed--petrol">
                Agendar en línea · ${b.city}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-ed btn-ed--outline-dark">
                Agendar por WhatsApp (${b.city})
              </a>
              <div class="branch-ed__links">
                <a href="${b.mapsUrl}" target="_blank" rel="noopener noreferrer">Ver en Google Maps ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // =========================================================================
  // 3. INTRO PANTALLA COMPLETA + SPLIT CURTAIN ÁGIL
  // =========================================================================
  const preloader = document.getElementById("preloader");

  const unlockPage = () => {
    document.body.classList.remove("is-preloading");
    if (preloader) preloader.style.display = "none";
    if (lenis) lenis.start();
    if (hasGSAP) ScrollTrigger.refresh();
  };

  if (prefersReduced || !hasGSAP || !preloader) {
    unlockPage();
  } else {
    if (lenis) lenis.stop();

    gsap.set(".hero-ed__title .line-inner", { yPercent: 112   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
    gsap.set("[data-hero-anim]", { opacity: 0, y: 18   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

    const intro = gsap.timeline({ onComplete: unlockPage   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

    intro
      .to(".preloader__kicker", { opacity: 1, duration: 0.28, ease: "power2.out" })
      .to(".preloader__logo", { opacity: 1, scale: 1, duration: 0.55, ease: "expo.out" }, "-=0.12")
      .to(".preloader__line-fill", { scaleX: 1, duration: 0.48, ease: "power2.inOut" }, "-=0.28")
      .to(".preloader__stage", { opacity: 0, y: -18, duration: 0.25, ease: "power2.in" })
      .to(".preloader__curtain--left", { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "-=0.05")
      .to(".preloader__curtain--right", { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "-=0.6")
      .to(
        ".hero-ed__title .line-inner",
        { yPercent: 0, duration: 0.85, stagger: 0.08, ease: "expo.out" },
        "-=0.45"
      )
      .to(
        "[data-hero-anim]",
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.06, ease: "power3.out" },
        "-=0.55"
      );
  }

  // =========================================================================
  // 4. COREOGRAFÍA 60FPS: SCROLL NORMAL EN HERO + TRANSICIONES LIMPIAS
  // =========================================================================
  if (hasGSAP && !prefersReduced) {
    // 4a. Manifiesto palabra por palabra (ligero, solo opacity)
    const manifestoEl = document.getElementById("manifesto-text");
    if (manifestoEl) {
      const wrapWords = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent || "";
          const frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement("span");
              span.className = "word";
              span.textContent = part;
              frag.appendChild(span);
            }
            // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(wrapWords);
        }
      };
      wrapWords(manifestoEl);

      gsap.fromTo(
        manifestoEl.querySelectorAll(".word"),
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: "#manifiesto",
            start: "top 82%",
            end: "bottom 55%",
            scrub: true
          }
        }
      );
    }

    // 4c. Marcos 9:16: Cortina Wipe limpia (una sola vez al entrar, 0 lag continuo)
    gsap.utils.toArray(".reel-frame").forEach((frame) => {
      const wipe = document.createElement("div");
      wipe.className = "reel-frame__wipe";
      frame.appendChild(wipe);

      gsap.to(wipe, {
        scaleY: 0,
        duration: 0.85,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: frame,
          start: "top 84%",
          once: true
        }
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

    // 4d. Bloques fade-up rápidos y fluidos (solo transform + opacity)
    gsap.utils.toArray("[data-fade]").forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 26,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

    // 4e. Filas y grids escalonados
    document.querySelectorAll(".cases-index, .spec-table, .reviews-grid, .branches-ed").forEach((group) => {
      const items = group.querySelectorAll("[data-stagger]");
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group,
          start: "top 86%",
          once: true
        }
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
  }

  // =========================================================================
  // 5. NAVBAR FLOTANTE + DROPDOWN
  // =========================================================================
  const pillNav = document.getElementById("pill-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const navDropdown = document.getElementById("nav-dropdown");

  const setDropdown = (open) => {
    if (!menuToggle || !navDropdown) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    navDropdown.classList.toggle("is-open", open);
    navDropdown.setAttribute("aria-hidden", String(!open));
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDropdown(!isOpen);
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
  }

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", () => setDropdown(false));
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

  document.addEventListener("click", (e) => {
    if (
      navDropdown &&
      navDropdown.classList.contains("is-open") &&
      !navDropdown.contains(e.target) &&
      !pillNav.contains(e.target)
    ) {
      setDropdown(false);
    }
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

  window.addEventListener(
    "scroll",
    () => {
      if (pillNav) pillNav.classList.toggle("is-scrolled", window.scrollY > 40);
    },
    { passive: true }
  );

  // =========================================================================
  // 6. TABS ANÁLISIS ESTÁTICO / DINÁMICO
  // =========================================================================
  const tabs = document.querySelectorAll(".ed-tab");
  const panels = document.querySelectorAll(".ed-tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-tab");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      panels.forEach((p) => {
        const isMatch = p.id === `panel-${id}`;
        p.classList.toggle("is-active", isMatch);
        if (isMatch && hasGSAP && !prefersReduced) {
          gsap.fromTo(p, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out"   // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
        }
        // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

  // =========================================================================
  // 7. MODAL GUION DE VIDEO 9:16
  // =========================================================================
  const videoModal = document.getElementById("video-modal");

  const closeModal = () => {
    if (!videoModal) return;
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
  };

  document.addEventListener("click", (e) => {
    const videoTrigger = e.target.closest("[data-video-id]");
    if (videoTrigger) {
      const id = videoTrigger.getAttribute("data-video-id");
      const meta = content.videos[id];
      if (!meta || !videoModal) return;
      document.getElementById("vm-code").textContent = meta.code;
      document.getElementById("vm-title").textContent = meta.title;
      document.getElementById("vm-meta").textContent = `${meta.location} · Duración sugerida: ${meta.duration}`;
      document.getElementById("vm-brief").textContent = meta.brief;
      setDropdown(false);
      videoModal.classList.add("is-open");
      videoModal.setAttribute("aria-hidden", "false");
      if (lenis) lenis.stop();
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeModal();
    }
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});

  if (videoModal) {
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeModal();
      // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setDropdown(false);
    }
    // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
  // =========================================================================
  // 8. VENTANA FLOTANTE CENTRADA PARA AGENDAR EN INNEXA (Con fallback seguro)
  // =========================================================================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="https://rfi.reserve.innexa.com.mx"]');
    if (!link) return;
    // En escritorio abrimos ventana emergente centrada para no perder de vista la web RFI
    if (window.innerWidth >= 768) {
      const w = 540;
      const h = 760;
      const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
      const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
      const features = `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener=yes,noreferrer=yes`;
      const popup = window.open(link.href, "innexaRfiBooking", features);
      if (popup) {
        e.preventDefault();
        popup.focus();
      }
    }
  });
});
