const FB_URL = "https://www.facebook.com/people/Ab-Initio-Institute-of-Law/61575636467426/";
const API_BASE = (window.API_BASE || "https://hemrajtimilsainabackend-1.onrender.com").replace(/\/$/, "");
const apiUrl = (path) => `${API_BASE}${path}`;

function escapeHtml(str = "") {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function safeUrl(url = "") {
    const trimmed = String(url).trim();
    if (!trimmed) return "";
    try {
        const parsed = new URL(trimmed, window.location.origin);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.href;
        }
    } catch {
        return "";
    }
    return "";
}

const DEFAULT_I18N = {
    en: {
        ribbon_temp: "Pokhara, Kaski, Gandaki",
        brand_name: "Hemraj Timalsaina",
        brand_sub: "Ab Initio Institute of Law • BA.LL.B.",
        nav_home: "Home", nav_about: "About", nav_activity: "Activity", nav_gallery: "Gallery", nav_contact: "Contact",
        hero_kicker: "Founder, Ab Initio Institute of Law • BA.LL.B.",
        hero_title: "Legal Clarity & Mentorship,<br><span>Hemraj Timalsaina</span>",
        hero_desc: `Founder of <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> and <strong>BA.LL.B.</strong> scholar at <strong>Gandaki University</strong>.`,
        hero_btn_about: "About & Education",
        hl_temp_lbl: "Temporary", hl_temp_val: "Pokhara, Kaski, Gandaki",
        hl_home_lbl: "Permanent", hl_home_val: "Panchadewal Binayak-1, Achham",
        about_num: "01 / Profile & Education", about_title: "Academic Path & Addresses", about_lead_title: "Legal Foundation & Roots",
        fact_name_k: "Name", fact_name_v: "Hemraj Timalsaina",
        fact_founder_k: "Founder", fact_founder_v: "Ab Initio Institute of Law",
        fact_ballb_k: "BA.LL.B.", fact_ballb_v: "Gandaki University",
        fact_plus2_k: "+2 in Law", fact_plus2_v: "The Times International College, Dillibazar, Kathmandu",
        fact_see_k: "SEE", fact_see_v: "Shree Jalpeshwory Secondary School, Binayak, Achham",
        pillars_title: "Focus Areas",
        pillar_1: "Ab Initio Institute of Law Leadership", pillar_2: "Constitutional & Legal Concepts",
        pillar_3: "Case Analysis & Legal Reasoning", pillar_4: "Law Aspirant Mentorship", pillar_5: "Civic & Local Governance",
        act_num: "02 / Initiatives & Journey", act_title: "Activities & Milestones",
        m1_tag: "Founder", m1_link: "Ab Initio Institute of Law", m1_title: "Ab Initio Institute of Law", m1_desc: "Structured legal teaching, core concepts, and student guidance.",
        m2_tag: "BA.LL.B. • Pokhara", m2_title: "Gandaki University • Pokhara, Kaski", m2_desc: "Reading BA.LL.B. at Gandaki University; temporarily in Pokhara, Kaski, Gandaki Province.",
        m3_tag: "Dillibazar & Achham", m3_title: "+2 Dillibazar & Panchadewal Binayak-1", m3_desc: "+2 at The Times International College, Dillibazar, Kathmandu; SEE at Shree Jalpeshwory SS, Binayak, Achham; rooted in Panchadewal Binayak - 1.",
        gal_num: "03 / Archive", gal_title: "Gallery & Moments",
        f_all: "All", f_inst: "Institute", f_teach: "Teaching", f_port: "Portrait",
        g1_tag: "Ab Initio Institute of Law", g1_title: "Founded by Hemraj Timalsaina", g1_desc: "Legal Education & Mentorship",
        g2_tag: "B.A. LL.B. Entrance Preparation", g2_title: "Choose Law. Choose a Purpose.", g2_desc: "Ab Initio Institute of Law — Naya Bazar, Pokhara",
        g3_tag: "Classroom", g3_title: "Introduction to Law", g3_desc: "Hemraj Timalsaina",
        g4_tag: "Mentorship", g4_title: "Jurisprudence Discussion", g4_desc: "Hemraj Timalsaina",
        g5_tag: "Portrait", g5_title: "Hemraj Timalsaina", g5_desc: "BA.LL.B. • Founder, Ab Initio Institute of Law",
        con_num: "04 / Contact", con_title: "Connect & Inquire", con_box_title: "Direct Details", con_box_desc: "Ab Initio Institute of Law, BA.LL.B. & inquiries.",
        con_temp_lbl: "Temporary Address", con_temp_val: "Pokhara, Kaski, Gandaki Province",
        con_perm_lbl: "Permanent Address", con_perm_val: "Panchadewal Binayak - 1, Achham, Sudurpashchim",
        con_plus2_lbl: "+2 College", con_plus2_val: "The Times International College, Dillibazar, Kathmandu",
        con_phone_lbl: "Phone", con_email_lbl: "Email",
        form_title: "Send an Inquiry", f_name_l: "Full Name", f_name_p: "Your full name",
        f_email_l: "Email Address", f_email_p: "you@example.com", f_subj_l: "Topic",
        f_subj_p: "Ab Initio Institute of Law / BA.LL.B. / Inquiry", f_msg_l: "Message", f_msg_p: "Write your message...",
        f_submit: "Send Message", foot_left: "© 2026 <strong>Hemraj Timalsaina</strong>",
        foot_right: "Pokhara, Kaski (Gandaki) • Panchadewal Binayak-1, Achham",
        copied: "Copied", submitted: (name) => `Thank you, <strong>${escapeHtml(name)}</strong>. Message sent.`
    },
    ne: {
        ribbon_temp: "पोखरा, कास्की, गण्डकी",
        brand_name: "हेमराज तिमिल्सैना",
        brand_sub: "Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        nav_home: "गृहपृष्ठ", nav_about: "परिचय", nav_activity: "गतिविधि", nav_gallery: "ग्यालरी", nav_contact: "सम्पर्क",
        hero_kicker: "संस्थापक, Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        hero_title: "कानुनी स्पष्टता र मार्गदर्शन,<br><span>हेमराज तिमिल्सैना</span>",
        hero_desc: `<a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> का संस्थापक तथा <strong>गण्डकी विश्वविद्यालय</strong>मा <strong>बी.ए.एल.एल.बी.</strong> अध्ययनरत।`,
        hero_btn_about: "परिचय र शिक्षा",
        hl_temp_lbl: "अस्थायी", hl_temp_val: "पोखरा, कास्की, गण्डकी",
        hl_home_lbl: "स्थायी", hl_home_val: "पञ्चदेवल विनायक-१, अछाम",
        about_num: "०१ / परिचय र शिक्षा", about_title: "शैक्षिक यात्रा र ठेगानाहरू", about_lead_title: "कानुनी आधार र पृष्ठभूमि",
        fact_name_k: "नाम", fact_name_v: "हेमराज तिमिल्सैना",
        fact_founder_k: "संस्थापक", fact_founder_v: "Ab Initio Institute of Law",
        fact_ballb_k: "बी.ए.एल.एल.बी.", fact_ballb_v: "गण्डकी विश्वविद्यालय",
        fact_plus2_k: "कानुनमा +२", fact_plus2_v: "द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ",
        fact_see_k: "एस.ई.ई.", fact_see_v: "श्री जल्प्ेश्वरी माध्यमिक विद्यालय, विनायक, अछाम",
        pillars_title: "मुख्य क्षेत्रहरू",
        pillar_1: "Ab Initio Institute of Law नेतृत्व", pillar_2: "संवैधानिक र कानुनी अवधारणा",
        pillar_3: "नजिर विश्लेषण र कानुनी तर्क", pillar_4: "कानुन विद्यार्थी मार्गदर्शन", pillar_5: "नागरिक र स्थानीय शासन",
        act_num: "०२ / गतिविधि र यात्रा", act_title: "गतिविधि र उपलब्धिहरू",
        m1_tag: "संस्थापक", m1_link: "Ab Initio Institute of Law", m1_title: "Ab Initio Institute of Law", m1_desc: "व्यवस्थित कानुनी शिक्षण, मूल अवधारणा र विद्यार्थी मार्गदर्शन।",
        m2_tag: "बी.ए.एल.एल.बी. • पोखरा", m2_title: "गण्डकी विश्वविद्यालय • पोखरा, कास्की", m2_desc: "गण्डकी विश्वविद्यालयमा बी.ए.एल.एल.बी.; अस्थायी रूपमा पोखरा, कास्की, गण्डकी प्रदेश।",
        m3_tag: "डिल्लीबजार र अछाम", m3_title: "+२ डिल्लीबजार र पञ्चदेवल विनायक-१", m3_desc: "+२ द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ; एस.ई.ई. श्री जल्प्ेश्वरी मा.वि., विनायक, अछाम; पञ्चदेवल विनायक-१।",
        gal_num: "०३ / तस्बिर संग्रह", gal_title: "ग्यालरी र झलकहरू",
        f_all: "सबै", f_inst: "संस्था", f_teach: "शिक्षण", f_port: "तस्बिर",
        g1_tag: "Ab Initio Institute of Law", g1_title: "संस्थापक: हेमराज तिमिल्सैना", g1_desc: "कानुनी शिक्षा र मार्गदर्शन",
        g2_tag: "बी.ए.एल.एल.बी. प्रवेश तयारी", g2_title: "कानुन रोज्नुहोस्। उद्देश्य रोज्नुहोस्।", g2_desc: "Ab Initio Institute of Law — नयाँबजार, पोखरा",
        g3_tag: "कक्षा", g3_title: "Introduction to Law", g3_desc: "हेमराज तिमिल्सैना",
        g4_tag: "मार्गदर्शन", g4_title: "विधिशास्त्र छलफल", g4_desc: "हेमराज तिमिल्सैना",
        g5_tag: "तस्बिर", g5_title: "हेमराज तिमिल्सैना", g5_desc: "बी.ए.एल.एल.बी. • संस्थापक, Ab Initio Institute of Law",
        con_num: "०४ / सम्पर्क", con_title: "सम्पर्क र जिज्ञासा", con_box_title: "प्रत्यक्ष विवरण", con_box_desc: "Ab Initio Institute of Law, बी.ए.एल.एल.बी. र जिज्ञासा।",
        con_temp_lbl: "अस्थायी ठेगाना", con_temp_val: "पोखरा, कास्की, गण्डकी प्रदेश",
        con_perm_lbl: "स्थायी ठेगाना", con_perm_val: "पञ्चदेवल विनायक - १, अछाम, सुदूरपश्चिम",
        con_plus2_lbl: "+२ कलेज", con_plus2_val: "द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ",
        con_phone_lbl: "फोन", con_email_lbl: "इमेल",
        form_title: "सन्देश पठाउनुहोस्", f_name_l: "पूरा नाम", f_name_p: "आफ्नो पूरा नाम",
        f_email_l: "इमेल", f_email_p: "you@example.com", f_subj_l: "विषय",
        f_subj_p: "Ab Initio Institute of Law / बी.ए.एल.एल.बी. / जिज्ञासा", f_msg_l: "सन्देश", f_msg_p: "सन्देश लेख्नुहोस्...",
        f_submit: "सन्देश पठाउनुहोस्", foot_left: "© २०२६ <strong>हेमराज तिमिल्सैना</strong>",
        foot_right: "पोखरा, कास्की (गण्डकी) • पञ्चदेवल विनायक-१, अछाम",
        copied: "कपी भयो", submitted: (name) => `धन्यवाद, <strong>${escapeHtml(name)}</strong>। सन्देश पठाइयो।`
    }
};

