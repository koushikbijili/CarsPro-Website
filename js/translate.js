// js/translate.js
// Client-side English/Hindi/Telugu dynamic translation engine for CarsPro

const translationMapHi = {
    // Nav & Brands
    "new cars": "नई कारें",
    "used cars": "पुरानी कारें",
    "reviews & news": "समीक्षा और समाचार",
    "cars by brands": "ब्रांड अनुसार कारें",
    "find dealer": "डीलर खोजें",
    "carspro sure": "कार्सप्रो श्योर",
    "expert reviews": "विशेषज्ञ समीक्षाएं",
    "user reviews": "उपयोगकर्ता समीक्षाएं",
    "special reports": "विशेष रिपोर्ट",
    "videos": "वीडियो",
    "new cars home": "नई कारें होम",
    "used cars home": "पुरानी कारें होम",
    "reviews & news home": "समीक्षा-समाचार होम",

    // Home / Search Card
    "find your right car": "अपनी सही कार खोजें",
    "select city": "शहर चुनें",
    "type to select car name...": "कार का नाम टाइप करें...",
    "popular cars": "लोकप्रिय कारें",
    "view all": "सभी देखें",
    "compare": "तुलना करें",
    "view details": "विवरण देखें",
    "browse cars by brand": "ब्रांड अनुसार कारें देखें",
    "upcoming cars": "आने वाली कारें",
    "expected": "अपेक्षित",
    "launch:": "लॉन्च:",
    "popular electric cars": "लोकप्रिय इलेक्ट्रिक कारें",
    "range :": "रेंज :",
    "latest car news": "नवीनतम कार समाचार",
    "quick links": "त्वरित लिंक",
    "top brands": "शीर्ष ब्रांड",
    "contact": "संपर्क",
    "email :": "ईमेल :",
    "phone :": "फोन :",
    "search cars...": "कारें खोजें...",
    "search new models...": "नए मॉडल खोजें...",
    "search city...": "शहर खोजें...",
    "search for your city...": "अपना शहर खोजें...",
    "select your city": "अपना शहर चुनें",
    "popular cities": "लोकप्रिय शहर",
    "compare cars": "कारों की तुलना करें",
    "compare now": "अभी तुलना करें",
    "clear all": "सभी साफ करें",
    "login": "लॉगिन",
    "sign up": "साइन अप",
    "create account": "खाता बनाएं",
    "full name": "पूरा नाम",
    "phone number": "फ़ोन नंबर",
    "email address": "ईमेल पता",
    "password": "पासवर्ड",
    "request booking / test drive": "बुकिंग / टेस्ट ड्राइव का अनुरोध करें",
    "overview": "अवलोकन",
    "specs": "विशेषताएं",
    "book test drive": "टेस्ट ड्राइव बुक करें",
    "view full specifications": "पूर्ण विवरण देखें",
    "view full history": "पूर्ण इतिहास देखें",
    "best price guarantee": "सर्वश्रेष्ठ मूल्य गारंटी",
    "available new vehicles": "उपलब्ध नई कारें",
    "sort & filter new fleet": "सॉर्ट और फ़िल्टर करें",
    "select category": "श्रेणी चुनें",
    "show all categories": "सभी श्रेणियां दिखाएं",
    "popular models": "लोकप्रिय मॉडल",
    "electric vehicles (ev)": "इलेक्ट्रिक वाहन (EV)",
    "maximum price point": "अधिकतम मूल्य बिंदु",
    "any price bracket": "कोई भी बजट",
    "under ₹ 10 lakh": "₹ 10 लाख से कम",
    "under ₹ 15 lakh": "₹ 15 लाख से कम",
    "under ₹ 50 lakh": "₹ 50 लाख से कम",
    "search news or reviews...": "समाचार या समीक्षा खोजें...",
    "trending news": "रुझान समाचार",
    "latest automotive news": "नवीनतम ऑटोमोटिव समाचार",
    "expert track road tests": "विशेषज्ञ रोड टेस्ट",
    "certified pre-owned": "प्रमाणित पुरानी कारें",
    "reset all filters": "फ़िल्टर रीसेट करें",
    "filter by brand": "ब्रांड द्वारा फ़िल्टर",
    "filter by budget": "बजट द्वारा फ़िल्टर",
    "filter by fuel type": "ईंधन द्वारा फ़िल्टर",
    "filter by transmission": "ट्रांसमिशन द्वारा फ़िल्टर",
    "search city": "शहर खोजें",
    "select city": "शहर चुनें"
};

