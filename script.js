/* ==========================================================================
   Bilingual Translation (EN / Nepali), Collapsible Dashboard,
   Hidden Admin Auth (Render Env) & MongoDB/Cloudinary CRUD
   ========================================================================== */

const FB_URL = "https://www.facebook.com/people/Ab-Initio-Institute-of-Law/61575636467426/";
const API_BASE = (window.API_BASE || "https://hemrajtimilsainabackend.onrender.com").replace(/\/$/, "");
const apiUrl = (path) => `${API_BASE}${path}`;

const i18n = {
    en: {
        ribbon_temp: "Pokhara, Kaski, Gandaki",
        brand_name: "Hemraj Timalsaina",
        brand_sub: "Ab Initio Institute of Law • BA.LL.B.",
        nav_home: "Home",
        nav_about: "About",
        nav_activity: "Activity",
        nav_gallery: "Gallery",
        nav_contact: "Contact",
        hero_kicker: "Founder, Ab Initio Institute of Law • BA.LL.B.",
        hero_title: "Legal Clarity & Mentorship,<br><span>Hemraj Timalsaina</span>",
        hero_desc: `Founder of <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> and <strong>BA.LL.B.</strong> scholar at <strong>Gandaki University</strong>.`,
        hero_btn_about: "About & Education",
        hl_temp_lbl: "Temporary",
        hl_temp_val: "Pokhara, Kaski, Gandaki",
        hl_home_lbl: "Permanent",
        hl_home_val: "Panchadewal Binayak-1, Achham",
        about_num: "01 / Profile & Education",
        about_title: "Academic Path & Addresses",
        about_lead_title: "Legal Foundation & Roots",
        fact_name_k: "Name",
        fact_name_v: "Hemraj Timalsaina",
        fact_founder_k: "Founder",
        fact_founder_v: "Ab Initio Institute of Law",
        fact_ballb_k: "BA.LL.B.",
        fact_ballb_v: "Gandaki University",
        fact_plus2_k: "+2 in Law",
        fact_plus2_v: "The Times International College, Dillibazar, Kathmandu",
        fact_see_k: "SEE",
        fact_see_v: "Shree Jalpeshwory Secondary School, Binayak, Achham",
        pillars_title: "Focus Areas",
        pillar_1: "Ab Initio Institute of Law Leadership",
        pillar_2: "Constitutional & Legal Concepts",
        pillar_3: "Case Analysis & Legal Reasoning",
        pillar_4: "Law Aspirant Mentorship",
        pillar_5: "Civic & Local Governance",
        act_num: "02 / Initiatives & Journey",
        act_title: "Activities & Milestones",
        m1_tag: "Founder",
        m1_link: "Ab Initio Institute of Law",
        m1_title: "Ab Initio Institute of Law",
        m1_desc: "Structured legal teaching, core concepts, and student guidance.",
        m2_tag: "BA.LL.B. • Pokhara",
        m2_title: "Gandaki University • Pokhara, Kaski",
        m2_desc: "Reading BA.LL.B. at Gandaki University; temporarily in Pokhara, Kaski, Gandaki Province.",
        m3_tag: "Dillibazar & Achham",
        m3_title: "+2 Dillibazar & Panchadewal Binayak-1",
        m3_desc: "+2 at The Times International College, Dillibazar, Kathmandu; SEE at Shree Jalpeshwory SS, Binayak, Achham; rooted in Panchadewal Binayak - 1.",
        gal_num: "03 / Archive",
        gal_title: "Gallery & Moments",
        f_all: "All",
        f_inst: "Institute",
        f_teach: "Teaching",
        f_port: "Portrait",
        g1_tag: "Ab Initio Institute of Law",
        g1_title: "Founded by Hemraj Timalsaina",
        g1_desc: "Legal Education & Mentorship",
        g2_tag: "Classroom",
        g2_title: "Introduction to Law",
        g2_desc: "Hemraj Timalsaina",
        g3_tag: "Mentorship",
        g3_title: "Jurisprudence Discussion",
        g3_desc: "Hemraj Timalsaina",
        g4_tag: "Portrait",
        g4_title: "Hemraj Timalsaina",
        g4_desc: "BA.LL.B. • Founder, Ab Initio Institute of Law",
        con_num: "04 / Contact",
        con_title: "Connect & Inquire",
        con_box_title: "Direct Details",
        con_box_desc: "Ab Initio Institute of Law, BA.LL.B. & inquiries.",
        con_temp_lbl: "Temporary Address",
        con_temp_val: "Pokhara, Kaski, Gandaki Province",
        con_perm_lbl: "Permanent Address",
        con_perm_val: "Panchadewal Binayak - 1, Achham, Sudurpashchim",
        con_plus2_lbl: "+2 College",
        con_plus2_val: "The Times International College, Dillibazar, Kathmandu",
        con_phone_lbl: "Phone",
        con_email_lbl: "Email",
        form_title: "Send an Inquiry",
        f_name_l: "Full Name",
        f_name_p: "Your full name",
        f_email_l: "Email Address",
        f_email_p: "you@example.com",
        f_subj_l: "Topic",
        f_subj_p: "Ab Initio Institute of Law / BA.LL.B. / Inquiry",
        f_msg_l: "Message",
        f_msg_p: "Write your message...",
        f_submit: "Send Message",
        foot_left: "© 2026 <strong>Hemraj Timalsaina</strong>",
        foot_right: "Pokhara, Kaski (Gandaki) • Panchadewal Binayak-1, Achham",
        copied: "Copied",
        submitted: (name) => `Thank you, <strong>${name}</strong>. Message noted.`
    },
    ne: {
        ribbon_temp: "पोखरा, कास्की, गण्डकी",
        brand_name: "हेमराज तिमिल्सैना",
        brand_sub: "Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        nav_home: "गृहपृष्ठ",
        nav_about: "परिचय",
        nav_activity: "गतिविधि",
        nav_gallery: "ग्यालरी",
        nav_contact: "सम्पर्क",
        hero_kicker: "संस्थापक, Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        hero_title: "कानुनी स्पष्टता र मार्गदर्शन,<br><span>हेमराज तिमिल्सैना</span>",
        hero_desc: `<a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> का संस्थापक तथा <strong>गण्डकी विश्वविद्यालय</strong>मा <strong>बी.ए.एल.एल.बी.</strong> अध्ययनरत।`,
        hero_btn_about: "परिचय र शिक्षा",
        hl_temp_lbl: "अस्थायी",
        hl_temp_val: "पोखरा, कास्की, गण्डकी",
        hl_home_lbl: "स्थायी",
        hl_home_val: "पञ्चदेवल विनायक-१, अछाम",
        about_num: "०१ / परिचय र शिक्षा",
        about_title: "शैक्षिक यात्रा र ठेगानाहरू",
        about_lead_title: "कानुनी आधार र पृष्ठभूमि",
        fact_name_k: "नाम",
        fact_name_v: "हेमराज तिमिल्सैना",
        fact_founder_k: "संस्थापक",
        fact_founder_v: "Ab Initio Institute of Law",
        fact_ballb_k: "बी.ए.एल.एल.बी.",
        fact_ballb_v: "गण्डकी विश्वविद्यालय",
        fact_plus2_k: "कानुनमा +२",
        fact_plus2_v: "द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ",
        fact_see_k: "एस.ई.ई.",
        fact_see_v: "श्री जल्प्ेश्वरी माध्यमिक विद्यालय, विनायक, अछाम",
        pillars_title: "मुख्य क्षेत्रहरू",
        pillar_1: "Ab Initio Institute of Law नेतृत्व",
        pillar_2: "संवैधानिक र कानुनी अवधारणा",
        pillar_3: "नजिर विश्लेषण र कानुनी तर्क",
        pillar_4: "कानुन विद्यार्थी मार्गदर्शन",
        pillar_5: "नागरिक र स्थानीय शासन",
        act_num: "०२ / गतिविधि र यात्रा",
        act_title: "गतिविधि र उपलब्धिहरू",
        m1_tag: "संस्थापक",
        m1_link: "Ab Initio Institute of Law",
        m1_title: "Ab Initio Institute of Law",
        m1_desc: "व्यवस्थित कानुनी शिक्षण, मूल अवधारणा र विद्यार्थी मार्गदर्शन।",
        m2_tag: "बी.ए.एल.एल.बी. • पोखरा",
        m2_title: "गण्डकी विश्वविद्यालय • पोखरा, कास्की",
        m2_desc: "गण्डकी विश्वविद्यालयमा बी.ए.एल.एल.बी.; अस्थायी रूपमा पोखरा, कास्की, गण्डकी प्रदेश।",
        m3_tag: "डिल्लीबजार र अछाम",
        m3_title: "+२ डिल्लीबजार र पञ्चदेवल विनायक-१",
        m3_desc: "द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँबाट +२; श्री जल्प्ेश्वरी मा.वि., विनायक, अछामबाट एस.ई.ई.; पञ्चदेवल विनायक-१ सँग जोडिएको।",
        gal_num: "०३ / तस्बिर संग्रह",
        gal_title: "ग्यालरी र झलकहरू",
        f_all: "सबै",
        f_inst: "संस्था",
        f_teach: "शिक्षण",
        f_port: "तस्बिर",
        g1_tag: "Ab Initio Institute of Law",
        g1_title: "संस्थापक: हेमराज तिमिल्सैना",
        g1_desc: "कानुनी शिक्षा र मार्गदर्शन",
        g2_tag: "कक्षा",
        g2_title: "Introduction to Law",
        g2_desc: "हेमराज तिमिल्सैना",
        g3_tag: "मार्गदर्शन",
        g3_title: "विधिशास्त्र छलफल",
        g3_desc: "हेमराज तिमिल्सैना",
        g4_tag: "तस्बिर",
        g4_title: "हेमराज तिमिल्सैना",
        g4_desc: "बी.ए.एल.एल.बी. • संस्थापक, Ab Initio Institute of Law",
        con_num: "०४ / सम्पर्क",
        con_title: "सम्पर्क र जिज्ञासा",
        con_box_title: "प्रत्यक्ष विवरण",
        con_box_desc: "Ab Initio Institute of Law, बी.ए.एल.एल.बी. र जिज्ञासा।",
        con_temp_lbl: "अस्थायी ठेगाना",
        con_temp_val: "पोखरा, कास्की, गण्डकी प्रदेश",
        con_perm_lbl: "स्थायी ठेगाना",
        con_perm_val: "पञ्चदेवल विनायक - १, अछाम, सुदूरपश्चिम",
        con_plus2_lbl: "+२ कलेज",
        con_plus2_val: "द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ",
        con_phone_lbl: "फोन",
        con_email_lbl: "इमेल",
        form_title: "सन्देश पठाउनुहोस्",
        f_name_l: "पूरा नाम",
        f_name_p: "आफ्नो पूरा नाम",
        f_email_l: "इमेल",
        f_email_p: "you@example.com",
        f_subj_l: "विषय",
        f_subj_p: "Ab Initio Institute of Law / बी.ए.एल.एल.बी. / जिज्ञासा",
        f_msg_l: "सन्देश",
        f_msg_p: "सन्देश लेख्नुहोस्...",
        f_submit: "सन्देश पठाउनुहोस्",
        foot_left: "© २०२६ <strong>हेमराज तिमिल्सैना</strong>",
        foot_right: "पोखरा, कास्की (गण्डकी) • पञ्चदेवल विनायक-१, अछाम",
        copied: "कपी भयो",
        submitted: (name) => `धन्यवाद, <strong>${name}</strong>। सन्देश दर्ता भयो।`
    }
};

