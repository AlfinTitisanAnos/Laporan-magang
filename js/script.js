const activityTasks = {
    alfin: [
        ["Pengenalan alur Roya Fidusia", "Mempelajari urutan administrasi Roya Fidusia dan kaitannya dengan berkas customer di Aplikasi Kontrak.", "Alur administrasi Roya Fidusia dan hubungan dokumen dengan Aplikasi Kontrak dipetakan."],
        ["Pemeriksaan kelengkapan data customer", "Meninjau kolom identitas dan kelengkapan data customer pada Aplikasi Kontrak sesuai arahan serta batas akses.", "Daftar periksa kelengkapan data customer disiapkan tanpa menyalin informasi pribadi ke catatan."],
        ["Pencocokan data customer dengan dokumen", "Mempelajari cara mencocokkan data pada Aplikasi Kontrak dengan dokumen pendukung untuk administrasi Roya Fidusia.", "Langkah pencocokan data dan dokumen pendukung Roya Fidusia dipahami."],
        ["Penginputan data customer", "Mempelajari dan membantu pengisian kolom Aplikasi Kontrak berdasarkan dokumen yang telah diizinkan pembimbing.", "Urutan pengisian data Aplikasi Kontrak dicatat untuk ditinjau sebelum penyimpanan."],
        ["Pembaruan data customer", "Meninjau prosedur koreksi data customer di Aplikasi Kontrak dan mencatat perubahan yang memerlukan persetujuan.", "Perbedaan data dan kebutuhan konfirmasi ditandai sebelum perubahan diterapkan."],
        ["Penyiapan berkas Roya Fidusia", "Mengelompokkan dokumen pendukung dan memeriksa keterkaitannya dengan catatan Aplikasi Kontrak.", "Berkas administrasi Roya Fidusia disusun menurut daftar periksa pembimbing."],
        ["Pemeriksaan status Aplikasi Kontrak", "Mempelajari status aplikasi, catatan tindak lanjut, dan bukti yang dibutuhkan untuk memeriksa proses pengiriman.", "Status aplikasi ditinjau; bukti pengiriman dicatat sebagai kebutuhan verifikasi."],
        ["Persiapan pengiriman aplikasi kontrak", "Meninjau tujuan pengiriman, kelengkapan lampiran, dan otorisasi sebelum aplikasi kontrak customer dikirim.", "Daftar pemeriksaan sebelum mengirim aplikasi kontrak customer tersusun."],
        ["Pendampingan pengiriman aplikasi kontrak", "Mengamati atau membantu proses mengirim aplikasi kontrak customer hanya sesuai kewenangan dan instruksi pembimbing.", "Tahapan pengiriman dicatat; aplikasi tidak dinyatakan berhasil terkirim tanpa bukti dan konfirmasi."],
        ["Verifikasi bukti pengiriman aplikasi", "Mempelajari cara mencocokkan status Aplikasi Kontrak dengan tanda terima atau catatan pengiriman.", "Cara memeriksa bukti untuk memastikan aplikasi kontrak berhasil dikirim dipahami."],
        ["Peninjauan permintaan penghapusan kontrak", "Mempelajari dasar permintaan, otorisasi, dan prosedur penghapusan kontrak customer sebelum tindakan apa pun.", "Persyaratan dan otorisasi penghapusan kontrak customer diidentifikasi."],
        ["Pemeriksaan kontrak sebelum penghapusan", "Mencocokkan identitas referensi dan status kontrak dengan instruksi penghapusan yang telah ditinjau pembimbing.", "Pemeriksaan ulang kontrak dan instruksi dicatat sebelum penghapusan diproses."],
        ["Verifikasi administrasi Roya Fidusia", "Meninjau hubungan dokumen kontrak, status customer, dan catatan administrasi Roya Fidusia bersama pembimbing.", "Poin pemeriksaan administrasi Roya Fidusia dirangkum untuk ditinjau pembimbing."]
    ],
    teman: [
        ["Orientasi administrasi Roya Fidusia", "Mengamati alur administrasi Roya Fidusia dan penggunaan Aplikasi Kontrak untuk kebutuhan operasional.", "Urutan umum administrasi Roya Fidusia dan fungsi Aplikasi Kontrak dikenali."],
        ["Inventarisasi berkas customer", "Mempelajari daftar berkas customer yang diperlukan untuk pemeriksaan Aplikasi Kontrak dan administrasi Roya Fidusia.", "Daftar inventaris berkas disusun tanpa memasukkan data pribadi ke jurnal."],
        ["Pemeriksaan kecocokan identitas", "Berlatih membandingkan data customer pada Aplikasi Kontrak dengan dokumen yang penggunaannya telah diizinkan.", "Prosedur mencocokkan identitas dan menandai ketidaksesuaian dipahami."],
        ["Pengecekan kolom wajib aplikasi", "Meninjau kolom wajib dan format isian pada Aplikasi Kontrak sebelum data diteruskan ke tahap berikut.", "Kolom yang perlu diperiksa ulang dicatat untuk mencegah data tidak lengkap."],
        ["Pencatatan koreksi data customer", "Mempelajari cara mencatat permintaan koreksi data customer dan meminta konfirmasi sebelum pembaruan.", "Catatan koreksi dipisahkan dari perubahan yang menunggu persetujuan."],
        ["Pengelompokan dokumen kontrak", "Menyusun dokumen kontrak dan lampiran berdasarkan daftar periksa administrasi Aplikasi Kontrak.", "Dokumen pendukung terkelompok untuk memudahkan pemeriksaan dan penelusuran."],
        ["Peninjauan status aplikasi customer", "Mengamati status Aplikasi Kontrak dan membandingkannya dengan catatan tindak lanjut yang tersedia.", "Status aplikasi dicatat sebagai bahan pengecekan, bukan bukti keberhasilan pengiriman."],
        ["Pemeriksaan tujuan pengiriman aplikasi", "Mempelajari pemeriksaan tujuan, lampiran, dan persetujuan sebelum mengirim aplikasi kontrak customer.", "Butir pengecekan sebelum pengiriman aplikasi kontrak customer dirangkum."],
        ["Pendampingan proses kirim aplikasi", "Mengikuti proses mengirim aplikasi kontrak customer dengan arahan pembimbing dan sesuai hak akses.", "Langkah pengiriman dipahami; status berhasil perlu bukti pengiriman dan konfirmasi pembimbing."],
        ["Pencocokan tanda terima pengiriman", "Meninjau tanda terima atau riwayat Aplikasi Kontrak untuk memahami verifikasi hasil pengiriman.", "Pemeriksaan bukti untuk memastikan aplikasi kontrak berhasil dikirim dapat dijelaskan."],
        ["Pemeriksaan dasar permintaan penghapusan", "Mempelajari instruksi dan persetujuan yang diperlukan sebelum menghapus kontrak customer.", "Dokumen dasar dan persetujuan penghapusan kontrak customer diperiksa bersama pembimbing."],
        ["Pencocokan referensi kontrak", "Mencocokkan referensi kontrak dan catatan customer dengan permintaan penghapusan yang telah diotorisasi.", "Referensi kontrak dan ruang lingkup instruksi diverifikasi sebelum langkah berikut."],
        ["Peninjauan berkas Roya Fidusia", "Memeriksa susunan dokumen Roya Fidusia dan keterkaitannya dengan status Aplikasi Kontrak bersama pembimbing.", "Catatan administrasi Roya Fidusia siap ditinjau dan dilengkapi sesuai arahan."]
    ]
};

