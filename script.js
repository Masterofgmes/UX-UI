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

            // تمييز التبويب النشط في القائمة
            document.querySelectorAll(".nav-links .tab-link").forEach((l) => {
                l.classList.toggle("active", l.getAttribute("data-target") === targetId);
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // تمييز تبويب الرئيسية عند التحميل
    const firstTab = document.querySelector('.nav-links .tab-link[data-target="home"]');
    if (firstTab) firstTab.classList.add("active");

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
// دعم أكثر من لغة (عربي، إنجليزي، فرنسي، ألماني)
const langSelect = document.getElementById("langSelect");

const multiLang = {
    ar: {
        dir: "rtl",
        navHome: "الرئيسية",
        navProducts: "المنتجات",
        navQuote: "طلب عرض سعر",
        navChangelog: "التحسينات المنفذة",
        navSurvey: "الاستبيان",
        heroTitle: "نربط المنتجات المصرية عالية الجودة بالأسواق العالمية",
        heroDesc: "منصة مخصصة للمستوردين لتصفح قطاعات التصدير وطلب عروض الأسعار بوضوح وسرعة.",
        productsTitle: "قطاعات التصدير الرئيسية ومواصفاتها",
        quoteTitle: "طلب عرض سعر تصدير (Request a Quote)",
        changelogTitle: "سجل التحسينات الفعلية المنفذة على الموقع",
        surveyTitle: "استبيان قياس تجربة المستخدم (UX Survey)"
    },
    en: {
        dir: "ltr",
        navHome: "Home",
        navProducts: "Products",
        navQuote: "Request Quote",
        navChangelog: "Changelog",
        navSurvey: "Survey",
        heroTitle: "Connecting High-Quality Egyptian Products to Global Markets",
        heroDesc: "A dedicated platform for importers to browse export sectors and request quotes quickly and clearly.",
        productsTitle: "Main Export Sectors & Specifications",
        quoteTitle: "Request an Export Quote",
        changelogTitle: "UX/UI Improvements Changelog",
        surveyTitle: "User Experience (UX) Survey"
    },
    fr: {
        dir: "ltr",
        navHome: "Accueil",
        navProducts: "Produits",
        navQuote: "Demander un devis",
        navChangelog: "Journal des améliorations",
        navSurvey: "Enquête UX",
        heroTitle: "Relier les produits égyptiens de qualité aux marchés mondiaux",
        heroDesc: "Une plateforme dédiée aux importateurs pour parcourir les secteurs d'exportation et demander des devis facilement.",
        productsTitle: "Principaux secteurs d'exportation et spécifications",
        quoteTitle: "Demander un devis d'exportation",
        changelogTitle: "Journal des améliorations UX/UI",
        surveyTitle: "Enquête sur l'expérience utilisateur (UX)"
    },
    de: {
        dir: "ltr",
        navHome: "Startseite",
        navProducts: "Produkte",
        navQuote: "Angebot anfordern",
        navChangelog: "Änderungsprotokoll",
        navSurvey: "UX-Umfrage",
        heroTitle: "Hochwertige ägyptische Produkte mit globalen Märkten verbinden",
        heroDesc: "Eine Plattform für Importeure zum schnellen und klaren Durchsuchen von Exportsektoren und Anfordern von Angeboten.",
        productsTitle: "Wichtige Exportsektoren & Spezifikationen",
        quoteTitle: "Exportangebot anfordern",
        changelogTitle: "UX/UI-Verbesserungsprotokoll",
        surveyTitle: "Umfrage zur Nutzererfahrung (UX)"
    }
};

function applyLanguage(lang) {
    const t = multiLang[lang] || multiLang.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    const langBadge = document.getElementById("langBadge");
    if (langBadge) {
        langBadge.textContent = lang === "ar" ? "EN" : lang.toUpperCase();
    }
    const homeLink = document.querySelector('[data-target="home"]');
    const productsLink = document.querySelector('[data-target="products"]');
    const quoteLink = document.querySelector('[data-target="quote"]');
    const changelogLink = document.querySelector('[data-target="changelog"]');
    const surveyLink = document.querySelector('[data-target="survey"]');

    if (homeLink) homeLink.textContent = t.navHome;
    if (productsLink) productsLink.textContent = t.navProducts;
    if (quoteLink) quoteLink.textContent = t.navQuote;
    if (changelogLink) changelogLink.textContent = t.navChangelog;
    if (surveyLink) surveyLink.textContent = t.navSurvey;

    const heroH1 = document.querySelector("#home h1");
    const heroP = document.querySelector("#home .hero-content p");
    const productsH2 = document.querySelector("#products .section-title");
    const quoteH2 = document.querySelector("#quote .section-title");
    const changelogH2 = document.querySelector("#changelog .section-title");
    const surveyH2 = document.querySelector("#survey .section-title");

    if (heroH1) heroH1.textContent = t.heroTitle;
    if (heroP) heroP.textContent = t.heroDesc;
    if (productsH2) productsH2.textContent = t.productsTitle;
    if (quoteH2) quoteH2.textContent = t.quoteTitle;
    if (changelogH2) changelogH2.textContent = t.changelogTitle;
    if (surveyH2) surveyH2.textContent = t.surveyTitle;
}

if (langSelect) {
    langSelect.addEventListener("change", (e) => {
        applyLanguage(e.target.value);
    });
}