let activeLang = localStorage.getItem("ab_initio_lang") || "en";
let cmsItems = [];
let isAdmin = false;
let activeGalleryFilter = "all";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;"); // or "&#x27;" / "&apos;" (HTML5)
}

async function parseJsonResponse(res) {
    const contentType = res.headers.get("content-type") || "";
    const rawText = await res.text();
    let data = {};

    if (contentType.includes("application/json")) {
        data = rawText ? JSON.parse(rawText) : {};
    } else {
        const snippet = rawText.replace(/\s+/g, " ").trim().slice(0, 120);
        throw new Error(
            `Expected JSON (HTTP ${res.status}), got ${contentType || "non-JSON"}: ${snippet || "empty body"}`
        );
    }

    if (!res.ok) {
        throw new Error(data.error || `Request failed with HTTP ${res.status}.`);
    }

    return data;
}

function setLanguage(lang) {
    activeLang = lang;
    localStorage.setItem("ab_initio_lang", lang);

    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-ne", lang === "ne");
    document.getElementById("btnEn")?.classList.toggle("active", lang === "en");
    document.getElementById("btnNe")?.classList.toggle("active", lang === "ne");

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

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
        const lbVid = document.getElementById("lightboxVideo");
        if (lbVid) lbVid.pause();
        document.getElementById("lightbox").classList.remove("open");
    }
}