const STATIC_ITEM_MAP = {
    hl_temp: { section: "about", kind: "pair", label: "hl_temp_lbl", value: "hl_temp_val" },
    hl_home: { section: "about", kind: "pair", label: "hl_home_lbl", value: "hl_home_val" },
    hero_img: { section: "gallery", kind: "media", title: "brand_name" },
    fact_name: { section: "about", kind: "pair", label: "fact_name_k", value: "fact_name_v" },
    fact_founder: { section: "about", kind: "pair", label: "fact_founder_k", value: "fact_founder_v" },
    fact_ballb: { section: "about", kind: "pair", label: "fact_ballb_k", value: "fact_ballb_v" },
    fact_plus2: { section: "about", kind: "pair", label: "fact_plus2_k", value: "fact_plus2_v" },
    fact_see: { section: "about", kind: "pair", label: "fact_see_k", value: "fact_see_v" },
    pillar_1: { section: "about", kind: "single", title: "pillar_1" },
    pillar_2: { section: "about", kind: "single", title: "pillar_2" },
    pillar_3: { section: "about", kind: "single", title: "pillar_3" },
    pillar_4: { section: "about", kind: "single", title: "pillar_4" },
    pillar_5: { section: "about", kind: "single", title: "pillar_5" },
    m1: { section: "activity", kind: "card", tag: "m1_tag", title: "m1_title", info: "m1_desc" },
    m2: { section: "activity", kind: "card", tag: "m2_tag", title: "m2_title", info: "m2_desc" },
    m3: { section: "activity", kind: "card", tag: "m3_tag", title: "m3_title", info: "m3_desc" },
    g1: { section: "gallery", kind: "card", tag: "g1_tag", title: "g1_title", info: "g1_desc" },
    g2: { section: "gallery", kind: "card", tag: "g2_tag", title: "g2_title", info: "g2_desc" },
    g3: { section: "gallery", kind: "card", tag: "g3_tag", title: "g3_title", info: "g3_desc" },
    g4: { section: "gallery", kind: "card", tag: "g4_tag", title: "g4_title", info: "g4_desc" },
    g5: { section: "gallery", kind: "card", tag: "g5_tag", title: "g5_title", info: "g5_desc" },
    c_temp: { section: "contact", kind: "contact_text", label: "con_temp_lbl", value: "con_temp_val", configField: "tempAddress" },
    c_perm: { section: "contact", kind: "contact_text", label: "con_perm_lbl", value: "con_perm_val", configField: "permAddress" },
    c_plus2: { section: "contact", kind: "contact_text", label: "con_plus2_lbl", value: "con_plus2_val", configField: "plus2College" },
    c_phone: { section: "contact", kind: "contact_field", label: "con_phone_lbl", field: "phone" },
    c_email: { section: "contact", kind: "contact_field", label: "con_email_lbl", field: "email" },
    c_social: { section: "contact", kind: "contact_social" },
};

