/* cards.js — expandable product cards (click the title to show / hide the details). */
(function () {
    "use strict";

    var cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        var toggle = card.querySelector(".card-toggle");
        if (!toggle) return;

        toggle.addEventListener("click", function () {
            var open = !card.classList.contains("is-open");
            card.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
        });
    });
})();