const activityPhases = {
    alfin: [
        {
            label: "Orientasi prosedur",
            description: "Bersama pembimbing, mempelajari prosedur dan batas kewenangan untuk pekerjaan Roya Fidusia dan Aplikasi Kontrak.",
            result: "Prosedur kerja dan titik pemeriksaan awal dipahami."
        },
        {
            label: "Latihan pemeriksaan",
            description: "Berlatih menggunakan contoh atau data yang diizinkan, dengan pendampingan, untuk pekerjaan Roya Fidusia dan Aplikasi Kontrak.",
            result: "Latihan pemeriksaan dicatat; perubahan atau tindakan pada data customer menunggu arahan."
        },
        {
            label: "Pendampingan operasional",
            description: "Membantu pemeriksaan dan administrasi Roya Fidusia serta Aplikasi Kontrak sesuai instruksi, akses, dan pengawasan pembimbing.",
            result: "Pekerjaan yang didampingi dicatat untuk pemeriksaan pembimbing sebelum statusnya diperbarui."
        },
        {
            label: "Rekonsiliasi dan evaluasi",
            description: "Meninjau ulang catatan kerja Roya Fidusia dan Aplikasi Kontrak, lalu membahas ketidaksesuaian bersama pembimbing.",
            result: "Hasil pengecekan dan hal yang masih menunggu konfirmasi dirangkum untuk evaluasi."
        }
    ],
    teman: [
        {
            label: "Pengenalan alur kerja",
            description: "Mengikuti penjelasan pembimbing mengenai administrasi Roya Fidusia, Aplikasi Kontrak, dan pembatasan akses data.",
            result: "Alur kerja, dokumen yang dibutuhkan, dan batas akses dikenali."
        },
        {
            label: "Praktik dengan pendampingan",
            description: "Mengerjakan latihan pemeriksaan Roya Fidusia dan Aplikasi Kontrak menggunakan contoh atau data yang diizinkan.",
            result: "Langkah latihan dicatat; tindakan pada data customer tetap memerlukan instruksi dan otorisasi."
        },
        {
            label: "Bantuan administrasi terarah",
            description: "Mendampingi pemeriksaan data dan dokumen Roya Fidusia serta Aplikasi Kontrak sesuai pembagian tugas pembimbing.",
            result: "Catatan bantuan administrasi diserahkan untuk ditinjau sebelum dianggap final."
        },
        {
            label: "Pemeriksaan ulang dan umpan balik",
            description: "Mencocokkan kembali catatan Roya Fidusia dan Aplikasi Kontrak, lalu meminta umpan balik atas temuan.",
            result: "Temuan, bukti pendukung, dan status yang belum terverifikasi dirangkum bersama pembimbing."
        }
    ]
};