let activeLang = localStorage.getItem("ab_initio_lang") || "en";
let cmsItems = [];
let siteConfig = {
    contact: {},
    translations: { en: {}, ne: {} },
    hiddenStaticKeys: [],
    staticMediaOverrides: {},
};
let isAdmin = false;
let activeGalleryFilter = "all";

function getDict(lang) {
    return {
        ...DEFAULT_I18N[lang],
        ...(siteConfig.translations?.[lang] || {}),
    };
}

async function parseJsonResponse(res) {
    const contentType = res.headers.get("content-type") || "";
    const rawText = await res.text();
    const data = contentType.includes("application/json") && rawText ? JSON.parse(rawText) : {};
    if (!res.ok) throw new Error(data.error || `Request failed with HTTP ${res.status}.`);
    return data;
}

function toggleSectionEditor(panelId) {
    const panel = document.getElementById(panelId);
    if (!panel || !isAdmin) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
        if (panelId === "adminInquiriesPanel") {
            loadAdminInquiries();
        } else {
            populateSectionForms();
        }
    }
}

function applyContactConfig() {
    const c = siteConfig.contact || {};
    const email = c.email || "hemrajtimilsaina85@gmail.com";
    const phone = c.phone || "+977 9745602895";
    const fb = safeUrl(c.facebookUrl) || "https://www.facebook.com/profile.php?id=61552085494224";
    const tt = safeUrl(c.tiktokUrl) || "https://www.tiktok.com/@htiimilsaina?_r=1&_t=ZS-9Bsf25twWIv";
    const inst = safeUrl(c.instituteUrl) || FB_URL;

    document.querySelectorAll('[data-contact-text="email"]').forEach((el) => { el.textContent = email; });
    document.querySelectorAll('[data-contact-text="phone"]').forEach((el) => { el.textContent = phone; });
    document.querySelectorAll('[data-contact-link="email"]').forEach((el) => { el.href = `mailto:${email}`; });
    document.querySelectorAll('[data-contact-link="phone"]').forEach((el) => { el.href = `tel:${phone.replace(/\s+/g, "")}`; });
    document.querySelectorAll('[data-contact-link="facebook"]').forEach((el) => { el.href = fb; });
    document.querySelectorAll('[data-contact-link="tiktok"]').forEach((el) => { el.href = tt; });
    document.querySelectorAll('[data-contact-link="institute"]').forEach((el) => { el.href = inst; });

    const en = siteConfig.translations?.en || {};
    const ne = siteConfig.translations?.ne || {};
    if (c.tempAddressEn) en.con_temp_val = c.tempAddressEn;
    if (c.tempAddressNe) ne.con_temp_val = c.tempAddressNe;
    if (c.permAddressEn) en.con_perm_val = c.permAddressEn;
    if (c.permAddressNe) ne.con_perm_val = c.permAddressNe;
    if (c.plus2CollegeEn) en.con_plus2_val = c.plus2CollegeEn;
    if (c.plus2CollegeNe) ne.con_plus2_val = c.plus2CollegeNe;
}

function applyAdminVisibility() {
    const topSession = document.getElementById("adminTopSession");
    if (topSession) topSession.hidden = !isAdmin;

    document.querySelectorAll("[data-admin-section]").forEach((el) => {
        el.hidden = !isAdmin;
    });

    if (!isAdmin) {
        document.querySelectorAll(".inline-editor-panel").forEach((panel) => {
            panel.hidden = true;
        });
    } else {
        populateSectionForms();
    }
}

function applyStaticOverridesAndAdminControls() {
    const hidden = new Set(siteConfig.hiddenStaticKeys || []);
    const mediaOverrides = siteConfig.staticMediaOverrides || {};

    document.querySelectorAll("[data-static-key]").forEach((el) => {
        const key = el.getAttribute("data-static-key");
        const isHidden = hidden.has(key);
        el.classList.toggle("static-hidden", isHidden && !isAdmin);
        el.classList.toggle("static-hidden-admin-preview", isHidden && isAdmin);

        const overrideMedia = mediaOverrides[key];
        const safeMediaUrl = safeUrl(overrideMedia?.url);
        if (safeMediaUrl) {
            const existingImg = el.querySelector("img");
            const existingVid = el.querySelector("video");
            if (overrideMedia.mediaType === "video") {
                if (existingImg) existingImg.remove();
                const vid = existingVid || document.createElement("video");
                vid.src = safeMediaUrl;
                vid.muted = true;
                vid.loop = true;
                vid.playsInline = true;
                if (!existingVid) el.prepend(vid);
            } else {
                if (existingVid) existingVid.remove();
                if (existingImg) existingImg.src = safeMediaUrl;
            }
        }

        let bar = el.querySelector(".static-admin-actions");
        if (isAdmin) {
            if (!bar) {
                bar = document.createElement("div");
                bar.className = "item-admin-actions static-admin-actions";
                bar.addEventListener("click", (e) => e.stopPropagation());
                el.appendChild(bar);
            }
            bar.innerHTML = `
                <button type="button" class="btn btn-outline btn-sm" onclick="editStaticItem('${escapeHtml(key)}')"><i class="fas fa-pen"></i> Edit</button>
                ${isHidden
                    ? `<button type="button" class="btn btn-crimson btn-sm" onclick="restoreStaticItem('${escapeHtml(key)}')"><i class="fas fa-eye"></i> Restore</button>`
                    : `<button type="button" class="btn btn-danger btn-sm" onclick="hideStaticItem('${escapeHtml(key)}')"><i class="fas fa-trash"></i> Delete</button>`
                }
            `;
        } else if (bar) {
            bar.remove();
        }
    });

    applyAdminVisibility();
}

