/**
 * ═══════════════════════════════════════════════════════════════════════
 *  إعدادات صفحة تنزيل تطبيق المراجعين — عيادة السند
 *  عدّل القيم أدناه بسهولة لتحديد رابط ملف APK وإضافة فيديو الشرح.
 * ═══════════════════════════════════════════════════════════════════════
 */
const APP_CONFIG = {
    // ── إعداد رابط تنزيل التطبيق عبر GitHub Releases ──────────────────────
    // الطريقة 1 (الأسهل): اكتب اسم الحساب والمستودع فقط مثل "username/elsanad-patient"
    // وسيتم استخدام رابط أحدث إصدار تلقائياً:
    // https://github.com/USERNAME/REPO/releases/latest/download/sanad-patient.apk
    githubRepo: "sanadsantementale-dotcom/sanadsantementale-dotcom.github.io",
    apkFileName: "sanad-patient.apk",

    // الطريقة 2: أو ضع الرابط المباشر الكامل هنا (يتجاوز githubRepo عند تعبئته)
    // مثال: "https://github.com/USERNAME/REPO/releases/download/v1.0/sanad-patient.apk"
    apkUrl: "",

    appVersion: "1.0",
    minAndroid: "أندرويد 5.0 فأحدث",

    // إعداد فيديو الشرح:
    // 1) إذا كان لديك رابط يوتيوب: ضعه في youtubeUrl (مثال: "https://youtu.be/XXXX")
    // 2) أو ضع ملف فيديو MP4 باسم tutorial.mp4 داخل مجلد assets/ وسيعمل تلقائياً
    video: {
        youtubeUrl: "",
        mp4Path: "assets/tutorial.mp4",
        posterPath: "assets/logo.png"
    },

    // رقم واتساب أو هاتف العيادة للدعم (اختياري - اتركه فارغاً لإخفاء الزر)
    supportPhone: ""
};

document.addEventListener("DOMContentLoaded", () => {
    initAppMetadata();
    initDownloadButtons();
    initExplainerVideo();
    initFaqAccordion();
    initMobileNav();
    initSupportLink();
});

function initAppMetadata() {
    document.querySelectorAll("[data-app-version]").forEach((el) => {
        el.textContent = `الإصدار ${APP_CONFIG.appVersion}`;
    });
    document.querySelectorAll("[data-min-android]").forEach((el) => {
        el.textContent = APP_CONFIG.minAndroid;
    });
}

function resolveApkUrl() {
    const direct = (APP_CONFIG.apkUrl || "").trim();
    if (direct) return direct;

    const repo = (APP_CONFIG.githubRepo || "").trim().replace(/^\/+|\/+$/g, "");
    if (repo) {
        return `https://github.com/${repo}/releases/latest/download/${APP_CONFIG.apkFileName}`;
    }
    return "";
}

function initDownloadButtons() {
    const resolvedUrl = resolveApkUrl();
    const buttons = document.querySelectorAll("[data-download-apk]");
    buttons.forEach((btn) => {
        if (resolvedUrl) {
            btn.setAttribute("href", resolvedUrl);
            if (resolvedUrl.startsWith("http")) {
                // روابط GitHub Releases تعيد التوجيه لتحميل الملف مباشرة بدون الحاجة لسمة download
                btn.removeAttribute("download");
            } else {
                btn.setAttribute("download", APP_CONFIG.apkFileName);
            }
            btn.addEventListener("click", () => {
                showToast("بدأ تنزيل التطبيق — بعد الاكتمال افتح الملف واتبع خطوات التثبيت بالأسفل");
            });
        } else {
            btn.setAttribute("href", "#download");
            btn.removeAttribute("download");
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                showToast("يرجى إضافة اسم مستودع GitHub أو رابط الـ Release في ملف script.js");
            });
        }
    });
}

function initExplainerVideo() {
    const stage = document.getElementById("video-stage");
    const placeholder = document.getElementById("video-placeholder");
    if (!stage || !placeholder) return;

    const ytEmbed = toYouTubeEmbedUrl(APP_CONFIG.video.youtubeUrl);
    if (ytEmbed) {
        const iframe = document.createElement("iframe");
        iframe.src = ytEmbed;
        iframe.title = "فيديو شرح تثبيت واستخدام تطبيق عيادة السند";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        stage.innerHTML = "";
        stage.appendChild(iframe);
        return;
    }

    if (APP_CONFIG.video.mp4Path) {
        const video = document.createElement("video");
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        if (APP_CONFIG.video.posterPath) {
            video.poster = APP_CONFIG.video.posterPath;
        }
        const source = document.createElement("source");
        source.src = APP_CONFIG.video.mp4Path;
        source.type = "video/mp4";
        video.appendChild(source);

        // إذا لم يوجد ملف tutorial.mp4 بعد، نُبقي الواجهة التوضيحية الأنيقة
        video.addEventListener("loadedmetadata", () => {
            placeholder.style.display = "none";
            video.style.display = "block";
        });
        video.addEventListener("error", () => {
            video.remove();
            placeholder.style.display = "flex";
        });
        source.addEventListener("error", () => {
            video.remove();
            placeholder.style.display = "flex";
        });

        video.style.display = "none";
        stage.appendChild(video);
    }
}

function toYouTubeEmbedUrl(rawUrl) {
    if (!rawUrl || !rawUrl.trim()) return null;
    const url = rawUrl.trim();
    if (url.includes("youtube.com/embed/")) return url;

    const patterns = [
        /[?&]v=([a-zA-Z0-9_-]{6,})/,
        /youtu\.be\/([a-zA-Z0-9_-]{6,})/,
        /youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) {
            return `https://www.youtube.com/embed/${match[1]}?rel=0`;
        }
    }
    return null;
}

function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
        const btn = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!btn || !answer) return;

        btn.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");
            items.forEach((other) => {
                other.classList.remove("open");
                const otherAnswer = other.querySelector(".faq-answer");
                const otherBtn = other.querySelector(".faq-question");
                if (otherAnswer) otherAnswer.style.maxHeight = null;
                if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            });

            if (!isOpen) {
                item.classList.add("open");
                answer.style.maxHeight = `${answer.scrollHeight}px`;
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });
}

function initMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}

function initSupportLink() {
    const el = document.getElementById("support-link");
    if (!el) return;
    if (!APP_CONFIG.supportPhone) {
        el.style.display = "none";
        return;
    }
    const clean = APP_CONFIG.supportPhone.replace(/[^\d+]/g, "");
    el.href = `https://wa.me/${clean.replace(/^\+/, "")}`;
}

let toastTimer = null;
function showToast(text) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 5000);
}