function createActivityEntries(person) {
    return activityPhases[person].flatMap(phase =>
        activityTasks[person].map(([task, description, taskResult]) => ({
            aktivitas: `Roya Fidusia & Aplikasi Kontrak — ${phase.label}: ${task}`,
            deskripsi: `${phase.description} ${description}`,
            hasil: `${phase.result} ${taskResult} Memahami dan membantu proses mengirim aplikasi kontrak customer serta menghapus kontrak customer hanya sesuai instruksi dan prosedur yang berlaku. Data kontrak customer diperiksa kembali; bukti dan konfirmasi pembimbing diperlukan untuk memastikan aplikasi kontrak berhasil dikirim dan proses penghapusan kontrak customer dilakukan dengan benar. Tidak menyatakan pengiriman atau penghapusan berhasil sebelum verifikasi. Membantu proses administrasi Roya Fidusia.`
        }))
    );
}

const activityDates = [];
for (let timestamp = Date.UTC(2026, 9, 1); timestamp <= Date.UTC(2026, 10, 30); timestamp += 86400000) {
    const date = new Date(timestamp);
    if (date.getUTCDay() !== 0) {
        activityDates.push(date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }));
    }
}

const activityData = Object.fromEntries(
    Object.keys(activityTasks).map(person => {
        const entries = createActivityEntries(person);
        if (entries.length !== activityDates.length) {
            throw new Error(
                `Jumlah aktivitas ${person} (${entries.length}) tidak sesuai jumlah hari kerja (${activityDates.length}).`
            );
        }

        return [
            person,
            entries.map((entry, index) => ({
                tanggal: activityDates[index],
                ...entry
            }))
        ];
    })
);

const activityList = document.getElementById("activityList");
const searchInput = document.getElementById("searchActivity");
const mainHeader = document.querySelector(".main-header");
const themeToggle = document.querySelector(".theme-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

function splitAnimatedText(element, animationClass) {
    if (element.dataset.textPrepared === "true") {
        return;
    }

    const accessibleText = element.innerText.trim().replace(/\s+/g, " ");
    if (!accessibleText) {
        return;
    }

    const wordIndex = { value: 0 };
    const wrapTextNode = textNode => {
        const fragment = document.createDocumentFragment();
        textNode.textContent.split(/(\s+)/).forEach(part => {
            if (!part) {
                return;
            }
            if (/^\s+$/.test(part)) {
                fragment.append(document.createTextNode(part));
                return;
            }

            const word = document.createElement("span");
            word.className = "text-animation-word";
            [...part].forEach(character => {
                const letter = document.createElement("span");
                letter.className = "text-animation-letter";
                letter.textContent = character;
                letter.style.setProperty("--letter-index", String(wordIndex.value));
                letter.style.setProperty("--wave-index", String(wordIndex.value % 18));
                wordIndex.value += 1;
                word.append(letter);
            });
            fragment.append(word);
        });
        textNode.replaceWith(fragment);
    };

    const wrapText = parent => {
        [...parent.childNodes].forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                wrapTextNode(node);
            } else if (node.nodeType === Node.ELEMENT_NODE && !node.classList.contains("text-animation-letter")) {
                wrapText(node);
            }
        });
    };

    wrapText(element);
    element.classList.add(animationClass);
    element.dataset.textPrepared = "true";
    if (animationClass === "typewriter-text") {
        element.style.setProperty("--typing-duration", `${wordIndex.value * 11}ms`);
    }
    if (element.matches("h1, h2, h3")) {
        element.setAttribute("aria-label", accessibleText);
    }
    const learningCard = element.closest(".learning-card");
    if (learningCard) {
        const title = learningCard.querySelector(".learning-card-title")?.innerText.trim();
        const description = learningCard.querySelector(".learning-card-description")?.innerText.trim();
        if (title && description) {
            learningCard.setAttribute("aria-label", `${title}. ${description} Klik untuk membaca.`);
        }
    }
}

const waveTextElements = [...document.querySelectorAll(
    ".home-hero h1, .learning-heading h2, .learning-card-title, .student-identity h1, .company-hero h1, .section-heading h2, .company-section .section-heading h2, .service-card h3, .vision-card h3, .timeline-item h3, .ownership-note h3, .head-office-card h3, .internship-location-card h3"
)];
const typewriterTextElements = [...document.querySelectorAll(
    ".home-hero .hero-description, .learning-intro, .learning-caption, .learning-card-description, .learning-closing, .company-hero-description, .student-motto, .profile-details p:not(.profile-experience)"
)];
const animatedTextElements = [...waveTextElements, ...typewriterTextElements];
let textAnimationsStarted = false;

function startTextAnimations() {
    if (reducedMotion || textAnimationsStarted) {
        return;
    }

    waveTextElements.forEach(element => splitAnimatedText(element, "wave-text"));
    typewriterTextElements.forEach(element => splitAnimatedText(element, "typewriter-text"));
    textAnimationsStarted = true;
    if ("IntersectionObserver" in window) {
        const textAnimationObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("text-animation-started");
                textAnimationObserver.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -24px 0px" });

        animatedTextElements.forEach(element => textAnimationObserver.observe(element));
    } else {
        animatedTextElements.forEach(element => element.classList.add("text-animation-started"));
    }
}