function setLanguage(lang) {
    activeLang = lang;
    localStorage.setItem("ab_initio_lang", lang);
    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-ne", lang === "ne");
    document.getElementById("btnEn")?.classList.toggle("active", lang === "en");
    document.getElementById("btnNe")?.classList.toggle("active", lang === "ne");

    applyContactConfig();
    const dict = getDict(lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    applyStaticOverridesAndAdminControls();
    renderCmsItems();
}

function filterGallery(category, button) {
    activeGalleryFilter = category;
    document.querySelectorAll(".filter-tab").forEach((tab) => tab.classList.remove("active"));
    if (button) button.classList.add("active");

    document.querySelectorAll("#galleryGrid .gallery-item, #galleryDynamic .gallery-item").forEach((item) => {
        const match = category === "all" || item.getAttribute("data-category") === category;
        item.classList.toggle("hidden", !match);
    });
}

function openLightbox(card) {
    const img = card.querySelector("img");
    const video = card.querySelector("video");
    const title = card.querySelector("h4")?.textContent || "";
    const desc = card.querySelector("p")?.textContent || "";
    const lbImg = document.getElementById("lightboxImg");
    const lbVid = document.getElementById("lightboxVideo");

    if (video && video.src) {
        lbImg.hidden = true;
        lbVid.src = video.src;
        lbVid.hidden = false;
    } else if (img) {
        lbVid.pause();
        lbVid.hidden = true;
        lbImg.src = img.src;
        lbImg.hidden = false;
    }

    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxDesc").textContent = desc;
    document.getElementById("lightbox").classList.add("open");
}

function closeLightbox(event) {
    if (!event || event.target.id === "lightbox" || event.target.classList.contains("lightbox-close")) {
        document.getElementById("lightboxVideo")?.pause();
        document.getElementById("lightbox")?.classList.remove("open");
    }
}

function copyValue(sourceId, msgId) {
    const sourceEl = document.getElementById(sourceId);
    const msgEl = document.getElementById(msgId);
    if (!sourceEl) return;
    navigator.clipboard.writeText(sourceEl.textContent.trim()).then(() => {
        if (msgEl) {
            msgEl.textContent = getDict(activeLang).copied;
            setTimeout(() => { msgEl.textContent = ""; }, 2200);
        }
    });
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
}

function closeModalOnBackdrop(event, id) {
    if (event.target.id === id) closeModal(id);
}

function populateSectionForms() {
    const c = siteConfig.contact || {};
    const en = { ...DEFAULT_I18N.en, ...(siteConfig.translations?.en || {}) };
    const ne = { ...DEFAULT_I18N.ne, ...(siteConfig.translations?.ne || {}) };

    document.getElementById("cfgAboutTitleEn").value = en.about_title || "";
    document.getElementById("cfgAboutTitleNe").value = ne.about_title || "";
    document.getElementById("cfgAboutLeadEn").value = en.about_lead_title || "";
    document.getElementById("cfgAboutLeadNe").value = ne.about_lead_title || "";
    document.getElementById("cfgBallbEn").value = en.fact_ballb_v || "";
    document.getElementById("cfgBallbNe").value = ne.fact_ballb_v || "";
    document.getElementById("cfgFactPlus2En").value = en.fact_plus2_v || "";
    document.getElementById("cfgFactPlus2Ne").value = ne.fact_plus2_v || "";
    document.getElementById("cfgSeeEn").value = en.fact_see_v || "";
    document.getElementById("cfgSeeNe").value = ne.fact_see_v || "";

    document.getElementById("cfgActTitleEn").value = en.act_title || "";
    document.getElementById("cfgActTitleNe").value = ne.act_title || "";

    document.getElementById("cfgGalTitleEn").value = en.gal_title || "";
    document.getElementById("cfgGalTitleNe").value = ne.gal_title || "";

    document.getElementById("cfgConTitleEn").value = en.con_title || "";
    document.getElementById("cfgConTitleNe").value = ne.con_title || "";
    document.getElementById("cfgEmail").value = c.email || "hemrajtimilsaina85@gmail.com";
    document.getElementById("cfgPhone").value = c.phone || "+977 9745602895";
    document.getElementById("cfgTempEn").value = c.tempAddressEn || en.con_temp_val || "";
    document.getElementById("cfgTempNe").value = c.tempAddressNe || ne.con_temp_val || "";
    document.getElementById("cfgPermEn").value = c.permAddressEn || en.con_perm_val || "";
    document.getElementById("cfgPermNe").value = c.permAddressNe || ne.con_perm_val || "";
    document.getElementById("cfgPlus2En").value = c.plus2CollegeEn || en.con_plus2_val || "";
    document.getElementById("cfgPlus2Ne").value = c.plus2CollegeNe || ne.con_plus2_val || "";
    document.getElementById("cfgFacebook").value = c.facebookUrl || "";
    document.getElementById("cfgTiktok").value = c.tiktokUrl || "";
    document.getElementById("cfgInstituteUrl").value = c.instituteUrl || FB_URL;
}

async function saveSiteConfig(payload) {
    const res = await fetch(apiUrl("/api/config"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });
    const data = await parseJsonResponse(res);
    siteConfig = data.config || siteConfig;
    setLanguage(activeLang);
}

async function hideStaticItem(key) {
    if (!confirm("Hide/delete this built-in item from public view?")) return;
    const nextHidden = [...new Set([...(siteConfig.hiddenStaticKeys || []), key])];
    await saveSiteConfig({ hiddenStaticKeys: nextHidden });
}

async function restoreStaticItem(key) {
    const nextHidden = (siteConfig.hiddenStaticKeys || []).filter((k) => k !== key);
    await saveSiteConfig({ hiddenStaticKeys: nextHidden });
}

async function restoreAllHiddenStatic() {
    await saveSiteConfig({ hiddenStaticKeys: [] });
}

function editStaticItem(key) {
    const meta = STATIC_ITEM_MAP[key];
    if (!meta) return;
    const en = { ...DEFAULT_I18N.en, ...(siteConfig.translations?.en || {}) };
    const ne = { ...DEFAULT_I18N.ne, ...(siteConfig.translations?.ne || {}) };
    const c = siteConfig.contact || {};

    document.getElementById("itemForm").reset();
    document.getElementById("itemId").value = "";
    document.getElementById("staticEditKey").value = key;
    document.getElementById("removeMediaFlag").value = "false";
    document.getElementById("itemMetaRow").style.display = "none";
    document.getElementById("itemLinkGroup").style.display = "none";
    document.getElementById("itemModalTitle").textContent = `Edit ${meta.section.charAt(0).toUpperCase() + meta.section.slice(1)} Item`;

    if (meta.kind === "contact_field") {
        const currentVal = c[meta.field] || (meta.field === "email" ? "hemrajtimilsaina85@gmail.com" : "+977 9745602895");
        document.getElementById("itemTitleEn").value = currentVal;
        document.getElementById("itemTitleNe").value = currentVal;
        document.getElementById("itemTagRow").style.display = "none";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "none";
    } else if (meta.kind === "contact_social") {
        document.getElementById("itemTitleEn").value = c.facebookUrl || "";
        document.getElementById("itemTitleNe").value = c.tiktokUrl || "";
        document.getElementById("itemTagRow").style.display = "none";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "none";
        document.getElementById("itemLinkGroup").style.display = "";
        document.getElementById("itemLinkUrl").value = c.instituteUrl || FB_URL;
    } else if (meta.kind === "contact_text") {
        document.getElementById("itemTagRow").style.display = "";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "none";
        document.getElementById("itemTagEn").value = en[meta.label] || "";
        document.getElementById("itemTagNe").value = ne[meta.label] || "";
        document.getElementById("itemTitleEn").value = c[`${meta.configField}En`] || en[meta.value] || "";
        document.getElementById("itemTitleNe").value = c[`${meta.configField}Ne`] || ne[meta.value] || "";
    } else if (meta.kind === "pair") {
        document.getElementById("itemTagRow").style.display = "";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "none";
        document.getElementById("itemTagEn").value = en[meta.label] || "";
        document.getElementById("itemTagNe").value = ne[meta.label] || "";
        document.getElementById("itemTitleEn").value = en[meta.value] || "";
        document.getElementById("itemTitleNe").value = ne[meta.value] || "";
    } else if (meta.kind === "single") {
        document.getElementById("itemTagRow").style.display = "none";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "none";
        document.getElementById("itemTitleEn").value = en[meta.title] || "";
        document.getElementById("itemTitleNe").value = ne[meta.title] || "";
    } else if (meta.kind === "media") {
        document.getElementById("itemTagRow").style.display = "none";
        document.getElementById("itemInfoRow").style.display = "none";
        document.getElementById("itemMediaGroup").style.display = "";
        document.getElementById("itemTitleEn").value = en[meta.title] || "";
        document.getElementById("itemTitleNe").value = ne[meta.title] || "";
    } else {
        document.getElementById("itemTagRow").style.display = "";
        document.getElementById("itemInfoRow").style.display = "";
        document.getElementById("itemMediaGroup").style.display = "";
        document.getElementById("itemTitleEn").value = en[meta.title] || "";
        document.getElementById("itemTitleNe").value = ne[meta.title] || "";
        document.getElementById("itemTagEn").value = en[meta.tag] || "";
        document.getElementById("itemTagNe").value = ne[meta.tag] || "";
        document.getElementById("itemInfoEn").value = en[meta.info] || "";
        document.getElementById("itemInfoNe").value = ne[meta.info] || "";
    }

    document.getElementById("currentMediaPreview").hidden = true;
    document.getElementById("itemFormError").hidden = true;
    openModal("itemModal");
}

async function loadAdminInquiries() {
    const box = document.getElementById("adminInquiriesBox");
    if (!isAdmin || !box) return;
    box.innerHTML = `<p class="contact-lead">Loading messages...</p>`;
    try {
        const res = await fetch(apiUrl("/api/inquiries"), { credentials: "include" });
        const data = await parseJsonResponse(res);
        const list = Array.isArray(data.inquiries) ? data.inquiries : [];
        if (!list.length) {
            box.innerHTML = `<p class="contact-lead">No visitor messages yet.</p>`;
            return;
        }
        box.innerHTML = list.map((msg) => `
            <article class="dynamic-about-item">
                <span class="tag">${escapeHtml(msg.subject || "Inquiry")}</span>
                <h4>${escapeHtml(msg.name || "Visitor")} — ${escapeHtml(msg.email || "")}</h4>
                <p>${escapeHtml(msg.message || "")}</p>
                <div class="item-admin-actions">
                    <button type="button" class="btn btn-danger btn-sm" onclick="deleteInquiry('${escapeHtml(msg._id)}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </article>
        `).join("");
    } catch (err) {
        box.innerHTML = `<p class="form-note">${escapeHtml(err.message)}</p>`;
    }
}

async function deleteInquiry(id) {
    if (!confirm("Delete this visitor message?")) return;
    const res = await fetch(apiUrl(`/api/inquiries/${id}`), {
        method: "DELETE",
        credentials: "include",
    });
    await parseJsonResponse(res);
    await loadAdminInquiries();
}

async function checkAdminSession() {
    try {
        const res = await fetch(apiUrl("/api/auth/me"), { credentials: "include" });
        const data = await parseJsonResponse(res);
        isAdmin = Boolean(data.authenticated);
        if (isAdmin && data.admin) {
            document.getElementById("adminIdentity").textContent = `Admin: ${data.admin.name || data.admin.id}`;
        }
        applyStaticOverridesAndAdminControls();
        renderCmsItems();
        if (isAdmin) loadAdminInquiries();
    } catch (err) {
        console.error("Auth check failed:", err.message);
    }
}

async function loadSiteConfig() {
    try {
        const res = await fetch(apiUrl("/api/config"), { credentials: "include" });
        const data = await parseJsonResponse(res);
        if (data.config) siteConfig = data.config;
        setLanguage(activeLang);
    } catch (err) {
        console.error("Failed to fetch site config:", err.message);
    }
}

async function loadCmsItems() {
    try {
        const res = await fetch(apiUrl("/api/items"), { credentials: "include" });
        const data = await parseJsonResponse(res);
        cmsItems = Array.isArray(data.items) ? data.items : [];
        renderCmsItems();
    } catch (err) {
        console.error("Failed to fetch items:", err.message);
    }
}

function adminButtonsHtml(id) {
    if (!isAdmin) return "";
    const safeId = escapeHtml(id);
    return `
        <div class="item-admin-actions" onclick="event.stopPropagation()">
            <button type="button" class="btn btn-outline btn-sm" onclick="editItem('${safeId}')"><i class="fas fa-pen"></i> Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteItem('${safeId}')"><i class="fas fa-trash"></i> Delete</button>
        </div>
    `;
}

function mediaEmbedHtml(item) {
    const mediaUrl = safeUrl(item.mediaUrl);
    if (!mediaUrl || item.mediaType === "none") return "";
    if (item.mediaType === "video") {
        return `<div class="item-media-embed"><video src="${escapeHtml(mediaUrl)}" controls playsinline></video></div>`;
    }
    return `<div class="item-media-embed"><img src="${escapeHtml(mediaUrl)}" alt="${escapeHtml(item.titleEn)}"></div>`;
}

function renderCmsItems() {
    const isNe = activeLang === "ne";

    const aboutBox = document.getElementById("aboutDynamic");
    if (aboutBox) {
        aboutBox.innerHTML = cmsItems.filter((i) => i.section === "about").map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const linkUrl = safeUrl(item.linkUrl);
            const link = linkUrl ? `<a href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link"><i class="fas fa-arrow-up-right-from-square"></i> ${isNe ? "लिङ्क खोल्नुहोस्" : "Open Link"}</a>` : "";
            return `<article class="dynamic-about-item">${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : ""}<h4>${escapeHtml(title)}</h4>${info ? `<p>${escapeHtml(info)}</p>` : ""}${link}${mediaEmbedHtml(item)}${adminButtonsHtml(item._id)}</article>`;
        }).join("");
    }

    const actBox = document.getElementById("activityDynamic");
    if (actBox) {
        actBox.innerHTML = cmsItems.filter((i) => i.section === "activity").map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const linkUrl = safeUrl(item.linkUrl);
            const link = linkUrl ? `<a href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link">${isNe ? "लिङ्क" : "Link"} <i class="fas fa-arrow-up-right-from-square"></i></a>` : "";
            return `<article class="milestone-card"><div class="milestone-meta">${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : "<span></span>"}${link}</div><h3>${escapeHtml(title)}</h3>${info ? `<p>${escapeHtml(info)}</p>` : ""}${mediaEmbedHtml(item)}${adminButtonsHtml(item._id)}</article>`;
        }).join("");
    }

    const galBox = document.getElementById("galleryDynamic");
    if (galBox) {
        galBox.innerHTML = cmsItems.filter((i) => i.section === "gallery").map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const hiddenClass = (activeGalleryFilter !== "all" && item.category !== activeGalleryFilter) ? "hidden" : "";
            const mediaUrl = safeUrl(item.mediaUrl);
            const media = item.mediaType === "video" && mediaUrl
                ? `<video src="${escapeHtml(mediaUrl)}" muted loop playsinline></video>`
                : `<img src="${escapeHtml(mediaUrl || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80")}" alt="${escapeHtml(title)}">`;
            return `<figure class="gallery-item ${hiddenClass}" data-category="${escapeHtml(item.category)}" onclick="openLightbox(this)">${adminButtonsHtml(item._id)}${media}<figcaption class="gallery-caption">${tag ? `<span>${escapeHtml(tag)}</span>` : ""}<h4>${escapeHtml(title)}</h4>${info ? `<p>${escapeHtml(info)}</p>` : ""}</figcaption></figure>`;
        }).join("");
    }
}

