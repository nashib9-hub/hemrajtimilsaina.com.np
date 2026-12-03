/* ==========================================================================
   Bilingual Translation (EN / Nepali), Collapsible Dashboard & Interactions
   ========================================================================== */

const FB_URL = "https://www.facebook.com/people/Ab-Initio-Institute-of-Law/61575636467426/";

const i18n = {
    en: {
        ribbon_temp: "Pokhara, Kaski, Gandaki",
        brand_name: "Hemraj Timalsaina",
        brand_sub: "Ab Initio Institute of Law • BA.LL.B.",
        dash_btn: "Menu",
        nav_home: "Home",
        nav_about: "About",
        nav_activity: "Activity",
        nav_gallery: "Gallery",
        nav_contact: "Contact",
        hero_kicker: "Founder, Ab Initio Institute of Law • BA.LL.B.",
        hero_title: "Legal Clarity & Mentorship,<br><span>Hemraj Timalsaina</span>",
        hero_desc: `Founder of <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> and <strong>BA.LL.B.</strong> scholar at <strong>Gandaki University</strong>. Temp: <strong>Pokhara, Kaski, Gandaki Province</strong>; Permanent: <strong>Panchadewal Binayak - 1, Achham, Sudurpashchim Province</strong>.`,
        hero_btn_about: "About & Education",
        hero_btn_fb: "Ab Initio Institute of Law",
        hl_temp_lbl: "Temporary",
        hl_temp_val: "Pokhara, Kaski, Gandaki",
        hl_plus2_lbl: "+2 College",
        hl_plus2_val: "Dillibazar, Kathmandu",
        hl_home_lbl: "Permanent",
        hl_home_val: "Panchadewal Binayak-1, Achham",
        inst_card_title: "Ab Initio Institute of Law",
        inst_card_sub: "Facebook Page • Open Link",
        about_num: "01 / Profile & Education",
        about_title: "Academic Path & Addresses",
        about_lead_title: "Legal Foundation & Roots",
        about_p1: `<strong>Hemraj Timalsaina</strong> — Founder of <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> and <strong>BA.LL.B.</strong> student at <strong>Gandaki University</strong>. +2 in Law at <strong>The Times International College, Dillibazar, Kathmandu</strong>; SEE at <strong>Shree Jalpeshwory Secondary School, Binayak, Achham</strong>.`,
        about_p2: "<strong>Temporary Address:</strong> Pokhara, Kaski, Gandaki Province. <strong>Permanent Address:</strong> Panchadewal Binayak Municipality - 1, Achham, Sudurpashchim Province.",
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
        fact_temp_k: "Temporary",
        fact_temp_v: "Pokhara, Kaski, Gandaki Province",
        fact_perm_k: "Permanent",
        fact_perm_v: "Panchadewal Binayak - 1, Achham, Sudurpashchim",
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
        foot_left: "© 2026 <strong>Hemraj Timalsaina</strong> • Founder, Ab Initio Institute of Law.",
        foot_right: "Pokhara, Kaski (Gandaki) • Dillibazar, Kathmandu • Panchadewal Binayak-1, Achham",
        copied: "Copied",
        submitted: (name) => `Thank you, <strong>${name}</strong>. Message noted.`
    },
    ne: {
        ribbon_temp: "पोखरा, कास्की, गण्डकी",
        brand_name: "हेमराज तिमिल्सैना",
        brand_sub: "Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        dash_btn: "मेनु",
        nav_home: "गृहपृष्ठ",
        nav_about: "परिचय",
        nav_activity: "गतिविधि",
        nav_gallery: "ग्यालरी",
        nav_contact: "सम्पर्क",
        hero_kicker: "संस्थापक, Ab Initio Institute of Law • बी.ए.एल.एल.बी.",
        hero_title: "कानुनी स्पष्टता र मार्गदर्शन,<br><span>हेमराज तिमिल्सैना</span>",
        hero_desc: `<a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> का संस्थापक तथा <strong>गण्डकी विश्वविद्यालय</strong>मा <strong>बी.ए.एल.एल.बी.</strong> अध्ययनरत। अस्थायी: <strong>पोखरा, कास्की, गण्डकी प्रदेश</strong>; स्थायी: <strong>पञ्चदेवल विनायक - १, अछाम, सुदूरपश्चिम प्रदेश</strong>।`,
        hero_btn_about: "परिचय र शिक्षा",
        hero_btn_fb: "Ab Initio Institute of Law",
        hl_temp_lbl: "अस्थायी",
        hl_temp_val: "पोखरा, कास्की, गण्डकी",
        hl_plus2_lbl: "+२ कलेज",
        hl_plus2_val: "डिल्लीबजार, काठमाडौँ",
        hl_home_lbl: "स्थायी",
        hl_home_val: "पञ्चदेवल विनायक-१, अछाम",
        inst_card_title: "Ab Initio Institute of Law",
        inst_card_sub: "फेसबुक पेज • लिङ्क खोल्नुहोस्",
        about_num: "०१ / परिचय र शिक्षा",
        about_title: "शैक्षिक यात्रा र ठेगानाहरू",
        about_lead_title: "कानुनी आधार र पृष्ठभूमि",
        about_p1: `<strong>हेमराज तिमिल्सैना</strong> — <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="inline-link"><strong>Ab Initio Institute of Law</strong></a> का संस्थापक तथा <strong>गण्डकी विश्वविद्यालय</strong>मा <strong>बी.ए.एल.एल.बी.</strong> अध्ययनरत। कानुनमा +२: <strong>द टाइम्स इन्टरनेसनल कलेज, डिल्लीबजार, काठमाडौँ</strong>; एस.ई.ई.: <strong>श्री जल्प्ेश्वरी माध्यमिक विद्यालय, विनायक, अछाम</strong>।`,
        about_p2: "<strong>अस्थायी ठेगाना:</strong> पोखरा, कास्की, गण्डकी प्रदेश। <strong>स्थायी ठेगाना:</strong> पञ्चदेवल विनायक नगरपालिका - १, अछाम, सुदूरपश्चिम प्रदेश।",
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
        fact_temp_k: "अस्थायी",
        fact_temp_v: "पोखरा, कास्की, गण्डकी प्रदेश",
        fact_perm_k: "स्थायी",
        fact_perm_v: "पञ्चदेवल विनायक - १, अछाम, सुदूरपश्चिम",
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
        foot_left: "© २०२६ <strong>हेमराज तिमिल्सैना</strong> • संस्थापक, Ab Initio Institute of Law।",
        foot_right: "पोखरा, कास्की (गण्डकी) • डिल्लीबजार, काठमाडौँ • पञ्चदेवल विनायक-१, अछाम",
        copied: "कपी भयो",
        submitted: (name) => `धन्यवाद, <strong>${name}</strong>। सन्देश दर्ता भयो।`
    }
};