function copyValue(sourceId, msgId) {
    const sourceEl = document.getElementById(sourceId);
    const msgEl = document.getElementById(msgId);
    if (!sourceEl) return;

    navigator.clipboard.writeText(sourceEl.textContent.trim()).then(() => {
        if (msgEl) {
            msgEl.textContent = i18n[activeLang].copied;
            setTimeout(() => {
                msgEl.textContent = "";
            }, 2200);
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

async function checkAdminSession() {
    try {
        const res = await fetch(apiUrl("/api/auth/me"), { credentials: "include" });
        const data = await parseJsonResponse(res);
        isAdmin = Boolean(data.authenticated);
        const bar = document.getElementById("adminBar");
        if (bar) bar.hidden = !isAdmin;
        if (isAdmin && data.admin) {
            const idEl = document.getElementById("adminIdentity");
            if (idEl) idEl.textContent = `Admin: ${data.admin.name || data.admin.id}`;
        }
        renderCmsItems();
    } catch (err) {
        console.error("Auth check failed:", err.message);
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
    return `
        <div class="item-admin-actions" onclick="event.stopPropagation()">
            <button type="button" class="btn btn-outline btn-sm" onclick="editItem('${id}')" title="Edit">
                <i class="fas fa-pen"></i> Edit
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteItem('${id}')" title="Delete">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
}

function mediaEmbedHtml(item) {
    if (!item.mediaUrl || item.mediaType === "none") return "";
    if (item.mediaType === "video") {
        return `<div class="item-media-embed"><video src="${escapeHtml(item.mediaUrl)}" controls playsinline></video></div>`;
    }
    return `<div class="item-media-embed"><img src="${escapeHtml(item.mediaUrl)}" alt="${escapeHtml(item.titleEn)}"></div>`;
}

function renderCmsItems() {
    const isNe = activeLang === "ne";

    // ABOUT
    const aboutBox = document.getElementById("aboutDynamic");
    if (aboutBox) {
        const items = cmsItems.filter((i) => i.section === "about");
        aboutBox.innerHTML = items.map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const link = item.linkUrl
                ? `<a href="${escapeHtml(item.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link"><i class="fas fa-arrow-up-right-from-square"></i> ${isNe ? "लिङ्क खोल्नुहोस्" : "Open Link"}</a>`
                : "";
            return `
                <article class="dynamic-about-item">
                    ${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : ""}
                    <h4>${escapeHtml(title)}</h4>
                    ${info ? `<p>${escapeHtml(info)}</p>` : ""}
                    ${link}
                    ${mediaEmbedHtml(item)}
                    ${adminButtonsHtml(item._id)}
                </article>
            `;
        }).join("");
    }

    // ACTIVITY
    const actBox = document.getElementById("activityDynamic");
    if (actBox) {
        const items = cmsItems.filter((i) => i.section === "activity");
        actBox.innerHTML = items.map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const link = item.linkUrl
                ? `<a href="${escapeHtml(item.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link">${isNe ? "लिङ्क" : "Link"} <i class="fas fa-arrow-up-right-from-square"></i></a>`
                : "";
            return `
                <article class="milestone-card">
                    <div class="milestone-meta">
                        ${tag ? `<span class="tag">${escapeHtml(tag)}</span>` : `<span></span>`}
                        ${link}
                    </div>
                    <h3>${escapeHtml(title)}</h3>
                    ${info ? `<p>${escapeHtml(info)}</p>` : ""}
                    ${mediaEmbedHtml(item)}
                    ${adminButtonsHtml(item._id)}
                </article>
            `;
        }).join("");
    }

    // GALLERY
    const galBox = document.getElementById("galleryDynamic");
    if (galBox) {
        const items = cmsItems.filter((i) => i.section === "gallery");
        galBox.innerHTML = items.map((item) => {
            const tag = isNe ? (item.tagNe || item.tagEn) : (item.tagEn || item.tagNe);
            const title = isNe ? item.titleNe : item.titleEn;
            const info = isNe ? (item.infoNe || item.infoEn) : (item.infoEn || item.infoNe);
            const hiddenClass = (activeGalleryFilter !== "all" && item.category !== activeGalleryFilter) ? "hidden" : "";
            const media = item.mediaType === "video"
                ? `<video src="${escapeHtml(item.mediaUrl)}" muted loop playsinline></video>`
                : `<img src="${escapeHtml(item.mediaUrl || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80")}" alt="${escapeHtml(title)}">`;

            return `
                <figure class="gallery-item ${hiddenClass}" data-category="${escapeHtml(item.category)}" onclick="openLightbox(this)">
                    ${adminButtonsHtml(item._id)}
                    ${media}
                    <figcaption class="gallery-caption">
                        ${tag ? `<span>${escapeHtml(tag)}</span>` : ""}
                        <h4>${escapeHtml(title)}</h4>
                        ${info ? `<p>${escapeHtml(info)}</p>` : ""}
                    </figcaption>
                </figure>
            `;
        }).join("");
    }
}