const translationMapTe = {
    // Nav & Brands
    "new cars": "కొత్త కార్లు",
    "used cars": "సెకండ్ హ్యాండ్ కార్లు",
    "reviews & news": "సమీక్షలు & వార్తలు",
    "cars by brands": "బ్రాండ్ల వారీగా కార్లు",
    "find dealer": "డీలర్లను కనుగొనండి",
    "carspro sure": "కార్స్ప్రో ష్యూర్",
    "expert reviews": "నిపుణుల సమీక్షలు",
    "user reviews": "వినియోగదారుల సమీక్షలు",
    "special reports": "ప్రత్యేక నివేదికలు",
    "videos": "వీడియోలు",
    "new cars home": "కొత్త కార్ల హోమ్",
    "used cars home": "సెకండ్ హ్యాండ్ కార్ల హోమ్",
    "reviews & news home": "సమీక్షలు & వార్తల హోమ్",

    // Home / Search Card
    "find your right car": "మీ సరైన కారును కనుగొనండి",
    "select city": "నగరాన్ని ఎంచుకోండి",
    "type to select car name...": "కారు పేరు టైప్ చేయండి...",
    "popular cars": "అత్యంత ప్రజాదరణ పొందిన కార్లు",
    "view all": "అన్నీ చూడండి",
    "compare": "పోల్చండి",
    "view details": "వివరాలు చూడండి",
    "browse cars by brand": "బ్రాండ్ వారీగా కార్లు బ్రౌజ్ చేయండి",
    "upcoming cars": "రాబోయే కార్లు",
    "expected": "ఆశించిన",
    "launch:": "లంచ్:",
    "popular electric cars": "ప్రజాదరణ పొందిన ఎలక్ట్రిక్ కార్లు",
    "range :": "పరిధి :",
    "latest car news": "తాజా కార్ల వార్తలు",
    "quick links": "త్వరిత లింకులు",
    "top brands": "టాప్ బ్రాండ్లు",
    "contact": "సంప్రదించండి",
    "email :": "ఈమెయిల్ :",
    "phone :": "ఫోన్ :",
    "search cars...": "కార్లు శోధించండి...",
    "search new models...": "కొత్త మోడళ్లను శోధించండి...",
    "search city...": "నగరాన్ని శోధించండి...",
    "select your city": "మీ నగరాన్ని ఎంచుకోండి",
    "popular cities": "ప్రసిద్ధ నగరాలు",
    "compare cars": "కార్లను పోల్చండి",
    "compare now": "ఇప్పుడే పోల్చండి",
    "clear all": "అన్నీ తీసివేయండి",
    "login": "లాగిన్",
    "sign up": "సైన్ అప్",
    "create account": "ఖాతా సృష్టించండి",
    "full name": "పూర్తి పేరు",
    "phone number": "ఫోన్ నంబర్",
    "email address": "ఈమెయిల్ చిరునామా",
    "password": "పాస్వర్డ్",
    "request booking / test drive": "బుకింగ్ / టెస్ట్ డ్రైవ్ అభ్యర్థించండి",
    "overview": "అవలోకనం",
    "specs": "స్పెసిఫికేషన్లు",
    "book test drive": "టెస్ట్ డ్రైవ్ బుక్ చేయండి",
    "view full specifications": "పూర్తి వివరాలు చూడండి",
    "view full history": "పూర్తి చరిత్ర చూడండి",
    "best price guarantee": "ఉత్తమ ధర హామీ",
    "available new vehicles": "అందుబాటులో ఉన్న కొత్త కార్లు",
    "sort & filter new fleet": "సార్ట్ & ఫిల్టర్",
    "select category": "వర్గాన్ని ఎంచుకోండి",
    "show all categories": "అన్ని వర్గాలను చూపించు",
    "popular models": "ప్రజాదరణ పొందిన మోడళ్లు",
    "electric vehicles (ev)": "ఎలక్ట్రిక్ వాహనాలు (EV)",
    "maximum price point": "గరిష్ట ధర",
    "any price bracket": "ఏదైనా ధర",
    "under ₹ 10 lakh": "₹ 10 లక్షల లోపు",
    "under ₹ 15 lakh": "₹ 15 లక్షల లోపు",
    "under ₹ 50 lakh": "₹ 50 లక్షల లోపు",
    "search news or reviews...": "వార్తలు లేదా సమీక్షలు శోధించండి...",
    "trending news": "ట్రెండింగ్ వార్తలు",
    "latest automotive news": "తాజా ఆటోమోటివ్ వార్తలు",
    "expert track road tests": "నిపుణుల రోడ్ టెస్టులు",
    "certified pre-owned": "సర్టిఫైడ్ సెకండ్ హ్యాండ్",
    "reset all filters": "అన్ని ఫిల్టర్లు రీసెట్ చేయి",
    "filter by brand": "బ్రాండ్ ద్వారా ఫిల్టర్",
    "filter by budget": "బడ్జెట్ ద్వారా ఫిల్టర్",
    "filter by fuel type": "ఇంధనం ద్వారా ఫిల్టర్",
    "filter by transmission": "ట్రాన్స్మిషన్ ద్వారా ఫిల్టర్",
    "search city": "నగరాన్ని శోధించండి",
    "select city": "నగరాన్ని ఎంచుకోండి"
};