if (themeToggle) {
    const themeIcon = themeToggle.querySelector(".theme-toggle-icon");
    const themeLabel = themeToggle.querySelector(".theme-toggle-label");

    const updateThemeControl = () => {
        const isLight = document.documentElement.dataset.theme === "light";
        themeToggle.setAttribute("aria-pressed", String(isLight));
        themeToggle.setAttribute("aria-label", `Aktifkan tema ${isLight ? "gelap" : "terang"}`);
        themeToggle.title = `Aktifkan tema ${isLight ? "gelap" : "terang"}`;
        themeIcon.textContent = isLight ? "☾" : "☼";
        themeLabel.textContent = isLight ? "Gelap" : "Terang";
    };

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        document.documentElement.dataset.theme = nextTheme;
        updateThemeControl();

        try {
            localStorage.setItem("magang-color-theme", nextTheme);
        } catch (error) {
            if (error.name !== "SecurityError") {
                throw error;
            }
            console.warn("Theme preference could not be saved in this browser context.");
        }
    });

    updateThemeControl();
}

let revealAnimationsStarted = false;

function startRevealAnimations() {
    if (reducedMotion || revealAnimationsStarted || !("IntersectionObserver" in window)) {
        return;
    }

    revealAnimationsStarted = true;
    document.body.classList.add("motion-ready");
    revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.01,
        rootMargin: "0px 0px -36px 0px"
    });

    document.querySelectorAll([
        ".section", ".company-section", ".choice-card", ".student-identity", ".learning-section", ".learning-card", ".activity-card",
        ".experience-section-heading", ".experience-card",
        ".section-heading p", ".learning-intro", ".learning-caption", ".learning-card-description", ".learning-closing",
        ".service-card h3", ".service-card p", ".timeline-item h3", ".timeline-item p",
        ".vision-card h3", ".vision-card p", ".ownership-note p", ".head-office-card address",
        ".internship-grid div", ".source-list a", ".profile-details p"
    ].join(", ")).forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${(index % 4) * 70}ms`;
        revealObserver.observe(element);
    });
    document.querySelectorAll(".experience-card").forEach((element, index) => {
        element.style.transitionDelay = `${index * 90}ms`;
    });
    revealElementsInViewport();
}

function revealElementsInViewport() {
    if (!revealObserver) {
        return;
    }

    document.querySelectorAll(".reveal:not(.is-visible)").forEach(element => {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.95 && bounds.bottom > 0) {
            element.classList.add("is-visible");
            revealObserver.unobserve(element);
        }
    });
}

if (mainHeader) {
    let scrollFrame = 0;
    const updateScrollEffects = () => {
        if (scrollFrame) {
            return;
        }

        scrollFrame = window.requestAnimationFrame(() => {
            mainHeader.classList.toggle("is-scrolled", window.scrollY > 18);
            revealElementsInViewport();

            if (!reducedMotion) {
                const parallaxOffset = Math.min(window.scrollY * 0.1, 42);
                document.querySelectorAll(".hero, .company-hero").forEach(hero => {
                    hero.style.setProperty("--hero-parallax", `${parallaxOffset}px`);
                });
                document.querySelectorAll(".choice-container").forEach(container => {
                    container.style.setProperty("--depth-shift", `${Math.min(window.scrollY * 0.06, 30)}px`);
                });
                document.body.style.setProperty("--ambient-shift", `${Math.min(window.scrollY * 0.025, 18)}px`);
            }

            scrollFrame = 0;
        });
    };

    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    window.addEventListener("pageshow", updateScrollEffects);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            updateScrollEffects();
        }
    });
    updateScrollEffects();
}

let pageEntranceTimer = 0;

function startPageEntrance() {
    if (reducedMotion) {
        return;
    }

    window.clearTimeout(pageEntranceTimer);
    document.body.classList.remove("page-entering");
    void document.body.offsetWidth;
    document.body.classList.add("page-entering");
    pageEntranceTimer = window.setTimeout(() => {
        document.body.classList.remove("page-entering");
        pageEntranceTimer = 0;
    }, 700);
}

window.addEventListener("pageshow", event => {
    if (!event.persisted) {
        return;
    }

    window.clearTimeout(pageEntranceTimer);
    pageEntranceTimer = 0;
    document.body.classList.remove("page-entering");
});

function createMagangIntro(onComplete) {
    const intro = document.createElement("div");
    intro.className = "cinematic-intro";
    intro.setAttribute("role", "status");
    intro.setAttribute("aria-label", "Laporan Magang sedang dimuat");
    intro.setAttribute("aria-live", "polite");

    const introContent = document.createElement("div");
    introContent.className = "cinematic-intro-content";

    const brandLockup = document.createElement("div");
    brandLockup.className = "intro-brand-lockup";

    const mascot = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mascot.classList.add("intro-mascot");
    mascot.setAttribute("viewBox", "0 0 72 72");
    mascot.setAttribute("fill", "none");
    mascot.setAttribute("aria-hidden", "true");
    mascot.innerHTML = '<path class="intro-mascot-outline" d="M12 13 27 23a22 22 0 0 1 18 0l15-10-3 29c-2 14-10 23-21 27-11-4-19-13-21-27l-3-29Z"/><path class="intro-mascot-detail" d="m19 23 10 6m24-6-10 6M24 39l7 2m17-2-7 2"/><path class="intro-mascot-nose" d="m32 48 4-3 4 3-4 4-4-4Z"/><path class="intro-mascot-mouth" d="M36 52v4m0-4-5-2m5 2 5-2"/>';

    const brandTitle = document.createElement("div");
    brandTitle.className = "intro-brand-title";
    brandTitle.setAttribute("aria-label", "Laporan Magang");

    const titleLetters = [
        ["LAPORAN", "intro-title-word"],
        ["MAGANG", "intro-title-word intro-title-accent"]
    ];
    let letterIndex = 0;
    titleLetters.forEach(([word, className], wordIndex) => {
        if (wordIndex > 0) {
            brandTitle.append(document.createTextNode(" "));
        }
        const wordElement = document.createElement("span");
        wordElement.className = className;
        wordElement.setAttribute("aria-hidden", "true");
        Array.from(word).forEach(character => {
            const letter = document.createElement("span");
            letter.className = "intro-title-letter";
            letter.textContent = character;
            letter.style.setProperty("--intro-letter-index", String(letterIndex));
            letterIndex += 1;
            wordElement.append(letter);
        });
        brandTitle.append(wordElement);
    });

    brandLockup.append(mascot, brandTitle);

    const introProgress = document.createElement("span");
    introProgress.className = "cinematic-intro-progress";
    introProgress.setAttribute("aria-hidden", "true");
    introProgress.append(document.createElement("span"));

    introContent.append(brandLockup, introProgress);
    intro.append(introContent);
    document.body.append(intro);

    let introFinished = false;
    const finishIntro = () => {
        if (introFinished) {
            return;
        }

        introFinished = true;
        intro.classList.add("is-exiting");
        window.setTimeout(() => {
            intro.remove();
            document.documentElement.classList.remove("intro-pending");
            startPageEntrance();
            startTextAnimations();
            startRevealAnimations();
            if (onComplete) {
                onComplete();
            }
        }, reducedMotion ? 0 : 420);
    };

    window.setTimeout(finishIntro, reducedMotion ? 300 : 3050);
}

if (window.showMagangIntro) {
    createMagangIntro();
} else {
    startPageEntrance();
    startTextAnimations();
    startRevealAnimations();
}

let homeNavigationStarted = false;
document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
    }

    const clickTarget = event.target;
    if (!(clickTarget instanceof Element)) {
        return;
    }

    const anchor = clickTarget.closest("a[data-home-link][href]");
    if (!anchor || anchor.target || anchor.hasAttribute("download")) {
        return;
    }

    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) {
        return;
    }

    event.preventDefault();
    if (homeNavigationStarted) {
        return;
    }
    homeNavigationStarted = true;

    const samePage = destination.pathname === window.location.pathname &&
        destination.search === window.location.search;

    createMagangIntro(() => {
        if (samePage) {
            if (window.location.hash) {
                history.replaceState(history.state, "", destination.pathname + destination.search);
            }

            const previousScrollBehavior = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = "auto";
            window.scrollTo(0, 0);
            window.requestAnimationFrame(() => {
                window.scrollTo(0, 0);
                window.requestAnimationFrame(() => {
                    window.scrollTo(0, 0);
                    document.documentElement.style.scrollBehavior = previousScrollBehavior;
                    homeNavigationStarted = false;
                });
            });
            return;
        }

        try {
            sessionStorage.setItem("magang-reset-home-scroll", "true");
        } catch (error) {
            if (error.name !== "SecurityError") {
                throw error;
            }
            console.warn("Beranda could not preserve the requested scroll position in this browser context.");
        }
        window.location.assign(destination.href);
    });
});

if (!reducedMotion) {
    let transitionStarted = false;
    window.addEventListener("pageshow", () => {
        transitionStarted = false;
        document.querySelector(".page-transition-overlay")?.remove();
    });

    document.addEventListener("click", event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const clickTarget = event.target;
        if (!(clickTarget instanceof Element)) {
            return;
        }

        const anchor = clickTarget.closest("a[href]");
        if (!anchor || anchor.target || anchor.hasAttribute("download")) {
            return;
        }

        const destination = new URL(anchor.href, window.location.href);
        if (destination.origin !== window.location.origin ||
            (destination.pathname === window.location.pathname && destination.search === window.location.search)) {
            return;
        }

        event.preventDefault();
        if (transitionStarted) {
            return;
        }
        transitionStarted = true;

        const isDashboard = Boolean(document.getElementById("beranda"));
        const isStudentReportCard = anchor.classList.contains("choice-card") &&
            (destination.pathname.endsWith("/alfin/index.html") || destination.pathname.endsWith("/teman/index.html"));
        const isCompanyProfileLink = anchor.matches(".main-header nav a") &&
            destination.pathname.endsWith("/perusahaan/index.html");
        const isWaterTransition = isDashboard && (isStudentReportCard || isCompanyProfileLink);
        const overlay = document.createElement("div");
        overlay.className = isWaterTransition
            ? "page-transition-overlay water-transition"
            : "page-transition-overlay";
        overlay.setAttribute("aria-hidden", "true");
        let transitionDuration = 360;

        if (isWaterTransition) {
            const originX = event.detail ? event.clientX : window.innerWidth / 2;
            const originY = event.detail ? event.clientY : window.innerHeight / 2;
            const svgNamespace = "http://www.w3.org/2000/svg";
            const filterSvg = document.createElementNS(svgNamespace, "svg");
            const filterDefinitions = document.createElementNS(svgNamespace, "defs");
            const distortionFilter = document.createElementNS(svgNamespace, "filter");
            const turbulence = document.createElementNS(svgNamespace, "feTurbulence");
            const displacement = document.createElementNS(svgNamespace, "feDisplacementMap");

            filterSvg.classList.add("water-filter");
            filterSvg.setAttribute("aria-hidden", "true");
            distortionFilter.setAttribute("id", "water-ripple-distortion");
            distortionFilter.setAttribute("x", "-15%");
            distortionFilter.setAttribute("y", "-15%");
            distortionFilter.setAttribute("width", "130%");
            distortionFilter.setAttribute("height", "130%");
            turbulence.setAttribute("type", "fractalNoise");
            turbulence.setAttribute("baseFrequency", "0.018");
            turbulence.setAttribute("numOctaves", "2");
            turbulence.setAttribute("seed", "4");
            turbulence.setAttribute("result", "water-noise");
            displacement.setAttribute("in", "SourceGraphic");
            displacement.setAttribute("in2", "water-noise");
            displacement.setAttribute("scale", "6");
            displacement.setAttribute("xChannelSelector", "R");
            displacement.setAttribute("yChannelSelector", "G");
            distortionFilter.append(turbulence, displacement);
            filterDefinitions.append(distortionFilter);
            filterSvg.append(filterDefinitions);
            overlay.append(filterSvg);

            const bubbles = [
                [-64, -112, 16, 0, 560, 42],
                [-38, -146, 12, 55, 680, 68],
                [-12, -96, 20, 20, 540, 48],
                [18, -132, 13, 85, 760, 82],
                [45, -105, 17, 35, 620, 55],
                [67, -158, 10, 110, 700, 95],
                [-76, -174, 11, 140, 600, 62],
                [4, -182, 14, 70, 740, 76]
            ];

            overlay.style.setProperty("--origin-x", `${originX}px`);
            overlay.style.setProperty("--origin-y", `${originY}px`);
            bubbles.forEach(([offsetX, offsetY, size, delay, duration, lift]) => {
                const bubble = document.createElement("span");
                bubble.className = "water-bubble";
                bubble.style.setProperty("--bubble-left", `${originX + offsetX}px`);
                bubble.style.setProperty("--bubble-top", `${originY + offsetY}px`);
                bubble.style.setProperty("--bubble-size", `${size}px`);
                bubble.style.setProperty("--bubble-delay", `${delay}ms`);
                bubble.style.setProperty("--bubble-duration", `${duration}ms`);
                bubble.style.setProperty("--bubble-lift", `${-lift}px`);
                overlay.append(bubble);
            });
            transitionDuration = 880;
        }

        document.body.append(overlay);
        window.requestAnimationFrame(() => overlay.classList.add("is-active"));
        window.setTimeout(() => window.location.assign(destination.href), transitionDuration);
    });
}

if (!reducedMotion) {
    document.querySelectorAll(".choice-card, .service-card, .head-office-card, .internship-location-card, .vision-card, .biodata-grid > div, .learning-card").forEach(card => {
        card.classList.add("card-tilt");
        card.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse") {
                return;
            }

            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            card.style.setProperty("--pointer-x", `${Math.round(x * 100)}%`);
            card.style.setProperty("--pointer-y", `${Math.round(y * 100)}%`);
            card.style.setProperty("--tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`);
            card.style.setProperty("--tilt-y", `${((x - 0.5) * 8).toFixed(2)}deg`);
        });
        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
            card.style.setProperty("--pointer-x", "50%");
            card.style.setProperty("--pointer-y", "50%");
        });
    });
}