let activeLang = localStorage.getItem("ab_initio_lang") || "en";

function setLanguage(lang) {
    activeLang = lang;
    localStorage.setItem("ab_initio_lang", lang);

    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-ne", lang === "ne");
    document.getElementById("btnEn").classList.toggle("active", lang === "en");
    document.getElementById("btnNe").classList.toggle("active", lang === "ne");

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
}

function filterGallery(category, button) {
    document.querySelectorAll(".filter-tab").forEach((tab) => tab.classList.remove("active"));
    if (button) button.classList.add("active");

    document.querySelectorAll("#galleryGrid .gallery-item").forEach((item) => {
        const match = category === "all" || item.getAttribute("data-category") === category;
        item.classList.toggle("hidden", !match);
    });
}

function openLightbox(card) {
    const img = card.querySelector("img");
    const title = card.querySelector("h4").textContent;
    const desc = card.querySelector("p").textContent;

    document.getElementById("lightboxImg").src = img.src;
    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxDesc").textContent = desc;
    document.getElementById("lightbox").classList.add("open");
}

function closeLightbox(event) {
    if (!event || event.target.id === "lightbox" || event.target.classList.contains("lightbox-close")) {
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

document.addEventListener("DOMContentLoaded", () => {
    setLanguage(activeLang);

    const dashboardToggle = document.getElementById("dashboardToggle");
    const dashboardDrawer = document.getElementById("dashboardDrawer");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
    const progressBar = document.getElementById("readingProgress");

    function closeDashboard() {
        if (dashboardDrawer && dashboardToggle) {
            dashboardDrawer.classList.remove("open");
            dashboardToggle.setAttribute("aria-expanded", "false");
        }
    }

    if (dashboardToggle && dashboardDrawer) {
        dashboardToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = dashboardDrawer.classList.toggle("open");
            dashboardToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close dashboard when clicking outside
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

            const id = href.replace("#", "");
            const target = document.getElementById(id);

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

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeDashboard();
            document.getElementById("lightbox")?.classList.remove("open");
        }
    });
});
