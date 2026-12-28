
/* =========================================
   SADDESTGOOAT21 — COMPLETE PORTFOLIO JS
   ACT 01 — NAVIGATION & TRANSITIONS
   ACT 03 — PROJECT FILTERS
   ACT 04 — SKILL BOARD
   ACT 05 — FINALE
========================================= */

(function () {
    "use strict";

    /* =========================================
       ACT 01 — NAVIGATION & TRANSITIONS
    ========================================= */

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

            // Force reflow to replay the arrival transition
            void section.offsetWidth;

            section.classList.add("intro-entering");
        }

        section.scrollIntoView({
            behavior: behavior,
            block: "start"
        });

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


    /* =========================================
       BRAND HOME NAVIGATION
    ========================================= */

    function handleBrandHomeLinks() {
        const links = document.querySelectorAll(".brand-home-link");
        const entrance = document.getElementById("entrance");

        if (!entrance) return;

        links.forEach(function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();

                const behavior = REDUCED_MOTION.matches ? "auto" : "smooth";

                entrance.scrollIntoView({
                    behavior: behavior,
                    block: "start"
                });

                if (typeof history.replaceState === "function") {
                    history.replaceState(null, "", "#entrance");
                }
            });
        });
    }


    /* =========================================
       RESPONSIVE HASH NORMALIZATION
    ========================================= */

    function normalizeInitialHash() {
        const hash = window.location.hash;

        if (hash === "#home" || hash === "#home-mobile") {
            const target = getActiveIntro();

            if (target && "#" + target.id !== hash) {
                target.scrollIntoView({
                    behavior: "auto",
                    block: "start"
                });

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


    /* =========================================
       ACT 03 — PROJECT FILTERS
    ========================================= */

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

                    other.setAttribute(
                        "aria-pressed",
                        active ? "true" : "false"
                    );
                });

                cards.forEach(function (card) {
                    const cats = (
                        card.getAttribute("data-category") || ""
                    ).split(/\s+/);

                    const show =
                        filter === "all" ||
                        cats.indexOf(filter) !== -1;

                    card.hidden = !show;
                });
            });
        });
    }


    /* =========================================
       ACT 04 — SKILL BOARD FILTERS
    ========================================= */

    function initSkillFilters() {
        const buttons = document.querySelectorAll(".board-filter");
        const notes = document.querySelectorAll(".skill-note");

        if (!buttons.length || !notes.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                const filter = btn.getAttribute("data-filter") || "all";

                buttons.forEach(function (other) {
                    const active = other === btn;

                    other.classList.toggle("active", active);

                    other.setAttribute(
                        "aria-pressed",
                        active ? "true" : "false"
                    );
                });

                notes.forEach(function (note) {
                    const category =
                        note.getAttribute("data-category") || "";

                    const show =
                        filter === "all" ||
                        category === filter;

                    note.hidden = !show;
                });
            });
        });
    }


    /* =========================================
       ACT 04 — SKILL NOTE EXPANSION
    ========================================= */

    function initNoteExpand() {
        const toggles = document.querySelectorAll(".note-expand");

        if (!toggles.length) return;

        toggles.forEach(function (toggle) {
            toggle.addEventListener("click", function () {
                const card = toggle.closest(".skill-note");

                const details = card
                    ? card.querySelector(".note-details")
                    : null;

                if (!card || !details) return;

                const isOpen =
                    toggle.getAttribute("aria-expanded") === "true";

                toggle.setAttribute(
                    "aria-expanded",
                    isOpen ? "false" : "true"
                );

                toggle.textContent = isOpen
                    ? "EXPLORE +"
                    : "CLOSE −";

                details.hidden = isOpen;

                card.classList.toggle("is-expanded", !isOpen);
            });
        });
    }


    /* =========================================
       INITIALIZE ALL ACTS
    ========================================= */

    handleBrandHomeLinks();

    initProjectFilters();

    initSkillFilters();

    initNoteExpand();

    normalizeInitialHash();

})();