// Injected styling for language selection menu
const style = document.createElement("style");
style.innerHTML = `
    .lang-dropdown-menu {
        position: absolute;
        top: 50px;
        right: 0;
        background: var(--surface-color, #ffffff);
        border: 1px solid var(--border-color, rgba(0,0,0,0.15));
        border-radius: var(--radius-md, 12px);
        box-shadow: var(--shadow-lg);
        display: none;
        flex-direction: column;
        min-width: 150px;
        z-index: 10000;
        overflow: hidden;
    }
    .lang-dropdown-menu.active {
        display: flex;
    }
    .lang-option {
        padding: 12px 16px;
        font-size: 14px;
        font-weight: 500;
        color: var(--text-main, #000000);
        cursor: pointer;
        transition: var(--transition, all 0.3s);
        text-align: left;
        background: var(--surface-color, #ffffff);
    }
    .lang-option:hover {
        background: var(--surface-hover, rgba(0,0,0,0.05));
        color: var(--primary-color, #E5A93B);
    }
    .lang-option.selected {
        background: var(--primary-color, #E5A93B);
        color: var(--text-on-primary, #000000) !important;
    }
`;
document.head.appendChild(style);

function translateNode(node, lang) {
    if (node.nodeType === Node.TEXT_NODE) {
        const originalText = node.nodeValue.trim();
        if (!originalText || originalText.length < 2) return; // ignore symbols/spaces
        
        const normalized = originalText.toLowerCase().replace(/\s+/g, ' ');
        if (lang === "en") {
            const orig = node.parentElement.getAttribute('data-original-text');
            if (orig) {
                node.nodeValue = orig;
            }
            return;
        }

        const activeMap = lang === "hi" ? translationMapHi : (lang === "te" ? translationMapTe : null);
        if (!activeMap) return;

        for (const [enKey, targetValue] of Object.entries(activeMap)) {
            if (normalized === enKey) {
                if (!node.parentElement.hasAttribute('data-original-text')) {
                    node.parentElement.setAttribute('data-original-text', originalText);
                }
                node.nodeValue = node.nodeValue.replace(originalText, targetValue);
                break;
            }
        }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === "SCRIPT" || node.tagName === "STYLE" || node.tagName === "TEXTAREA" || node.tagName === "I") return;
        
        // Translate placeholders
        if (node.hasAttribute('placeholder')) {
            const placeholderText = node.getAttribute('placeholder').trim();
            const normalized = placeholderText.toLowerCase().replace(/\s+/g, ' ');
            if (lang === "en") {
                const orig = node.getAttribute('data-original-placeholder');
                if (orig) {
                    node.setAttribute('placeholder', orig);
                }
            } else {
                const activeMap = lang === "hi" ? translationMapHi : (lang === "te" ? translationMapTe : null);
                if (activeMap) {
                    for (const [enKey, targetValue] of Object.entries(activeMap)) {
                        if (normalized === enKey) {
                            if (!node.hasAttribute('data-original-placeholder')) {
                                node.setAttribute('data-original-placeholder', placeholderText);
                            }
                            node.setAttribute('placeholder', targetValue);
                            break;
                        }
                    }
                }
            }
        }
        
        node.childNodes.forEach(child => translateNode(child, lang));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const langToggle = document.getElementById("langToggle");
    if (!langToggle) return;

    const parent = langToggle.parentElement;
    if (parent) {
        parent.style.position = "relative";
    }

    const langDropdown = document.createElement("div");
    langDropdown.className = "lang-dropdown-menu";
    langDropdown.innerHTML = `
        <div class="lang-option" data-lang="en">English</div>
        <div class="lang-option" data-lang="hi">Hindi (हिंदी)</div>
        <div class="lang-option" data-lang="te">Telugu (తెలుగు)</div>
    `;
    parent.appendChild(langDropdown);
    
    let currentLang = localStorage.getItem("carspro_lang") || "en";
    
    const applyTranslation = (lang) => {
        translateNode(document.body, lang);
        
        langDropdown.querySelectorAll(".lang-option").forEach(opt => {
            if (opt.getAttribute("data-lang") === lang) {
                opt.classList.add("selected");
            } else {
                opt.classList.remove("selected");
            }
        });

        if (lang !== "en") {
            langToggle.style.color = "var(--primary-color)";
        } else {
            langToggle.style.color = "";
        }
    };
    
    langToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("active");
    });

    langDropdown.querySelectorAll(".lang-option").forEach(opt => {
        opt.addEventListener("click", () => {
            const lang = opt.getAttribute("data-lang");
            currentLang = lang;
            localStorage.setItem("carspro_lang", lang);
            
            // Revert first, then translate
            translateNode(document.body, "en");
            applyTranslation(lang);
            langDropdown.classList.remove("active");
        });
    });

    document.addEventListener("click", () => {
        langDropdown.classList.remove("active");
    });
    
    // Apply translation on load (small delay to allow dynamic lists to compile)
    setTimeout(() => {
        applyTranslation(currentLang);
    }, 150);
    setTimeout(() => {
        applyTranslation(currentLang);
    }, 800);
});
