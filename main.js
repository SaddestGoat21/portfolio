/* =========================================
   SADDESTGOOAT21 — NAVIGATION & TRANSITIONS
========================================= */

(function () {
    "use strict";

    const MOBILE_QUERY = window.matchMedia("(max-width: 649px)");
    const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

    const entranceLink = document.getElementById("entrance-link");
    const desktopIntro = document.getElementById("home");
    const mobileIntro = document.getElementById("home-mobile");

    function getActiveIntro() {
        return MOBILE_QUERY.matches ? mobileIntro : desktopIntro;
    }

    function syncEntranceTarget() {
        if (!entranceLink) return;
        const target = getActiveIntro();
        if (!target) return;
        entranceLink.setAttribute("href", "#" + target.id);
    }

    function scrollToSection(section, animateEntry) {
        if (!section) return;

        const behavior = REDUCED_MOTION.matches ? "auto" : "smooth";

        if (animateEntry && !REDUCED_MOTION.matches) {
            section.classList.remove("intro-entering");
            // Force reflow so the subtle arrival transition can replay cleanly
            void section.offsetWidth;
            section.classList.add("intro-entering");
        }

        section.scrollIntoView({ behavior: behavior, block: "start" });

        if (typeof history.replaceState === "function") {
            history.replaceState(null, "", "#" + section.id);
        }

        section.focus({ preventScroll: true });
    }

    if (entranceLink) {
        syncEntranceTarget();

        entranceLink.addEventListener("click", function (event) {
            const target = getActiveIntro();
            if (!target) return;

            event.preventDefault();

            if (REDUCED_MOTION.matches) {
                scrollToSection(target, false);
                return;
            }

            entranceLink.classList.add("is-entering");
            window.setTimeout(function () {
                entranceLink.classList.remove("is-entering");
                scrollToSection(target, true);
            }, 140);
        });
    }

    function handleBrandHomeLinks() {
        const links = document.querySelectorAll(".brand-home-link");
        const entrance = document.getElementById("entrance");
        if (!entrance) return;

        links.forEach(function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
                const behavior = REDUCED_MOTION.matches ? "auto" : "smooth";
                entrance.scrollIntoView({ behavior: behavior, block: "start" });
                if (typeof history.replaceState === "function") {
                    history.replaceState(null, "", "#entrance");
                }
            });
        });
    }

    function normalizeInitialHash() {
        const hash = window.location.hash;
        if (hash === "#home" || hash === "#home-mobile") {
            const target = getActiveIntro();
            if (target && "#" + target.id !== hash) {
                target.scrollIntoView({ behavior: "auto", block: "start" });
                if (typeof history.replaceState === "function") {
                    history.replaceState(null, "", "#" + target.id);
                }
            }
        }
    }

    if (typeof MOBILE_QUERY.addEventListener === "function") {
        MOBILE_QUERY.addEventListener("change", function () {
            syncEntranceTarget();
            normalizeInitialHash();
        });
    } else if (typeof MOBILE_QUERY.addListener === "function") {
        MOBILE_QUERY.addListener(function () {
            syncEntranceTarget();
            normalizeInitialHash();
        });
    }

    function initProjectFilters() {
        const buttons = document.querySelectorAll(".filter-btn");
        const cards = document.querySelectorAll(".project-card");
        if (!buttons.length || !cards.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const filter = btn.getAttribute("data-filter") || "all";

                buttons.forEach(function (other) {
                    const active = other === btn;
                    other.classList.toggle("is-active", active);
                    other.setAttribute("aria-pressed", active ? "true" : "false");
                });

                cards.forEach(function (card) {
                    const cats = (card.getAttribute("data-category") || "").split(/\s+/);
                    const show = filter === "all" || cats.indexOf(filter) !== -1;
                    card.hidden = !show;
                });
            });
        });
    }

    handleBrandHomeLinks();
    initProjectFilters();
    normalizeInitialHash();
})();
