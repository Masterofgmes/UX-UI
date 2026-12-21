/* i18n.js — language switcher (ar / en / fr / de).
   Arabic is the source language: its text is read from the HTML itself,
   so only en / fr / de strings live here. Elements opt in with
   data-i18n="key" (text) or data-i18n-placeholder="key" (placeholder).
   Content without a key (the changelog entries) stays Arabic. */
(function () {
    "use strict";

    var STORAGE_KEY = "lang";
    var DIRECTION = { ar: "rtl", en: "ltr", fr: "ltr", de: "ltr" };

    var dict = {
        ar: {
            "m.quoteOk": "تم استلام طلب عرض السعر بنجاح ✅",
            "m.company": "الشركة",
            "m.sector": "القطاع",
            "m.dest": "الوجهة",
            "m.qty": "الكمية",
            "m.reply": "سيتم التواصل معكم خلال 24 ساعة.",
            "m.surveyOk": "شكراً لمشاركتك في تحسين تجربة المستخدم ✅",
            "m.ease": "تقييم سهولة الاستخدام",
            "m.clarity": "وضوح التصميم",
            "m.note": "ملاحظتك",
            "m.none": "لا توجد ملاحظات إضافية"
        },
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
            "p.cert": "Certifications:",
            "p1.t": "Fresh Agricultural Produce",
            "p1.d": "Citrus (Valencia oranges, mandarins, lemons), export potatoes, grapes and fresh pomegranates. Sorted and waxed at certified stations, packed in telescopic cartons or plastic crates, and shipped in reefer containers at a controlled temperature throughout the journey.",
            "p1.certs": "GlobalG.A.P • Phytosanitary certificate • ISO 22000",
            "p1.tag": "Europe • Russia • Arabian Gulf",
            "p2.t": "Textiles & Egyptian Cotton",
            "p2.d": "Hotel linens, towels, bed sheets and cotton garments made from long-staple Egyptian cotton, known worldwide for its softness and durability. Private Label manufacturing and professional custom packaging for traders and large retail chains.",
            "p2.certs": "OEKO-TEX Standard 100 • Certified certificate of origin",
            "p2.tag": "North America • European Union",
            "p3.t": "Canned & Processed Food",
            "p3.d": "Extra virgin olive oil, premium Siwa and Medjool dates, frozen vegetables, jams and ready-to-sell preserves for direct retail or industrial use, with shelf-life testing and tight packaging that preserves taste and nutritional value.",
            "p3.certs": "FDA • BRCGS • Halal certificate • National Food Safety Authority",
            "p3.tag": "Asia • Africa • Gulf",
            "s.q1": "1. How easy is it to navigate between the site sections now that they are in tabs?",
            "s.choose": "Choose a rating",
            "s.e5": "Excellent, very easy (5/5)",
            "s.e4": "Very good (4/5)",
            "s.e3": "Average (3/5)",
            "s.e2": "Needs simplifying (2/5)",
            "s.q2": "2. Are the colors, button styling and fonts clear and comfortable for the eyes?",
            "s.u1": "Very clear",
            "s.u2": "Acceptable",
            "s.u3": "Needs changes",
            "s.q3": "3. What practical suggestion do you have to improve the site in the next release?",
            "s.ph": "e.g. add an approximate price list...",
            "s.submit": "Submit rating",
            "s.votes": "Number of responses:",
            "s.avg": "Average ease of use:",
            "m.quoteOk": "Your quote request was received successfully ✅",
            "m.company": "Company",
            "m.sector": "Sector",
            "m.dest": "Destination",
            "m.qty": "Quantity",
            "m.reply": "We will contact you within 24 hours.",
            "m.surveyOk": "Thank you for helping improve the user experience ✅",
            "m.ease": "Ease of use rating",
            "m.clarity": "Design clarity",
            "m.note": "Your note",
            "m.none": "No additional notes",
            "p.hint": "Tap to view details",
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
            "p.cert": "Certifications :",
            "p1.t": "Produits agricoles frais",
            "p1.d": "Agrumes (oranges Valencia, mandarines, citrons), pommes de terre d'exportation, raisins et grenades frais. Tri et cirage dans des stations agréées, emballage en cartons télescopiques ou caisses plastiques, et expédition en conteneurs frigorifiques (Reefer) à température contrôlée pendant tout le trajet.",
            "p1.certs": "GlobalG.A.P • Certificat phytosanitaire • ISO 22000",
            "p1.tag": "Europe • Russie • Golfe arabique",
            "p2.t": "Textiles et coton égyptien",
            "p2.d": "Linge d'hôtel, serviettes, draps et vêtements en coton fabriqués à partir de coton égyptien à fibres longues, réputé dans le monde entier pour sa douceur et sa durabilité. Fabrication en marque blanche (Private Label) et emballage professionnel sur mesure pour les négociants et les grandes enseignes.",
            "p2.certs": "OEKO-TEX Standard 100 • Certificat d'origine agréé",
            "p2.tag": "Amérique du Nord • Union européenne",
            "p3.t": "Conserves et produits transformés",
            "p3.d": "Huile d'olive vierge extra, dattes Siwa et Medjool de luxe, légumes surgelés, confitures et conserves prêtes à la vente directe ou à l'usage industriel, avec tests de conservation et emballage hermétique préservant le goût et la valeur nutritive.",
            "p3.certs": "FDA • BRCGS • Certificat halal • Autorité nationale de sécurité sanitaire des aliments",
            "p3.tag": "Asie • Afrique • Golfe",
            "s.q1": "1. Quelle est la facilité de navigation entre les sections du site, désormais en onglets ?",
            "s.choose": "Choisir une note",
            "s.e5": "Excellente, très facile (5/5)",
            "s.e4": "Très bonne (4/5)",
            "s.e3": "Moyenne (3/5)",
            "s.e2": "À simplifier (2/5)",
            "s.q2": "2. Les couleurs, le style des boutons et les polices sont-ils clairs et reposants pour les yeux ?",
            "s.u1": "Très clair",
            "s.u2": "Acceptable",
            "s.u3": "À modifier",
            "s.q3": "3. Quelle suggestion concrète feriez-vous pour améliorer le site dans la prochaine version ?",
            "s.ph": "ex. ajouter une liste de prix indicatifs...",
            "s.submit": "Envoyer l'évaluation",
            "s.votes": "Nombre de participations :",
            "s.avg": "Facilité d'utilisation moyenne :",
            "m.quoteOk": "Votre demande de devis a bien été reçue ✅",
            "m.company": "Société",
            "m.sector": "Secteur",
            "m.dest": "Destination",
            "m.qty": "Quantité",
            "m.reply": "Nous vous contacterons sous 24 heures.",
            "m.surveyOk": "Merci de contribuer à améliorer l'expérience utilisateur ✅",
            "m.ease": "Note de facilité d'utilisation",
            "m.clarity": "Clarté du design",
            "m.note": "Votre remarque",
            "m.none": "Aucune remarque supplémentaire",
            "p.hint": "Appuyez pour voir les détails",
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
            "p.cert": "Zertifikate:",
            "p1.t": "Frisches Obst und Gemüse",
            "p1.d": "Zitrusfrüchte (Valencia-Orangen, Mandarinen, Zitronen), Exportkartoffeln, Trauben und frische Granatäpfel. Sortierung und Wachsbehandlung in zertifizierten Stationen, Verpackung in Teleskopkartons oder Kunststoffkisten und Versand in Kühlcontainern (Reefer) mit kontrollierter Temperatur während der gesamten Reise.",
            "p1.certs": "GlobalG.A.P • Pflanzengesundheitszeugnis • ISO 22000",
            "p1.tag": "Europa • Russland • Arabischer Golf",
            "p2.t": "Textilien und ägyptische Baumwolle",
            "p2.d": "Hotelwäsche, Handtücher, Bettlaken und Baumwollbekleidung aus langstapeliger ägyptischer Baumwolle, weltweit bekannt für Weichheit und Langlebigkeit. Herstellung als Private Label und professionelle Sonderverpackung für Händler und große Handelsketten.",
            "p2.certs": "OEKO-TEX Standard 100 • Beglaubigtes Ursprungszeugnis",
            "p2.tag": "Nordamerika • Europäische Union",
            "p3.t": "Konserven und verarbeitete Lebensmittel",
            "p3.d": "Natives Olivenöl extra, hochwertige Siwa- und Medjool-Datteln, Tiefkühlgemüse, Marmeladen und verkaufsfertige Konserven für den Direktverkauf oder die industrielle Nutzung – mit Haltbarkeitstests und dichter Verpackung, die Geschmack und Nährwert bewahrt.",
            "p3.certs": "FDA • BRCGS • Halal-Zertifikat • Nationale Behörde für Lebensmittelsicherheit",
            "p3.tag": "Asien • Afrika • Golf",
            "s.q1": "1. Wie einfach ist die Navigation zwischen den Bereichen der Seite, seit sie in Tabs aufgeteilt sind?",
            "s.choose": "Bewertung wählen",
            "s.e5": "Ausgezeichnet, sehr einfach (5/5)",
            "s.e4": "Sehr gut (4/5)",
            "s.e3": "Durchschnittlich (3/5)",
            "s.e2": "Muss vereinfacht werden (2/5)",
            "s.q2": "2. Sind Farben, Schaltflächen und Schriften klar und augenschonend?",
            "s.u1": "Sehr klar",
            "s.u2": "Akzeptabel",
            "s.u3": "Muss angepasst werden",
            "s.q3": "3. Welchen praktischen Verbesserungsvorschlag haben Sie für die nächste Version?",
            "s.ph": "z. B. eine ungefähre Preisliste ergänzen...",
            "s.submit": "Bewertung senden",
            "s.votes": "Anzahl der Teilnahmen:",
            "s.avg": "Durchschnittliche Benutzerfreundlichkeit:",
            "m.quoteOk": "Ihre Angebotsanfrage wurde erfolgreich empfangen ✅",
            "m.company": "Firma",
            "m.sector": "Sektor",
            "m.dest": "Ziel",
            "m.qty": "Menge",
            "m.reply": "Wir melden uns innerhalb von 24 Stunden.",
            "m.surveyOk": "Danke, dass Sie die Nutzererfahrung verbessern helfen ✅",
            "m.ease": "Bewertung der Benutzerfreundlichkeit",
            "m.clarity": "Klarheit des Designs",
            "m.note": "Ihre Anmerkung",
            "m.none": "Keine weiteren Anmerkungen",
            "p.hint": "Tippen für Details",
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
        document.title = lang === "ar" ? originalTitle : titles[lang];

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

    /* Lets other scripts (forms.js) fetch a string in the current language. */
    window.siteText = function (key) {
        var cur = dict[document.documentElement.lang];
        return (cur && cur[key]) || dict.ar[key] || key;
    };

    if (select) {
        select.addEventListener("change", function (e) { apply(e.target.value); });
    }

    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (saved && saved !== "ar") apply(saved);
})();