function openItemModal(defaultSection = "about") {
    document.getElementById("itemForm").reset();
    document.getElementById("itemId").value = "";
    document.getElementById("staticEditKey").value = "";
    document.getElementById("removeMediaFlag").value = "false";
    document.getElementById("itemMetaRow").style.display = "";
    document.getElementById("itemTagRow").style.display = "";
    document.getElementById("itemInfoRow").style.display = "";
    document.getElementById("itemLinkGroup").style.display = "";
    document.getElementById("itemMediaGroup").style.display = "";
    document.getElementById("itemSection").value = defaultSection;
    document.getElementById("itemModalTitle").textContent = `Add ${defaultSection.charAt(0).toUpperCase() + defaultSection.slice(1)} Item`;
    document.getElementById("currentMediaPreview").hidden = true;
    document.getElementById("itemFormError").hidden = true;
    openModal("itemModal");
}

function editItem(id) {
    const item = cmsItems.find((i) => i._id === id);
    if (!item) return;

    document.getElementById("itemId").value = item._id;
    document.getElementById("staticEditKey").value = "";
    document.getElementById("removeMediaFlag").value = "false";
    document.getElementById("itemMetaRow").style.display = "";
    document.getElementById("itemTagRow").style.display = "";
    document.getElementById("itemInfoRow").style.display = "";
    document.getElementById("itemLinkGroup").style.display = "";
    document.getElementById("itemMediaGroup").style.display = "";
    document.getElementById("itemSection").value = item.section || "about";
    document.getElementById("itemCategory").value = item.category || "general";
    document.getElementById("itemOrder").value = item.order ?? 0;
    document.getElementById("itemTitleEn").value = item.titleEn || "";
    document.getElementById("itemTitleNe").value = item.titleNe || "";
    document.getElementById("itemTagEn").value = item.tagEn || "";
    document.getElementById("itemTagNe").value = item.tagNe || "";
    document.getElementById("itemInfoEn").value = item.infoEn || "";
    document.getElementById("itemInfoNe").value = item.infoNe || "";
    document.getElementById("itemLinkUrl").value = item.linkUrl || "";
    document.getElementById("itemMedia").value = "";
    document.getElementById("itemFormError").hidden = true;
    document.getElementById("itemModalTitle").textContent = "Edit Item";

    const preview = document.getElementById("currentMediaPreview");
    const mediaUrl = safeUrl(item.mediaUrl);
    if (mediaUrl && item.mediaType !== "none") {
        const tag = item.mediaType === "video" ? `<video src="${escapeHtml(mediaUrl)}" controls></video>` : `<img src="${escapeHtml(mediaUrl)}" alt="Current media">`;
        preview.innerHTML = `${tag}<button type="button" class="btn btn-danger btn-sm" onclick="markRemoveMedia()"><i class="fas fa-times"></i> Remove Current Media</button>`;
        preview.hidden = false;
    } else {
        preview.hidden = true;
    }
    openModal("itemModal");
}