const learningDialog = document.getElementById("learningModal");
if (learningDialog && typeof learningDialog.showModal === "function") {
    const learningModalTitle = learningDialog.querySelector("#learning-modal-title");
    const learningModalIcon = learningDialog.querySelector(".learning-modal-icon");
    const learningModalBody = learningDialog.querySelector("#learning-modal-body");
    const learningCards = [...document.querySelectorAll(".learning-card[data-learning-content]")];
    const closeLearningButtons = learningDialog.querySelectorAll(".learning-modal-x, .learning-modal-close");
    let activeLearningCard = null;
    let closeLearningTimer = 0;
    let learningOpenPending = false;

    if (!learningModalTitle || !learningModalIcon || !learningModalBody || !closeLearningButtons.length) {
        throw new Error("Struktur dialog pengetahuan magang tidak lengkap.");
    }

    const openLearningDialog = card => {
        const contentTemplate = document.getElementById(card.dataset.learningContent);
        const cardTitle = card.querySelector(".learning-card-title");
        const cardIcon = card.querySelector(".learning-card-icon svg");

        if (!(contentTemplate instanceof HTMLTemplateElement) || !cardTitle || !cardIcon) {
            throw new Error(`Konten dialog tidak lengkap untuk kartu "${card.dataset.learningContent}".`);
        }

        activeLearningCard = card;
        learningModalTitle.textContent = cardTitle.textContent;
        learningModalIcon.replaceChildren(cardIcon.cloneNode(true));
        learningModalBody.replaceChildren(contentTemplate.content.cloneNode(true));
        card.setAttribute("aria-expanded", "true");
        learningDialog.showModal();
        document.body.classList.add("learning-modal-open");
        window.requestAnimationFrame(() => learningDialog.classList.add("is-open"));
    };

    const closeLearningDialog = () => {
        if (!learningDialog.open || learningDialog.classList.contains("is-closing")) {
            return;
        }

        learningDialog.classList.remove("is-open");
        learningDialog.classList.add("is-closing");
        closeLearningTimer = window.setTimeout(() => {
            closeLearningTimer = 0;
            if (learningDialog.open) {
                learningDialog.close();
            }
        }, reducedMotion ? 0 : 210);
    };

    learningDialog.addEventListener("cancel", event => {
        event.preventDefault();
        closeLearningDialog();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && learningDialog.open) {
            event.preventDefault();
            closeLearningDialog();
        }
    });

    learningDialog.addEventListener("click", event => {
        if (event.target === learningDialog) {
            closeLearningDialog();
        }
    });

    learningDialog.addEventListener("close", () => {
        if (closeLearningTimer) {
            window.clearTimeout(closeLearningTimer);
            closeLearningTimer = 0;
        }
        document.body.classList.remove("learning-modal-open");
        learningDialog.classList.remove("is-open", "is-closing");
        if (activeLearningCard) {
            activeLearningCard.setAttribute("aria-expanded", "false");
            activeLearningCard.focus();
            activeLearningCard = null;
        }
    });

    closeLearningButtons.forEach(button => button.addEventListener("click", closeLearningDialog));

    learningCards.forEach(card => {
        card.addEventListener("click", event => {
            if (learningDialog.open || learningOpenPending) {
                return;
            }

            learningOpenPending = true;
            const bounds = card.getBoundingClientRect();
            const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left;
            const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top;
            card.style.setProperty("--ripple-x", `${x}px`);
            card.style.setProperty("--ripple-y", `${y}px`);
            card.classList.remove("is-rippling");
            window.requestAnimationFrame(() => card.classList.add("is-rippling"));
            window.setTimeout(() => card.classList.remove("is-rippling"), reducedMotion ? 0 : 560);

            window.setTimeout(() => {
                learningOpenPending = false;
                openLearningDialog(card);
            }, reducedMotion ? 0 : 110);
        });
    });
}