function openItemModal(defaultSection = "about") {
    document.getElementById("itemForm").reset();
    document.getElementById("itemId").value = "";
    document.getElementById("removeMediaFlag").value = "false";
    document.getElementById("itemSection").value = defaultSection;
    document.getElementById("itemModalTitle").textContent = "Add New Item";
    document.getElementById("currentMediaPreview").hidden = true;
    document.getElementById("currentMediaPreview").innerHTML = "";
    document.getElementById("itemFormError").hidden = true;
    openModal("itemModal");
}

function editItem(id) {
    const item = cmsItems.find((i) => i._id === id);
    if (!item) return;

    document.getElementById("itemId").value = item._id;
    document.getElementById("removeMediaFlag").value = "false";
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
    if (item.mediaUrl && item.mediaType !== "none") {
        const tag = item.mediaType === "video"
            ? `<video src="${escapeHtml(item.mediaUrl)}" controls></video>`
            : `<img src="${escapeHtml(item.mediaUrl)}" alt="Current media">`;
        preview.innerHTML = `
            ${tag}
            <button type="button" class="btn btn-danger btn-sm" onclick="markRemoveMedia()">
                <i class="fas fa-times"></i> Remove Current Media
            </button>
        `;
        preview.hidden = false;
    } else {
        preview.innerHTML = "";
        preview.hidden = true;
    }

    openModal("itemModal");
}