function markRemoveMedia() {
    document.getElementById("removeMediaFlag").value = "true";
    document.getElementById("currentMediaPreview").innerHTML = `<span style="color:#991B1B;font-size:0.84rem;font-weight:600;">Current media will be removed on save.</span>`;
}

async function deleteItem(id) {
    if (!confirm("Delete this item permanently from MongoDB and Cloudinary?")) return;
    const res = await fetch(apiUrl(`/api/items/${id}`), { method: "DELETE", credentials: "include" });
    await parseJsonResponse(res);
    cmsItems = cmsItems.filter((i) => i._id !== id);
    renderCmsItems();
}

async function adminLogout() {
    try {
        await fetch(apiUrl("/api/auth/logout"), { method: "POST", credentials: "include" });
    } catch (err) {
        console.error("Logout request failed:", err.message);
    }
    isAdmin = false;
    applyStaticOverridesAndAdminControls();
    renderCmsItems();
}

function initApp() {
    const dashboardToggle = document.getElementById("dashboardToggle");
    const dashboardDrawer = document.getElementById("dashboardDrawer");
    const navLinks = document.querySelectorAll(".dashboard-drawer .nav-link");
    const sections = document.querySelectorAll("section[id]");
    const progressBar = document.getElementById("readingProgress");

    function closeDashboard() {
        dashboardDrawer?.classList.remove("open");
        dashboardToggle?.setAttribute("aria-expanded", "false");
    }

    if (dashboardToggle && dashboardDrawer) {
        dashboardToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = dashboardDrawer.classList.toggle("open");
            dashboardToggle.setAttribute("aria-expanded", String(isOpen));
        });
        document.addEventListener("click", (e) => {
            if (!dashboardDrawer.contains(e.target) && !dashboardToggle.contains(e.target)) closeDashboard();
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href?.startsWith("#")) return;
            const target = document.getElementById(href.slice(1));
            closeDashboard();
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector(".navbar")?.offsetHeight || 66;
                window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 4), behavior: "smooth" });
            }
        });
    });

    function onScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && docHeight > 0) progressBar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
        const currentPos = scrollTop + 100;
        sections.forEach((sec) => {
            const id = sec.getAttribute("id");
            if (currentPos >= sec.offsetTop && currentPos < sec.offsetTop + sec.offsetHeight) {
                navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
            }
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.getElementById("inquiryForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formNote = document.getElementById("formNote");
        const btn = document.getElementById("inquirySubmitBtn");
        const payload = {
            name: document.getElementById("senderName").value.trim(),
            email: document.getElementById("senderEmail").value.trim(),
            subject: document.getElementById("senderSubject").value.trim(),
            message: document.getElementById("senderMessage").value.trim(),
        };
        if (btn) btn.disabled = true;
        formNote.textContent = "Sending...";
        try {
            const res = await fetch(apiUrl("/api/inquiries"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            await parseJsonResponse(res);
            formNote.innerHTML = getDict(activeLang).submitted(payload.name);
            e.target.reset();
            if (isAdmin) await loadAdminInquiries();
        } catch (err) {
            formNote.textContent = err.message;
        } finally {
            if (btn) btn.disabled = false;
        }
    });

    if (window.location.hash === "#admin" || new URLSearchParams(window.location.search).get("admin") === "1") {
        openModal("loginModal");
    }

    document.addEventListener("keydown", (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a" && !isAdmin) {
            e.preventDefault();
            openModal("loginModal");
        }
        if (e.key === "Escape") {
            closeDashboard();
            closeLightbox();
            closeModal("loginModal");
            closeModal("itemModal");
        }
    });

    let clickCount = 0;
    let clickTimer = null;
    document.getElementById("adminFooterTrigger")?.addEventListener("click", () => {
        clickCount++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clickCount = 0; }, 700);
        if (clickCount >= 3 && !isAdmin) {
            clickCount = 0;
            openModal("loginModal");
        }
    });

    document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("loginError");
        const btn = document.getElementById("loginSubmitBtn");
        errBox.hidden = true;
        btn.disabled = true;
        try {
            const res = await fetch(apiUrl("/api/auth/login"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    adminId: document.getElementById("loginAdminId").value.trim(),
                    password: document.getElementById("loginPassword").value,
                }),
            });
            const data = await parseJsonResponse(res);
            isAdmin = true;
            e.target.reset();
            closeModal("loginModal");
            document.getElementById("adminIdentity").textContent = `Admin: ${data.admin?.name || data.admin?.id || "Admin"}`;
            applyStaticOverridesAndAdminControls();
            renderCmsItems();
            loadAdminInquiries();
        } catch (err) {
            errBox.textContent = err.message;
            errBox.hidden = false;
        } finally {
            btn.disabled = false;
        }
    });

    document.getElementById("aboutConfigForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("aboutConfigStatus");
        statusEl.textContent = "Saving...";
        try {
            await saveSiteConfig({
                translations: {
                    en: {
                        about_title: document.getElementById("cfgAboutTitleEn").value.trim(),
                        about_lead_title: document.getElementById("cfgAboutLeadEn").value.trim(),
                        fact_ballb_v: document.getElementById("cfgBallbEn").value.trim(),
                        fact_plus2_v: document.getElementById("cfgFactPlus2En").value.trim(),
                        fact_see_v: document.getElementById("cfgSeeEn").value.trim(),
                    },
                    ne: {
                        about_title: document.getElementById("cfgAboutTitleNe").value.trim(),
                        about_lead_title: document.getElementById("cfgAboutLeadNe").value.trim(),
                        fact_ballb_v: document.getElementById("cfgBallbNe").value.trim(),
                        fact_plus2_v: document.getElementById("cfgFactPlus2Ne").value.trim(),
                        fact_see_v: document.getElementById("cfgSeeNe").value.trim(),
                    },
                },
            });
            statusEl.textContent = "Saved About details.";
        } catch (err) {
            statusEl.textContent = err.message;
        }
    });

    document.getElementById("activityConfigForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("activityConfigStatus");
        statusEl.textContent = "Saving...";
        try {
            await saveSiteConfig({
                translations: {
                    en: { act_title: document.getElementById("cfgActTitleEn").value.trim() },
                    ne: { act_title: document.getElementById("cfgActTitleNe").value.trim() },
                },
            });
            statusEl.textContent = "Saved Activity title.";
        } catch (err) {
            statusEl.textContent = err.message;
        }
    });

    document.getElementById("galleryConfigForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("galleryConfigStatus");
        statusEl.textContent = "Saving...";
        try {
            await saveSiteConfig({
                translations: {
                    en: { gal_title: document.getElementById("cfgGalTitleEn").value.trim() },
                    ne: { gal_title: document.getElementById("cfgGalTitleNe").value.trim() },
                },
            });
            statusEl.textContent = "Saved Gallery title.";
        } catch (err) {
            statusEl.textContent = err.message;
        }
    });

    document.getElementById("contactConfigForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById("contactConfigStatus");
        statusEl.textContent = "Saving...";
        try {
            await saveSiteConfig({
                contact: {
                    email: document.getElementById("cfgEmail").value.trim(),
                    phone: document.getElementById("cfgPhone").value.trim(),
                    tempAddressEn: document.getElementById("cfgTempEn").value.trim(),
                    tempAddressNe: document.getElementById("cfgTempNe").value.trim(),
                    permAddressEn: document.getElementById("cfgPermEn").value.trim(),
                    permAddressNe: document.getElementById("cfgPermNe").value.trim(),
                    plus2CollegeEn: document.getElementById("cfgPlus2En").value.trim(),
                    plus2CollegeNe: document.getElementById("cfgPlus2Ne").value.trim(),
                    facebookUrl: document.getElementById("cfgFacebook").value.trim(),
                    tiktokUrl: document.getElementById("cfgTiktok").value.trim(),
                    instituteUrl: document.getElementById("cfgInstituteUrl").value.trim(),
                },
                translations: {
                    en: { con_title: document.getElementById("cfgConTitleEn").value.trim() },
                    ne: { con_title: document.getElementById("cfgConTitleNe").value.trim() },
                },
            });
            statusEl.textContent = "Saved Contact details.";
        } catch (err) {
            statusEl.textContent = err.message;
        }
    });

    document.getElementById("itemForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("itemFormError");
        const saveBtn = document.getElementById("itemSaveBtn");
        errBox.hidden = true;
        saveBtn.disabled = true;
        saveBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Saving...`;

        const id = document.getElementById("itemId").value;
        const staticKey = document.getElementById("staticEditKey").value;
        const titleEn = document.getElementById("itemTitleEn").value.trim();
        const titleNe = document.getElementById("itemTitleNe").value.trim();
        const tagEn = document.getElementById("itemTagEn").value.trim();
        const tagNe = document.getElementById("itemTagNe").value.trim();
        const infoEn = document.getElementById("itemInfoEn").value.trim();
        const infoNe = document.getElementById("itemInfoNe").value.trim();
        const mediaFile = document.getElementById("itemMedia").files[0];

        try {
            if (staticKey) {
                const meta = STATIC_ITEM_MAP[staticKey];
                if (meta.kind === "contact_field") {
                    await saveSiteConfig({ contact: { [meta.field]: titleEn } });
                } else if (meta.kind === "contact_social") {
                    await saveSiteConfig({
                        contact: {
                            facebookUrl: titleEn,
                            tiktokUrl: titleNe,
                            instituteUrl: document.getElementById("itemLinkUrl").value.trim(),
                        },
                    });
                } else if (meta.kind === "contact_text") {
                    await saveSiteConfig({
                        contact: {
                            [`${meta.configField}En`]: titleEn,
                            [`${meta.configField}Ne`]: titleNe,
                        },
                        translations: {
                            en: { [meta.label]: tagEn, [meta.value]: titleEn },
                            ne: { [meta.label]: tagNe, [meta.value]: titleNe },
                        },
                    });
                } else if (meta.kind === "pair") {
                    await saveSiteConfig({
                        translations: {
                            en: { [meta.label]: tagEn, [meta.value]: titleEn },
                            ne: { [meta.label]: tagNe, [meta.value]: titleNe },
                        },
                    });
                } else if (meta.kind === "single" || meta.kind === "media") {
                    await saveSiteConfig({
                        translations: {
                            en: { [meta.title]: titleEn },
                            ne: { [meta.title]: titleNe },
                        },
                    });
                } else {
                    await saveSiteConfig({
                        translations: {
                            en: { [meta.title]: titleEn, [meta.tag]: tagEn, [meta.info]: infoEn },
                            ne: { [meta.title]: titleNe, [meta.tag]: tagNe, [meta.info]: infoNe },
                        },
                    });
                }

                if (mediaFile) {
                    const fd = new FormData();
                    fd.append("media", mediaFile);
                    const upRes = await fetch(apiUrl(`/api/config/static-media/${staticKey}`), {
                        method: "POST",
                        credentials: "include",
                        body: fd,
                    });
                    const upData = await parseJsonResponse(upRes);
                    siteConfig = upData.config || siteConfig;
                    setLanguage(activeLang);
                }
            } else {
                const formData = new FormData();
                formData.append("section", document.getElementById("itemSection").value);
                formData.append("category", document.getElementById("itemCategory").value);
                formData.append("order", document.getElementById("itemOrder").value || "0");
                formData.append("titleEn", titleEn);
                formData.append("titleNe", titleNe);
                formData.append("tagEn", tagEn);
                formData.append("tagNe", tagNe);
                formData.append("infoEn", infoEn);
                formData.append("infoNe", infoNe);
                formData.append("linkUrl", document.getElementById("itemLinkUrl").value.trim());
                formData.append("removeMedia", document.getElementById("removeMediaFlag").value);
                if (mediaFile) formData.append("media", mediaFile);

                const res = await fetch(apiUrl(id ? `/api/items/${id}` : "/api/items"), {
                    method: id ? "PUT" : "POST",
                    credentials: "include",
                    body: formData,
                });
                await parseJsonResponse(res);
                await loadCmsItems();
            }
            closeModal("itemModal");
        } catch (err) {
            errBox.textContent = err.message;
            errBox.hidden = false;
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = `<i class="fas fa-save"></i> Save Changes`;
        }
    });

    setLanguage(activeLang);
    Promise.allSettled([loadSiteConfig(), checkAdminSession(), loadCmsItems()]);
}

document.addEventListener("DOMContentLoaded", initApp);
