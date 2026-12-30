(function () {
  "use strict";

  /* =========================================================
     Supabase configuration
     Uses the same Prayer Tracker project as the Android app.
     Run supabase/reviews.sql once in the Supabase SQL editor
     to create the reviews table and its public policies.
     ========================================================= */
  const SUPABASE_URL = "https://muoaftmxukqvpdonfpai.supabase.co";
  const SUPABASE_KEY = "sb_publishable_6a8R9SdiLhvEplixwO6J8g_E5QCtNX1";
  const REVIEWS_TABLE = "reviews";
  const supabaseHeaders = {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + SUPABASE_KEY
  };

  const copy = {
    ar: {
      navFeatures: "المميزات",
      navDownload: "التحميل",
      navReviews: "التقييم",
      navDeveloper: "المطوّر",
      getApp: "احصل على التطبيق",
      menuLabel: "القائمة",
      mainNavLabel: "التنقل الرئيسي",
      switchToEnglish: "Switch to English",
      switchToArabic: "التبديل إلى العربية",
      eyebrow: "عبادتك تستحق متابعة واعية",
      heroTitle: "حافظ على صلاتك<br><em>وتابع تقدّمك كل يوم</em>",
      heroText: "متتبع الصلاة يساعدك على تسجيل صلواتك اليومية، ومراجعة إحصاءاتك، وبناء عادة أكثر انتظاماً — ببساطة وخصوصية.",
      downloadNow: "حمّل التطبيق",
      tryWeb: "جرّبه على الويب",
      heroNote: "واجهة بسيطة · متابعة يومية · إحصاءات واضحة",
      dailyProgress: "تقدّمك اليومي",
      keepGoing: "استمر، خطوة كل يوم",
      featuresEyebrow: "مصمّم للبساطة والاستمرارية",
      featuresTitle: "كل ما تحتاجه <em>في مكان واحد</em>",
      featuresText: "أدوات عملية تساعدك على متابعة يومك دون تعقيد أو تشتيت.",
      f1Title: "متابعة الصلوات اليومية",
      f1Text: "سجّل حالة الصلوات الخمس لكل يوم، وارجع إلى الأيام السابقة عند الحاجة.",
      f2Title: "إحصاءات شهرية وسنوية",
      f2Text: "شاهد ملخص أدائك وتعرّف على تقدّمك عبر رسوم ومؤشرات واضحة.",
      f3Title: "تذكير نهاية اليوم",
      f3Text: "فعّل تذكيراً في الوقت الذي تختاره إذا بقيت صلوات غير مسجّلة.",
      f4Title: "مزامنة ونسخ احتياطي",
      f4Text: "استخدم حسابك لمزامنة بياناتك بين أجهزتك، مع إمكانية تصديرها واستيرادها.",
      f5Title: "تجربة تناسبك",
      f5Text: "اختر اللغة والمظهر المناسبين لك، مع خيارات تخصيص عملية.",
      f6Title: "خصوصية ومرونة",
      f6Text: "يمكنك استخدام التطبيق كضيف، وتبقى سجلاتك محفوظة محلياً على جهازك أيضاً.",
      downloadEyebrow: "ابدأ رحلتك اليوم",
      downloadTitle: "متتبع الصلاة<br><em>رفيق يومك</em>",
      downloadText: "حمّل إصدار Android أو افتح نسخة الويب مباشرة من المتصفح.",
      downloadApk: "تحميل APK للأندرويد",
      version: "الإصدار 3.4.0 · Android APK",
      reviewsEyebrow: "رأيك يصنع الفرق",
      reviewsTitle: "كيف كانت <em>تجربتك؟</em>",
      reviewsText: "يسعدني معرفة رأيك أو أي اقتراح يساعد على تطوير التطبيق.",
      yourRating: "تقييمك للتطبيق",
      yourName: "اسمك (اختياري)",
      yourOpinion: "رأيك أو ملاحظتك (اختياري)",
      sendFeedback: "إرسال الملاحظة",
      sendingFeedback: "جارٍ الإرسال…",
      feedbackNote: " ",
      feedbackSuccess: "شكراً لك! تم حفظ تقييمك بنجاح.",
      feedbackError: "تعذّر إرسال تقييمك الآن. حاول مرة أخرى.",
      ratingRequired: "اختر تقييماً بالنجوم أولاً.",
      reviewsPanelEyebrow: "آراء المستخدمين",
      reviewsPanelTitle: "تقييمات من جرّبوا التطبيق",
      loadingReviews: "جارٍ تحميل التقييمات…",
      reviewsEmpty: "لا توجد تقييمات منشورة بعد. كن أول من يشارك رأيه.",
      reviewsUnavailable: "تعذّر تحميل التقييمات حالياً. حاول تحديث الصفحة.",
      guestName: "زائر",
      devEyebrow: "خلف هذا التطبيق",
      devTitle: "أهلاً، أنا <em>أحمد خليل</em>",
      devBio: "مصمم هويات بصرية ومواقع شخصية. أحوّل الأفكار إلى حضور بصري واضح ومتناسق، وأبني هويات ومواقع تساعد المشاريع على الظهور باحترافية.",
      devAppText: "متتبع الصلاة مشروع أعمل على تطويره ليكون أداة بسيطة وعملية لمتابعة الصلوات اليومية.",
      socialLabel: "حسابات التواصل",
      personalSite: 'زيارة موقعي الشخصي · <span dir="ltr">AhmadKhalel.com</span>',
      devCta: "تحتاج موقعاً شخصياً أو تطبيقاً؟ تواصل مع المطور",
      devEmail: "Ahmd_Khleel@proton.me",
      devWhatsapp: "+963964682330",
      terms: "الشروط والأحكام",
      privacy: "سياسة الخصوصية",
      backTop: "العودة للأعلى",
      backToHome: "العودة إلى الرئيسية",
      privacyEyebrow: "الخصوصية والشفافية",
      termsEyebrow: "الشروط والوضوح",
      notFoundEyebrow: "الصفحة غير موجودة",
      notFoundTitle: "هذه الصفحة أخذت طريقًا آخر.",
      notFoundText: "يبدو أن الرابط الذي وصلت إليه غير موجود أو تغيّر. يمكنك العودة إلى الصفحة الرئيسية، أو تحميل التطبيق، أو مراجعة صفحات السياسات.",
      backHome: "العودة إلى الرئيسية",
      downloadApp: "تحميل التطبيق",
      viewPrivacy: "سياسة الخصوصية",
      viewTerms: "الشروط والأحكام",
      namePlaceholder: "اسمك (اختياري)",
      opinionPlaceholder: "اكتب رأيك أو ملاحظتك هنا..."
    },
    en: {
      navFeatures: "Features",
      navDownload: "Download",
      navReviews: "Reviews",
      navDeveloper: "Developer",
      getApp: "Get the app",
      menuLabel: "Menu",
      mainNavLabel: "Main navigation",
      switchToEnglish: "Switch to English",
      switchToArabic: "Switch to Arabic",
      eyebrow: "A mindful way to stay consistent",
      heroTitle: "Stay connected to prayer<br><em>one day at a time</em>",
      heroText: "Prayer Tracker helps you log your daily prayers, review your progress, and build a more consistent routine — simply and privately.",
      downloadNow: "Download app",
      tryWeb: "Try the web app",
      heroNote: "Simple interface · Daily tracking · Clear insights",
      dailyProgress: "Today's progress",
      keepGoing: "Keep going, one step at a time",
      featuresEyebrow: "Designed for clarity and consistency",
      featuresTitle: "Everything you need <em>in one place</em>",
      featuresText: "Practical tools to help you stay aware of your day without clutter or distractions.",
      f1Title: "Daily prayer tracking",
      f1Text: "Log the status of all five prayers each day and revisit previous days whenever you need.",
      f2Title: "Monthly and yearly insights",
      f2Text: "Review your performance through clear summaries, charts, and indicators.",
      f3Title: "End-of-day reminder",
      f3Text: "Set a reminder at your preferred time if any prayers remain unlogged.",
      f4Title: "Sync and backup",
      f4Text: "Sign in to sync your data across devices, and export or import your records.",
      f5Title: "A personal experience",
      f5Text: "Choose your preferred language and appearance, with practical customization options.",
      f6Title: "Privacy and flexibility",
      f6Text: "Use the app as a guest while keeping your records stored locally on your device too.",
      downloadEyebrow: "Start your journey today",
      downloadTitle: "Prayer Tracker<br><em>your daily companion</em>",
      downloadText: "Download the Android app or open the web version directly in your browser.",
      downloadApk: "Download Android APK",
      version: "Version 3.4.0 · Android APK",
      reviewsEyebrow: "Your feedback matters",
      reviewsTitle: "How was your <em>experience?</em>",
      reviewsText: "I'd love to hear your thoughts or suggestions to help improve the app.",
      yourRating: "Rate the app",
      yourName: "Your name (optional)",
      yourOpinion: "Your review or feedback (optional)",
      sendFeedback: "Send feedback",
      sendingFeedback: "Sending…",
      feedbackNote: " ",
      feedbackSuccess: "Thank you! Your review has been saved.",
      feedbackError: "Couldn't send your review right now. Please try again.",
      ratingRequired: "Please select a star rating first.",
      reviewsPanelEyebrow: "Community reviews",
      reviewsPanelTitle: "What people are saying",
      loadingReviews: "Loading reviews…",
      reviewsEmpty: "No published reviews yet. Be the first to share your thoughts.",
      reviewsUnavailable: "Reviews couldn't be loaded right now. Try refreshing the page.",
      guestName: "Guest",
      devEyebrow: "The person behind the app",
      devTitle: "Hello, I'm <em>Ahmad Khaleel</em>",
      devBio: "Visual identity and personal website designer. I turn ideas into a clear, consistent visual presence, with identities and sites that help projects look professional.",
      devAppText: "Prayer Tracker is a project I'm building to provide a simple, practical way to keep track of daily prayers.",
      socialLabel: "Social media",
      personalSite: 'Visit my personal website · <span dir="ltr">AhmadKhalel.com</span>',
      devCta: "Need a personal website or an app? Get in touch with the developer.",
      devEmail: "Ahmd_Khleel@proton.me",
      devWhatsapp: "+963964682330",
      terms: "Terms & Conditions",
      privacy: "Privacy Policy",
      backTop: "Back to top",
      backToHome: "Back to home",
      privacyEyebrow: "Privacy & transparency",
      termsEyebrow: "Clear terms",
      notFoundEyebrow: "Page not found",
      notFoundTitle: "This page took a different path.",
      notFoundText: "The link you followed may be broken or the page may have moved. You can head back home, download the app, or review our policies.",
      backHome: "Back to home",
      downloadApp: "Download app",
      viewPrivacy: "Privacy Policy",
      viewTerms: "Terms & Conditions",
      namePlaceholder: "Your name (optional)",
      opinionPlaceholder: "Write your review or feedback..."
    }
  };

  const LANG_KEY = "pt-site-language";
  const root = document.documentElement;
  const langSwitch = document.getElementById("langSwitch");
  const menuToggle = document.getElementById("menuToggle");
  const siteHeader = document.getElementById("siteHeader");
  const metaDesc = document.querySelector('meta[name="description"]');
  const feedbackStatus = document.getElementById("feedbackStatus");
  let lang = "ar";
  let statusKey = null;
  let statusType = "";
  let reviews = [];
  let reviewsStatus = "loading";

  function readLang() {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      return stored === "ar" || stored === "en" ? stored : null;
    } catch (err) {
      return null;
    }
  }

  function saveLang(value) {
    try {
      localStorage.setItem(LANG_KEY, value);
    } catch (err) {
      /* storage can be unavailable in private mode */
    }
  }

  lang = readLang() || ((navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en");

  function reviewsCountText(count) {
    if (lang === "ar") {
      if (count === 0) return "لا توجد تقييمات بعد";
      if (count === 1) return "بناءً على تقييم واحد";
      if (count === 2) return "بناءً على تقييمين";
      if (count >= 3 && count <= 10) return "بناءً على " + count + " تقييمات";
      return "بناءً على " + count + " تقييماً";
    }
    return "Based on " + count + (count === 1 ? " review" : " reviews");
  }

  function createStarIcon(active) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (!active) svg.classList.add("off");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z");
    svg.appendChild(path);
    return svg;
  }

  function renderStars(container, value) {
    if (!container) return;
    container.textContent = "";
    for (let i = 1; i <= 5; i++) container.appendChild(createStarIcon(i <= value));
  }

  function buildReviewCard(review) {
    const dict = copy[lang];
    const card = document.createElement("article");
    card.className = "review-card";

    const top = document.createElement("div");
    top.className = "review-top";

    const author = document.createElement("span");
    author.className = "review-author";
    author.textContent = (review.name && String(review.name).trim()) || dict.guestName;

    const date = document.createElement("time");
    date.className = "review-date";
    if (review.created_at) {
      date.dateTime = review.created_at;
      const parsed = new Date(review.created_at);
      if (!isNaN(parsed.getTime())) {
        try {
          date.textContent = new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en", {
            year: "numeric",
            month: "short",
            day: "numeric"
          }).format(parsed);
        } catch (err) {
          date.textContent = parsed.toLocaleDateString();
        }
      }
    }

    top.appendChild(author);
    top.appendChild(date);
    card.appendChild(top);

    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", lang === "ar" ? "التقييم " + (Number(review.rating) || 0) + " من 5" : (Number(review.rating) || 0) + " out of 5 stars");
    renderStars(stars, Number(review.rating) || 0);
    card.appendChild(stars);

    if (review.message && String(review.message).trim()) {
      const text = document.createElement("p");
      text.className = "review-text";
      text.textContent = String(review.message).trim();
      card.appendChild(text);
    }

    return card;
  }

  function renderReviews() {
    const list = document.getElementById("reviewsList");
    if (!list) return;
    const dict = copy[lang];
    const avgEl = document.getElementById("averageRating");
    const starsEl = document.getElementById("averageStars");
    const countEl = document.getElementById("reviewsCount");

    list.textContent = "";

    if (reviewsStatus === "loading") {
      if (avgEl) avgEl.textContent = "—";
      renderStars(starsEl, 0);
      if (countEl) countEl.textContent = dict.loadingReviews;
      const loading = document.createElement("p");
      loading.className = "reviews-state";
      loading.textContent = dict.loadingReviews;
      list.appendChild(loading);
      return;
    }

    if (reviewsStatus === "error") {
      if (avgEl) avgEl.textContent = "—";
      renderStars(starsEl, 0);
      if (countEl) countEl.textContent = dict.reviewsUnavailable;
      const error = document.createElement("p");
      error.className = "reviews-state";
      error.textContent = dict.reviewsUnavailable;
      list.appendChild(error);
      return;
    }

    if (!reviews.length) {
      if (avgEl) avgEl.textContent = "—";
      renderStars(starsEl, 0);
      if (countEl) countEl.textContent = reviewsCountText(0);
      const empty = document.createElement("p");
      empty.className = "reviews-state";
      empty.textContent = dict.reviewsEmpty;
      list.appendChild(empty);
      return;
    }

    const count = reviews.length;
    const average = reviews.reduce(function (sum, review) {
      return sum + (Number(review.rating) || 0);
    }, 0) / count;

    if (avgEl) avgEl.textContent = average.toFixed(1);
    renderStars(starsEl, Math.round(average));
    if (countEl) countEl.textContent = reviewsCountText(count);

    reviews.forEach(function (review) {
      list.appendChild(buildReviewCard(review));
    });
  }

  async function loadReviews() {
    reviewsStatus = "loading";
    renderReviews();
    try {
      const url = SUPABASE_URL + "/rest/v1/" + REVIEWS_TABLE +
        "?select=id,name,rating,message,created_at&is_published=eq.true&order=created_at.desc&limit=1000";
      const response = await fetch(url, { headers: supabaseHeaders, cache: "no-store" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const data = await response.json();
      reviews = Array.isArray(data) ? data : [];
      reviewsStatus = "loaded";
    } catch (err) {
      console.warn("Reviews could not be loaded:", err);
      reviews = [];
      reviewsStatus = "error";
    }
    renderReviews();
  }

  function showFormStatus(key, type) {
    statusKey = key || null;
    statusType = type || "";
    if (!feedbackStatus) return;
    if (!statusKey) {
      feedbackStatus.hidden = true;
      feedbackStatus.textContent = "";
      feedbackStatus.className = "form-status";
      return;
    }
    feedbackStatus.hidden = false;
    feedbackStatus.className = "form-status" + (statusType ? " " + statusType : "");
    feedbackStatus.textContent = copy[lang][statusKey] || "";
  }

  function setLanguage(next) {
    if (next !== "ar" && next !== "en") next = "ar";
    lang = next;
    saveLang(lang);
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = copy[lang];
    document.querySelectorAll("[data-i]").forEach(function (el) {
      const value = dict[el.dataset.i];
      if (value !== undefined) el.innerHTML = value;
    });

    const nameInput = document.getElementById("reviewName");
    if (nameInput) nameInput.placeholder = dict.namePlaceholder;
    const textInput = document.getElementById("reviewText");
    if (textInput) textInput.placeholder = dict.opinionPlaceholder;

    if (langSwitch) {
      langSwitch.textContent = lang === "ar" ? "EN" : "AR";
      const label = lang === "ar" ? dict.switchToEnglish : dict.switchToArabic;
      langSwitch.setAttribute("aria-label", label);
      langSwitch.setAttribute("title", label);
    }
    if (menuToggle) menuToggle.setAttribute("aria-label", dict.menuLabel);
    const nav = document.getElementById("siteNav");
    if (nav) nav.setAttribute("aria-label", dict.mainNavLabel);
    const social = document.querySelector(".dev-social");
    if (social) social.setAttribute("aria-label", dict.socialLabel);

    const body = document.body;
    const title = lang === "ar" ? body.dataset.titleAr : body.dataset.titleEn;
    if (title) document.title = title;
    const desc = lang === "ar" ? body.dataset.descAr : body.dataset.descEn;
    if (desc && metaDesc) metaDesc.setAttribute("content", desc);

    starButtons.forEach(function (button) {
      const value = Number(button.dataset.star);
      button.setAttribute("aria-label", lang === "ar" ? "تقييم " + value + " من 5" : value + " out of 5 stars");
    });

    showFormStatus(statusKey, statusType);
    renderReviews();
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (langSwitch) {
    langSwitch.addEventListener("click", function () {
      setLanguage(lang === "ar" ? "en" : "ar");
    });
  }

  /* ---------- Header: scroll state, mobile menu ---------- */
  function closeMenu() {
    document.body.classList.remove("menu-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      const open = document.body.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    const closeOnOutside = function (event) {
      if (!document.body.classList.contains("menu-open")) return;
      const target = event.target;
      if (target && target.closest && (target.closest("#menuToggle") || target.closest("#siteNav"))) return;
      closeMenu();
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("touchstart", closeOnOutside, { passive: true });
    document.addEventListener("click", closeOnOutside);

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
    window.addEventListener("scroll", function () {
      if (document.body.classList.contains("menu-open")) closeMenu();
    }, { passive: true });
  }

  document.querySelectorAll(".main-nav a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  if (siteHeader) {
    const onScroll = function () {
      siteHeader.classList.toggle("scrolled", window.scrollY > 6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Active nav link (home page) ---------- */
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  const navSections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(Boolean);

  if (navSections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    navSections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Ripple on every clickable control ---------- */
  const RIPPLE_SELECTOR = ".btn,.nav-cta,.main-nav a,.lang-switch,.menu-toggle,.social-icon,.social-handle,.stars button,.legal-back,.back-top,.legal-links a";
  document.addEventListener("pointerdown", function (event) {
    if (event.button !== undefined && event.button !== 0) return;
    const el = event.target.closest(RIPPLE_SELECTOR);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
    ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
    el.appendChild(ripple);
    ripple.addEventListener("animationend", function () { ripple.remove(); });
    window.setTimeout(function () { if (ripple.parentNode) ripple.remove(); }, 900);
  });

  /* ---------- Reveal sections on scroll ---------- */
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealEls = Array.prototype.slice.call(document.querySelectorAll(".section-heading,.feature-grid,.download-card,.feedback-grid,.developer-inner"));
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  /* ---------- Star rating & Supabase-backed feedback form ---------- */
  let rating = 0;
  let feedbackSubmitting = false;
  const starButtons = Array.prototype.slice.call(document.querySelectorAll("[data-star]"));

  function drawStars() {
    starButtons.forEach(function (button) {
      const active = Number(button.dataset.star) <= rating;
      button.classList.toggle("active", active);
      button.setAttribute("aria-checked", String(active));
    });
  }

  starButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      rating = Number(button.dataset.star);
      drawStars();
    });
  });

  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const dict = copy[lang];
      const nameInput = document.getElementById("reviewName");
      const textInput = document.getElementById("reviewText");
      const name = nameInput ? nameInput.value.trim() : "";
      const message = textInput ? textInput.value.trim() : "";

      if (!rating) {
        showFormStatus("ratingRequired", "error");
        return;
      }
      if (feedbackSubmitting) return;

      const submitBtn = document.getElementById("feedbackSubmit");
      const submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
      feedbackSubmitting = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = dict.sendingFeedback;
      showFormStatus(null, "");

      try {
        const response = await fetch(SUPABASE_URL + "/rest/v1/" + REVIEWS_TABLE, {
          method: "POST",
          headers: Object.assign({}, supabaseHeaders, {
            "Content-Type": "application/json",
            Prefer: "return=minimal"
          }),
          body: JSON.stringify({
            name: name || null,
            rating: rating,
            message: message || null
          })
        });
        if (!response.ok) {
          let detail = "";
          try { detail = await response.text(); } catch (err) { /* ignore */ }
          throw new Error("HTTP " + response.status + " " + detail);
        }
        feedbackForm.reset();
        rating = 0;
        drawStars();
        showFormStatus("feedbackSuccess", "success");
        loadReviews();
      } catch (err) {
        console.warn("Review could not be saved:", err);
        showFormStatus("feedbackError", "error");
      } finally {
        feedbackSubmitting = false;
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = copy[lang].sendFeedback;
      }
    });
  }

  setLanguage(lang);
  loadReviews();
})();