const statisticCounters = [...document.querySelectorAll(".stat-counter[data-count]")];
if (!reducedMotion && statisticCounters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }

            const counter = entry.target;
            const target = Number(counter.dataset.count);
            if (!Number.isFinite(target) || target < 0) {
                throw new Error(`Nilai statistik tidak valid: "${counter.dataset.count}".`);
            }

            counterObserver.unobserve(counter);
            const duration = 1250;
            const startTime = performance.now();
            counter.textContent = "0";

            const updateCounter = timestamp => {
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                counter.textContent = String(Math.round(target * easedProgress));

                if (progress < 1) {
                    window.requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = String(target);
                    counter.classList.add("is-counted");
                }
            };

            window.requestAnimationFrame(updateCounter);
        });
    }, { threshold: 0.45 });

    statisticCounters.forEach(counter => counterObserver.observe(counter));
}

const sectionLinks = [...document.querySelectorAll('.main-header nav a[href^="#"]')];
const navigableSections = sectionLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

sectionLinks.forEach(link => {
    link.addEventListener("click", () => {
        sectionLinks.forEach(item => item.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "location");
        const target = document.querySelector(link.getAttribute("href"));
        if (target && revealObserver) {
            target.classList.add("is-visible");
            revealObserver.unobserve(target);
        }
    });
});

