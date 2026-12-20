document.addEventListener("DOMContentLoaded", () => {
    // التنقل بين الأقسام (يعرض القسم المطلوب فقط ويخفي الباقي)
    const tabLinks = document.querySelectorAll(".tab-link");
    const tabSections = document.querySelectorAll(".tab-section");

    tabLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("data-target");

            // إخفاء كل الأقسام
            tabSections.forEach((sec) => sec.classList.add("hidden"));

            // إظهار القسم المطلوب فقط
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove("hidden");
            }
        });
    });

    // تبديل الوضع الليلي / النهاري
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
        });
    }

    // نموذج طلب عرض السعر
    const quoteForm = document.getElementById("quoteForm");
    const quoteResult = document.getElementById("quoteResult");

    if (quoteForm && quoteResult) {
        quoteForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const company = document.getElementById("companyName").value.trim();
            const product = document.getElementById("productType").value;
            const destination = document.getElementById("destination").value.trim();
            const quantity = document.getElementById("quantity").value.trim();

            quoteResult.classList.remove("hidden");
            quoteResult.innerHTML = `
                <strong>تم استلام طلب عرض السعر بنجاح ✅</strong><br>
                الشركة: ${company} | المنتج: ${product} | الدولة: ${destination} | الكمية: ${quantity}.<br>
                سيتم التواصل معكم خلال 24 ساعة.
            `;
            quoteForm.reset();
        });
    }

    // الاستبيان التفاعلي مع حساب المتوسط تلقائياً
    const surveyForm = document.getElementById("surveyForm");
    const surveyResult = document.getElementById("surveyResult");
    const totalVotesEl = document.getElementById("totalVotes");
    const avgScoreEl = document.getElementById("avgScore");

    let totalVotes = 0;
    let sumScores = 0;

    if (surveyForm && surveyResult && totalVotesEl && avgScoreEl) {
        surveyForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const score = Number(document.getElementById("easeRating").value);
            const uiRating = document.getElementById("uiRating").value;
            const suggestion = document.getElementById("suggestion").value.trim() || "لا توجد ملاحظات إضافية";

            totalVotes += 1;
            sumScores += score;

            totalVotesEl.textContent = totalVotes;
            avgScoreEl.textContent = (sumScores / totalVotes).toFixed(1);

            surveyResult.classList.remove("hidden");
            surveyResult.innerHTML = `
                <strong>شكراً لمشاركتك في تحسين تجربة المستخدم ✅</strong><br>
                تقييم سهولة الاستخدام: ${score}/5 | وضوح التصميم: ${uiRating}<br>
                ملاحظتك: ${suggestion}
            `;
            surveyForm.reset();
        });
    }
});
