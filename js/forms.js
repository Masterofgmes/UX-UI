/* forms.js — quote form + live survey statistics. */
(function () {
    "use strict";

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
            showAlert(quoteResult, "تم استلام طلب عرض السعر بنجاح ✅", [
                "الشركة: " + document.getElementById("companyName").value.trim(),
                "القطاع: " + select.options[select.selectedIndex].text,
                "الوجهة: " + document.getElementById("destination").value.trim(),
                "الكمية: " + document.getElementById("quantity").value.trim(),
                "سيتم التواصل معكم خلال 24 ساعة."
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
            var uiRating = document.getElementById("uiRating").value;
            var suggestion = document.getElementById("suggestion").value.trim() || "لا توجد ملاحظات إضافية";

            totalVotes += 1;
            sumScores += score;
            totalVotesEl.textContent = totalVotes;
            avgScoreEl.textContent = (sumScores / totalVotes).toFixed(1);

            showAlert(surveyResult, "شكراً لمشاركتك في تحسين تجربة المستخدم ✅", [
                "تقييم سهولة الاستخدام: " + score + "/5 | وضوح التصميم: " + uiRating,
                "ملاحظتك: " + suggestion
            ]);
            surveyForm.reset();
            surveyResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    }
})();