if (sectionLinks.length && navigableSections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

        if (visibleSections.length) {
            const activeId = visibleSections[0].target.id;
            sectionLinks.forEach(link => {
                if (link.hash === `#${activeId}`) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }
    }, {
        rootMargin: "-20% 0px -66% 0px",
        threshold: 0
    });

    navigableSections.forEach(section => sectionObserver.observe(section));
}

if (activityList && searchInput) {
    const currentPerson = document.body.dataset.person;
    const activities = activityData[currentPerson];

    if (!activities) {
        throw new Error(`Data aktivitas tidak ditemukan untuk profil "${currentPerson}".`);
    }

    function showActivities(keyword = "") {
        const searchTerm = keyword.trim().toLocaleLowerCase("id");
        const filtered = activities.filter(item =>
            [item.tanggal, item.aktivitas, item.deskripsi, item.hasil]
                .some(value => value.toLocaleLowerCase("id").includes(searchTerm))
        );

        if (revealObserver) {
            activityList.querySelectorAll(".activity-card").forEach(card => revealObserver.unobserve(card));
        }
        activityList.replaceChildren();

        if (filtered.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "Kegiatan tidak ditemukan.";
            activityList.append(emptyMessage);
            return;
        }

        filtered.forEach((item, index) => {
            const card = document.createElement("article");
            card.className = "activity-card";

            const title = document.createElement("h3");
            title.textContent = item.aktivitas;
            card.append(title);

            [
                ["Tanggal", item.tanggal, "activity-date"],
                ["Deskripsi", item.deskripsi],
                ["Hasil", item.hasil]
            ].forEach(([label, value, className = ""]) => {
                const paragraph = document.createElement("p");
                if (className) {
                    paragraph.className = className;
                }
                const labelElement = document.createElement("b");
                labelElement.textContent = `${label}: `;
                paragraph.append(labelElement, document.createTextNode(value));
                card.append(paragraph);
            });

            activityList.append(card);
            if (revealObserver) {
                card.classList.add("reveal");
                card.style.transitionDelay = `${(index % 5) * 55}ms`;
                revealObserver.observe(card);
            }
        });
        revealElementsInViewport();
    }

    searchInput.addEventListener("input", event => {
        showActivities(event.currentTarget.value);
    });

    showActivities();
}

