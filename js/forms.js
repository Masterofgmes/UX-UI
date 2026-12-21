/* forms.js — quote form + live survey statistics. */
(function () {
    "use strict";

    /* Translated string for the current language (provided by i18n.js). */
    function t(key) {
        return window.siteText ? window.siteText(key) : key;
    }

    /* Builds the success message with textContent so user input can never inject HTML. */
    function showAlert(box, title, lines) {
        box.textContent = "";
        var strong = document.createElement("strong");
        strong.textContent = title;
        box.appendChild(strong);
        lines.forEach(function (line) {
            box.appendChild(document.createElement("br"));
            box.appendChild(document.createTextNode(line));
        });
        box.classList.remove("hidden");
    }

    /* ---------- Quote form ---------- */
    var quoteForm = document.getElementById("quoteForm");
    var quoteResult = document.getElementById("quoteResult");

    if (quoteForm && quoteResult) {
        quoteForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var select = document.getElementById("productType");
            showAlert(quoteResult, t("m.quoteOk"), [
                t("m.company") + ": " + document.getElementById("companyName").value.trim(),
                t("m.sector") + ": " + select.options[select.selectedIndex].text,
                t("m.dest") + ": " + document.getElementById("destination").value.trim(),
                t("m.qty") + ": " + document.getElementById("quantity").value.trim(),
                t("m.reply")
            ]);
            quoteForm.reset();
            quoteResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    }

    /* ---------- Survey ---------- */
    var surveyForm = document.getElementById("surveyForm");
    var surveyResult = document.getElementById("surveyResult");
    var totalVotesEl = document.getElementById("totalVotes");
    var avgScoreEl = document.getElementById("avgScore");

    var totalVotes = 0;
    var sumScores = 0;

    if (surveyForm && surveyResult && totalVotesEl && avgScoreEl) {
        surveyForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var score = Number(document.getElementById("easeRating").value);
            var uiSelect = document.getElementById("uiRating");
            var uiRating = uiSelect.options[uiSelect.selectedIndex].text;
            var suggestion = document.getElementById("suggestion").value.trim() || t("m.none");

            totalVotes += 1;
            sumScores += score;
            totalVotesEl.textContent = totalVotes;
            avgScoreEl.textContent = (sumScores / totalVotes).toFixed(1);

            showAlert(surveyResult, t("m.surveyOk"), [
                t("m.ease") + ": " + score + "/5 | " + t("m.clarity") + ": " + uiRating,
                t("m.note") + ": " + suggestion
            ]);
            surveyForm.reset();
            surveyResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    }
})();