function markRemoveMedia() {
    document.getElementById("removeMediaFlag").value = "true";
    const preview = document.getElementById("currentMediaPreview");
    preview.innerHTML = `<span style="color:#991B1B;font-size:0.84rem;font-weight:600;">Current media will be removed on save.</span>`;
}

async function deleteItem(id) {
    if (!confirm("Delete this item permanently from MongoDB and Cloudinary?")) return;
    try {
        const res = await fetch(apiUrl(`/api/items/${id}`), {
            method: "DELETE",
            credentials: "include",
        });
        await parseJsonResponse(res);
        cmsItems = cmsItems.filter((i) => i._id !== id);
        renderCmsItems();
    } catch (err) {
        alert(err.message);
    }
}

async function adminLogout() {
    try {
        const res = await fetch(apiUrl("/api/auth/logout"), {
            method: "POST",
            credentials: "include",
        });
        await parseJsonResponse(res);
    } catch (err) {
        console.error("Logout warning:", err.message);
    }
    isAdmin = false;
    const bar = document.getElementById("adminBar");
    if (bar) bar.hidden = true;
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
            if (!dashboardDrawer.contains(e.target) && !dashboardToggle.contains(e.target)) {
                closeDashboard();
            }
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return;

            const target = document.getElementById(href.slice(1));
            closeDashboard();

            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector(".navbar")?.offsetHeight || 66;
                const y = target.getBoundingClientRect().top + window.scrollY - headerHeight - 4;
                window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
            }
        });
    });

    function onScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && docHeight > 0) {
            progressBar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
        }

        const currentPos = scrollTop + 100;
        sections.forEach((sec) => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");
            if (currentPos >= top && currentPos < top + height) {
                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const inquiryForm = document.getElementById("inquiryForm");
    if (inquiryForm) {
        inquiryForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            document.getElementById("formNote").innerHTML = i18n[activeLang].submitted(name);
            inquiryForm.reset();
        });
    }

    if (window.location.hash === "#admin" || new URLSearchParams(window.location.search).get("admin") === "1") {
        openModal("loginModal");
    }

    document.addEventListener("keydown", (e) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
            e.preventDefault();
            if (!isAdmin) openModal("loginModal");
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
        if (clickCount >= 3) {
            clickCount = 0;
            if (!isAdmin) openModal("loginModal");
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
            document.getElementById("loginForm").reset();
            closeModal("loginModal");
            document.getElementById("adminBar").hidden = false;
            document.getElementById("adminIdentity").textContent =
                `Admin: ${data.admin?.name || data.admin?.id || "Admin"}`;
            renderCmsItems();
        } catch (err) {
            errBox.textContent = err.message;
            errBox.hidden = false;
        } finally {
            btn.disabled = false;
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
        const formData = new FormData();
        formData.append("section", document.getElementById("itemSection").value);
        formData.append("category", document.getElementById("itemCategory").value);
        formData.append("order", document.getElementById("itemOrder").value || "0");
        formData.append("titleEn", document.getElementById("itemTitleEn").value.trim());
        formData.append("titleNe", document.getElementById("itemTitleNe").value.trim());
        formData.append("tagEn", document.getElementById("itemTagEn").value.trim());
        formData.append("tagNe", document.getElementById("itemTagNe").value.trim());
        formData.append("infoEn", document.getElementById("itemInfoEn").value.trim());
        formData.append("infoNe", document.getElementById("itemInfoNe").value.trim());
        formData.append("linkUrl", document.getElementById("itemLinkUrl").value.trim());
        formData.append("removeMedia", document.getElementById("removeMediaFlag").value);

        const mediaFile = document.getElementById("itemMedia").files[0];
        if (mediaFile) formData.append("media", mediaFile);

        try {
            const res = await fetch(apiUrl(id ? `/api/items/${id}` : "/api/items"), {
                method: id ? "PUT" : "POST",
                credentials: "include",
                body: formData,
            });
            await parseJsonResponse(res);

            await loadCmsItems();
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
    Promise.allSettled([checkAdminSession(), loadCmsItems()]);
}

document.addEventListener("DOMContentLoaded", initApp);
