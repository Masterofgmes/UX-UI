/* i18n.js — language switcher (ar / en / fr / de).
   Arabic is the source language: its text is read from the HTML itself,
   so only en / fr / de strings live here. Elements opt in with
   data-i18n="key" (text) or data-i18n-placeholder="key" (placeholder).
   Content without a key (product cards, survey questions…) stays Arabic. */
(function () {
    "use strict";

    var STORAGE_KEY = "lang";
    var DIRECTION = { ar: "rtl", en: "ltr", fr: "ltr", de: "ltr" };

    var dict = {
        en: {
            "nav.home": "Home", "nav.products": "Products", "nav.quote": "Request Quote",
            "nav.changelog": "Changelog", "nav.survey": "Survey",
            "hero.badge": "UX/UI Case Study • Egyptian Export Gateway",
            "hero.title": "Connecting High-Quality Egyptian Products to Global Markets",
            "hero.desc": "Nile International Export is a trusted bridge between Egyptian factories and farms and importers in Europe, the Gulf, America and Africa — with top sorting, packing and shipping standards, and a fast digital experience to request a quote in under a minute.",
            "hero.ctaQuote": "Request a Quote", "hero.ctaSurvey": "Take the Survey",
            "stat.countries": "Export countries worldwide", "stat.shipments": "Shipments per month",
            "stat.satisfaction": "Importer satisfaction", "stat.hours": "24 hours", "stat.response": "Average response time",
            "steps.title": "How it works", "steps.subtitle": "Three simple steps from choosing a product to delivery.",
            "step1.t": "Choose a sector", "step1.d": "Browse export sectors, product specs and certifications.",
            "step2.t": "Request a quote", "step2.d": "Fill in just four fields and get a detailed offer within 24 hours.",
            "step3.t": "We ship to your port", "step3.d": "Sorting, packing and reefer, sea or air shipping to the destination port.",
            "products.title": "Main Export Sectors & Specifications",
            "products.subtitle": "We carefully select products from the best certified farms and factories in Egypt and inspect every shipment before loading.",
            "quote.title": "Request an Export Quote",
            "quote.subtitle": "Fill in the details and our international sales team will prepare a detailed quote with unit price, estimated freight (FOB or CIF) and lead time to your port.",
            "quote.company": "Company / Importer name", "quote.companyPh": "e.g. Al Nour International Trading",
            "quote.sector": "Product sector", "quote.choose": "Choose a sector",
            "quote.optAgri": "Fresh agricultural produce", "quote.optTextile": "Textiles & Egyptian cotton", "quote.optFood": "Canned & processed food",
            "quote.dest": "Destination country & port", "quote.destPh": "e.g. Germany - Hamburg port",
            "quote.qty": "Approx. quantity (tons / containers)", "quote.qtyPh": "e.g. 2 × 40ft reefer containers",
            "quote.submit": "Send quote request",
            "changelog.title": "UX/UI Improvements Changelog",
            "changelog.subtitle": "How continuous improvement (PDCA) was applied in practice: observe, then turn feedback into real code and design changes.",
            "survey.title": "User Experience (UX) Survey",
            "survey.subtitle": "Your feedback drives this site. Rate navigation, colors and speed so we can improve them in the next release. Fill in the full Google Form or send a quick rating below.",
            "survey.external": "Open Google Forms survey",
            "footer": "UX/UI design & continuous improvement project — Nile International Export © 2026"
        },
        fr: {
            "nav.home": "Accueil", "nav.products": "Produits", "nav.quote": "Demander un devis",
            "nav.changelog": "Améliorations", "nav.survey": "Enquête UX",
            "hero.badge": "Étude de cas UX/UI • Portail d'export égyptien",
            "hero.title": "Relier les produits égyptiens de qualité aux marchés mondiaux",
            "hero.desc": "Nile International Export est un pont de confiance entre les usines et fermes égyptiennes et les importateurs d'Europe, du Golfe, d'Amérique et d'Afrique, avec des normes élevées de tri, d'emballage et d'expédition, et une expérience numérique rapide pour demander un devis en moins d'une minute.",
            "hero.ctaQuote": "Demander un devis", "hero.ctaSurvey": "Répondre à l'enquête",
            "stat.countries": "Pays d'exportation", "stat.shipments": "Expéditions par mois",
            "stat.satisfaction": "Satisfaction des importateurs", "stat.hours": "24 heures", "stat.response": "Délai de réponse moyen",
            "steps.title": "Comment ça marche", "steps.subtitle": "Trois étapes simples, du choix du produit à la livraison.",
            "step1.t": "Choisissez un secteur", "step1.d": "Parcourez les secteurs, les spécifications et les certifications.",
            "step2.t": "Demandez un devis", "step2.d": "Remplissez seulement quatre champs et recevez une offre détaillée sous 24 heures.",
            "step3.t": "Nous expédions à votre port", "step3.d": "Tri, emballage et transport frigorifique, maritime ou aérien jusqu'au port de destination.",
            "products.title": "Principaux secteurs d'exportation et spécifications",
            "products.subtitle": "Nous sélectionnons soigneusement nos produits auprès des meilleures fermes et usines certifiées d'Égypte et contrôlons chaque expédition avant le chargement.",
            "quote.title": "Demander un devis d'exportation",
            "quote.subtitle": "Remplissez les informations et notre équipe commerciale préparera un devis détaillé avec prix unitaire, fret estimé (FOB ou CIF) et délai jusqu'à votre port.",
            "quote.company": "Société / importateur", "quote.companyPh": "ex. Al Nour International Trading",
            "quote.sector": "Secteur du produit", "quote.choose": "Choisir un secteur",
            "quote.optAgri": "Produits agricoles frais", "quote.optTextile": "Textiles et coton égyptien", "quote.optFood": "Conserves et produits transformés",
            "quote.dest": "Pays et port de destination", "quote.destPh": "ex. Allemagne - port de Hambourg",
            "quote.qty": "Quantité approximative (tonnes / conteneurs)", "quote.qtyPh": "ex. 2 conteneurs frigorifiques de 40 pieds",
            "quote.submit": "Envoyer la demande",
            "changelog.title": "Journal des améliorations UX/UI",
            "changelog.subtitle": "Comment l'amélioration continue (PDCA) a été appliquée : observer, puis transformer les retours en modifications concrètes du code et du design.",
            "survey.title": "Enquête sur l'expérience utilisateur (UX)",
            "survey.subtitle": "Votre avis guide ce site. Évaluez la navigation, les couleurs et la rapidité pour que nous les améliorions. Remplissez le Google Form complet ou envoyez une note rapide ci-dessous.",
            "survey.external": "Ouvrir l'enquête Google Forms",
            "footer": "Projet de conception UX/UI et d'amélioration continue — Nile International Export © 2026"
        },
        de: {
            "nav.home": "Startseite", "nav.products": "Produkte", "nav.quote": "Angebot anfordern",
            "nav.changelog": "Verbesserungen", "nav.survey": "UX-Umfrage",
            "hero.badge": "UX/UI-Fallstudie • Ägyptisches Export-Portal",
            "hero.title": "Hochwertige ägyptische Produkte mit globalen Märkten verbinden",
            "hero.desc": "Nile International Export ist die verlässliche Brücke zwischen ägyptischen Fabriken und Farmen und Importeuren in Europa, am Golf, in Amerika und Afrika – mit höchsten Standards bei Sortierung, Verpackung und Versand und einem schnellen digitalen Erlebnis, um in unter einer Minute ein Angebot anzufordern.",
            "hero.ctaQuote": "Angebot anfordern", "hero.ctaSurvey": "An der Umfrage teilnehmen",
            "stat.countries": "Exportländer weltweit", "stat.shipments": "Sendungen pro Monat",
            "stat.satisfaction": "Zufriedenheit der Importeure", "stat.hours": "24 Stunden", "stat.response": "Durchschnittliche Antwortzeit",
            "steps.title": "So funktioniert's", "steps.subtitle": "Drei einfache Schritte von der Produktwahl bis zur Lieferung.",
            "step1.t": "Sektor wählen", "step1.d": "Exportsektoren, Produktspezifikationen und Zertifikate ansehen.",
            "step2.t": "Angebot anfordern", "step2.d": "Nur vier Felder ausfüllen und innerhalb von 24 Stunden ein detailliertes Angebot erhalten.",
            "step3.t": "Wir liefern zu Ihrem Hafen", "step3.d": "Sortierung, Verpackung und Kühl-, See- oder Luftfracht bis zum Zielhafen.",
            "products.title": "Wichtige Exportsektoren & Spezifikationen",
            "products.subtitle": "Wir wählen unsere Produkte sorgfältig von den besten zertifizierten Farmen und Fabriken Ägyptens aus und prüfen jede Sendung vor der Verladung.",
            "quote.title": "Exportangebot anfordern",
            "quote.subtitle": "Füllen Sie die Angaben aus – unser internationales Vertriebsteam erstellt ein detailliertes Angebot mit Stückpreis, geschätzter Fracht (FOB oder CIF) und Lieferzeit bis zu Ihrem Hafen.",
            "quote.company": "Firma / Importeur", "quote.companyPh": "z. B. Al Nour International Trading",
            "quote.sector": "Produktsektor", "quote.choose": "Sektor wählen",
            "quote.optAgri": "Frische landwirtschaftliche Produkte", "quote.optTextile": "Textilien & ägyptische Baumwolle", "quote.optFood": "Konserven & verarbeitete Lebensmittel",
            "quote.dest": "Zielland & Zielhafen", "quote.destPh": "z. B. Deutschland - Hafen Hamburg",
            "quote.qty": "Ungefähre Menge (Tonnen / Container)", "quote.qtyPh": "z. B. 2 × 40-Fuß-Kühlcontainer",
            "quote.submit": "Angebotsanfrage senden",
            "changelog.title": "UX/UI-Verbesserungsprotokoll",
            "changelog.subtitle": "Wie kontinuierliche Verbesserung (PDCA) praktisch umgesetzt wurde: beobachten und Feedback in echte Code- und Designänderungen überführen.",
            "survey.title": "Umfrage zur Nutzererfahrung (UX)",
            "survey.subtitle": "Ihr Feedback treibt diese Seite voran. Bewerten Sie Navigation, Farben und Geschwindigkeit, damit wir sie verbessern können. Füllen Sie das komplette Google Formular aus oder senden Sie unten eine schnelle Bewertung.",
            "survey.external": "Google-Forms-Umfrage öffnen",
            "footer": "UX/UI-Design- und Verbesserungsprojekt — Nile International Export © 2026"
        }
    };

    var textEls = document.querySelectorAll("[data-i18n]");
    var phEls = document.querySelectorAll("[data-i18n-placeholder]");
    var select = document.getElementById("langSelect");
    var originalTitle = document.title;
    var titles = {
        en: "Nile International Export | UX/UI",
        fr: "Nile International Export | UX/UI",
        de: "Nile International Export | UX/UI"
    };

    /* Arabic = whatever is in the HTML right now. */
    var ar = { text: new Map(), ph: new Map() };
    textEls.forEach(function (el) { ar.text.set(el, el.textContent); });
    phEls.forEach(function (el) { ar.ph.set(el, el.getAttribute("placeholder")); });

    function apply(lang) {
        if (!DIRECTION[lang]) lang = "ar";
        var t = dict[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = DIRECTION[lang];
        document.title = t ? titles[lang] : originalTitle;

        textEls.forEach(function (el) {
            var key = el.getAttribute("data-i18n");
            el.textContent = t && t[key] ? t[key] : ar.text.get(el);
        });
        phEls.forEach(function (el) {
            var key = el.getAttribute("data-i18n-placeholder");
            el.setAttribute("placeholder", t && t[key] ? t[key] : ar.ph.get(el));
        });

        if (select) select.value = lang;
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    }

    if (select) {
        select.addEventListener("change", function (e) { apply(e.target.value); });
    }

    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (saved && saved !== "ar") apply(saved);
})();