const galleryItems = [...document.querySelectorAll(".gallery-item")];

if (galleryItems.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Pratinjau foto dokumentasi");

    const closeButton = document.createElement("button");
    closeButton.className = "gallery-lightbox-close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Tutup pratinjau foto");

    const lightboxImage = document.createElement("img");
    lightboxImage.alt = "";

    lightbox.append(closeButton, lightboxImage);
    document.body.append(lightbox);

    let lastFocusedItem = null;
    let lightboxZoom = 100;
    let lightboxPanX = 0;
    let lightboxPanY = 0;
    let activePointerId = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let panStartX = 0;
    let panStartY = 0;

    const clampLightboxPan = (offset, imageSize, viewportSize) => {
        const maxOffset = Math.max(0, (imageSize * lightboxZoom / 100 - viewportSize) / 2);
        return Math.min(maxOffset, Math.max(-maxOffset, offset));
    };

    const updateLightboxPan = () => {
        const viewportWidth = lightbox.clientWidth - 48;
        const viewportHeight = lightbox.clientHeight - 48;
        lightboxPanX = clampLightboxPan(lightboxPanX, lightboxImage.offsetWidth, viewportWidth);
        lightboxPanY = clampLightboxPan(lightboxPanY, lightboxImage.offsetHeight, viewportHeight);
        lightboxImage.style.transform = `translate3d(${lightboxPanX}px, ${lightboxPanY}px, 0) scale(${lightboxZoom / 100})`;
    };

    const setLightboxZoom = nextZoom => {
        lightboxZoom = Math.min(300, Math.max(50, nextZoom));
        updateLightboxPan();
    };

    const resetLightboxPan = () => {
        lightboxPanX = 0;
        lightboxPanY = 0;
        updateLightboxPan();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.classList.remove("lightbox-open");
        lightboxImage.removeAttribute("src");
        resetLightboxPan();
        setLightboxZoom(100);
        if (lastFocusedItem) {
            lastFocusedItem.focus();
        }
    };

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const image = item.querySelector("img");
            lastFocusedItem = item;
            lightboxImage.src = item.dataset.full;
            lightboxImage.alt = image ? image.alt : "Foto dokumentasi magang";
            resetLightboxPan();
            setLightboxZoom(100);
            lightbox.hidden = false;
            document.body.classList.add("lightbox-open");
            closeButton.focus();
        });
    });

    lightboxImage.addEventListener("load", updateLightboxPan);
    lightboxImage.addEventListener("wheel", event => {
        event.preventDefault();
        setLightboxZoom(lightboxZoom + (event.deltaY < 0 ? 25 : -25));
    }, { passive: false });
    lightboxImage.addEventListener("pointerdown", event => {
        if (lightboxZoom <= 100 || event.button !== 0) {
            return;
        }

        event.preventDefault();
        activePointerId = event.pointerId;
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        panStartX = lightboxPanX;
        panStartY = lightboxPanY;
        lightboxImage.classList.add("is-panning");
        lightboxImage.setPointerCapture(event.pointerId);
    });
    lightboxImage.addEventListener("pointermove", event => {
        if (event.pointerId !== activePointerId) {
            return;
        }

        lightboxPanX = panStartX + event.clientX - pointerStartX;
        lightboxPanY = panStartY + event.clientY - pointerStartY;
        updateLightboxPan();
    });
    const stopLightboxPan = event => {
        if (event.pointerId !== activePointerId) {
            return;
        }

        activePointerId = null;
        lightboxImage.classList.remove("is-panning");
    };
    lightboxImage.addEventListener("pointerup", stopLightboxPan);
    lightboxImage.addEventListener("pointercancel", stopLightboxPan);
    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !lightbox.hidden) {
            closeLightbox();
        }
    });
}
