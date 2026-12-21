/* tabs.js — shows one section at a time, driven by the URL hash (#products, #quote…). */
(function () {
    "use strict";

    var sections = document.querySelectorAll(".tab-section");
    var navLinks = document.querySelectorAll(".nav-links a[data-tab]");
    var DEFAULT_TAB = "home";

    function exists(id) {
        return !!id && Array.prototype.some.call(sections, function (s) { return s.id === id; });
    }

    function show(id) {
        if (!exists(id)) id = DEFAULT_TAB;

        sections.forEach(function (s) {
            s.classList.toggle("hidden", s.id !== id);
        });

        navLinks.forEach(function (link) {
            var active = link.getAttribute("data-tab") === id;
            link.classList.toggle("active", active);
            if (active) {
                link.setAttribute("aria-current", "page");
                // keep the active tab visible in the scrollable mobile menu
                if (link.scrollIntoView) link.scrollIntoView({ block: "nearest", inline: "center" });
            } else {
                link.removeAttribute("aria-current");
            }
        });

        window.scrollTo(0, 0);
    }

    function fromHash() {
        show(window.location.hash.replace("#", ""));
    }

    window.addEventListener("hashchange", fromHash);
    fromHash();
})();
