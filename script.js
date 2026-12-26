(function () {
  "use strict";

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
      heroTitle: "حافظ على صلاتك،<br><em>وتابع تقدّمك كل يوم.</em>",
      heroText: "متتبع الصلاة يساعدك على تسجيل صلواتك اليومية، ومراجعة إحصاءاتك، وبناء عادة أكثر انتظاماً — ببساطة وخصوصية.",
      downloadNow: "حمّل التطبيق",
      tryWeb: "جرّبه على الويب",
      heroNote: "واجهة بسيطة · متابعة يومية · إحصاءات واضحة",
      dailyProgress: "تقدّمك اليومي",
      keepGoing: "استمر، خطوة كل يوم",
      featuresEyebrow: "مصمّم للبساطة والاستمرارية",
      featuresTitle: "كل ما تحتاجه، <em>في مكان واحد.</em>",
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
      downloadTitle: "متتبع الصلاة،<br><em>رفيق يومك.</em>",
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
      feedbackNote: "يمكنك إرسال تقييمك عبر البريد الإلكتروني أو واتساب. الاسم والرأي اختياريان.",
      feedbackAsideTitle: "كل ملاحظة تساعدني على تحسين التجربة.",
      feedbackAsideText: "إذا واجهت مشكلة، أو لديك فكرة لميزة جديدة، أرسلها إليّ مباشرة.",
      emailLabel: "البريد الإلكتروني",
      whatsappLabel: "واتساب",
      devEyebrow: "خلف هذا التطبيق",
      devTitle: "أهلاً، أنا <em>أحمد خليل.</em>",
      devBio: "مصمم هويات بصرية ومواقع شخصية. أحوّل الأفكار إلى حضور بصري واضح ومتناسق، وأبني هويات ومواقع تساعد المشاريع على الظهور باحترافية.",
      devAppText: "متتبع الصلاة مشروع أعمل على تطويره ليكون أداة بسيطة وعملية لمتابعة الصلوات اليومية.",
      socialLabel: "حسابات التواصل",
      personalSite: "زيارة موقعي الشخصي",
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
      opinionPlaceholder: "اكتب رأيك أو ملاحظتك هنا...",
      ratingRequired: "اختر تقييماً بالنجوم أولاً.",
      mailSubject: "ملاحظات تطبيق متتبع الصلاة",
      mailIntro: "مرحباً أحمد،\n\nلدي ملاحظة حول تطبيق متتبع الصلاة:\n\n",
      nameLabel: "الاسم: ",
      rating: "التقييم: ",
      opinionLabel: "الرأي أو الملاحظة: ",
      chooserTitle: "كيف تفضّل إرسال تقييمك؟",
      sendEmail: "إرسال بالبريد",
      sendWhatsapp: "إرسال عبر واتساب",
      close: "إغلاق"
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
      heroTitle: "Stay connected to prayer,<br><em>one day at a time.</em>",
      heroText: "Prayer Tracker helps you log your daily prayers, review your progress, and build a more consistent routine — simply and privately.",
      downloadNow: "Download app",
      tryWeb: "Try the web app",
      heroNote: "Simple interface · Daily tracking · Clear insights",
      dailyProgress: "Today's progress",
      keepGoing: "Keep going, one step at a time",
      featuresEyebrow: "Designed for clarity and consistency",
      featuresTitle: "Everything you need, <em>in one place.</em>",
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
      downloadTitle: "Prayer Tracker,<br><em>your daily companion.</em>",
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
      feedbackNote: "Send your rating by email or WhatsApp. Your name and written review are optional.",
      feedbackAsideTitle: "Every note helps me make the experience better.",
      feedbackAsideText: "If you encounter an issue or have an idea for a new feature, send it directly to me.",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      devEyebrow: "The person behind the app",
      devTitle: "Hello, I'm <em>Ahmad Khaleel.</em>",
      devBio: "Visual identity and personal website designer. I turn ideas into a clear, consistent visual presence, with identities and sites that help projects look professional.",
      devAppText: "Prayer Tracker is a project I'm building to provide a simple, practical way to keep track of daily prayers.",
      socialLabel: "Social media",
      personalSite: "Visit my personal website",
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
      opinionPlaceholder: "Write your review or feedback...",
      ratingRequired: "Please select a star rating first.",
      mailSubject: "Prayer Tracker feedback",
      mailIntro: "Hello Ahmad,\n\nI'd like to share feedback about Prayer Tracker:\n\n",
      nameLabel: "Name: ",
      rating: "Rating: ",
      opinionLabel: "Review or feedback: ",
      chooserTitle: "How would you like to send your rating?",
      sendEmail: "Send by email",
      sendWhatsapp: "Send via WhatsApp",
      close: "Close"
    }
  };

  const LANG_KEY = "pt-site-language";
  const root = document.documentElement;
  const langSwitch = document.getElementById("langSwitch");
  const menuToggle = document.getElementById("menuToggle");
  const siteHeader = document.getElementById("siteHeader");
  const metaDesc = document.querySelector('meta[name="description"]');
  let chooser = null;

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

  let lang = readLang() || ((navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en");

  function closeChooser() {
    if (chooser) {
      chooser.remove();
      chooser = null;
    }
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

    closeChooser();
  }

  setLanguage(lang);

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
    document.addEventListener("click", function (event) {
      if (!document.body.classList.contains("menu-open")) return;
      if (event.target.closest(".site-header")) return;
      closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  document.querySelectorAll(".main-nav a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      closeChooser();
    }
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
  const RIPPLE_SELECTOR = ".btn,.nav-cta,.main-nav a,.lang-switch,.menu-toggle,.social-icon,.stars button,.legal-back,.back-top,.chooser-close,.legal-links a";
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

  /* ---------- Star rating & feedback form ---------- */
  let rating = 0;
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
    feedbackForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.getElementById("reviewName");
      const textInput = document.getElementById("reviewText");
      const name = nameInput ? nameInput.value.trim() : "";
      const message = textInput ? textInput.value.trim() : "";
      const dict = copy[lang];

      if (!rating) {
        alert(dict.ratingRequired);
        return;
      }

      let body = dict.mailIntro;
      if (name) body += dict.nameLabel + name + "\n";
      body += dict.rating + rating + "/5\n";
      if (message) body += dict.opinionLabel + message + "\n";
      body += "— Prayer Tracker 3.4.0";

      const subject = encodeURIComponent(dict.mailSubject);
      const encoded = encodeURIComponent(body);

      closeChooser();
      chooser = document.createElement("div");
      chooser.className = "send-chooser";
      chooser.setAttribute("role", "dialog");
      chooser.setAttribute("aria-modal", "true");
      chooser.setAttribute("aria-labelledby", "chooserTitle");
      chooser.innerHTML =
        '<div class="send-chooser-card">' +
          '<button type="button" class="chooser-close" aria-label="' + dict.close + '">×</button>' +
          '<h3 id="chooserTitle">' + dict.chooserTitle + '</h3>' +
          '<a class="btn primary chooser-btn" href="mailto:Ahmd_Khleel@proton.me?subject=' + subject + '&body=' + encoded + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '<span>' + dict.sendEmail + '</span>' +
          '</a>' +
          '<a class="btn whatsapp chooser-btn" href="https://wa.me/963964682330?text=' + encoded + '" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
            '<span>' + dict.sendWhatsapp + '</span>' +
          '</a>' +
        '</div>';

      chooser.addEventListener("click", function (ev) {
        if (ev.target === chooser || ev.target.closest(".chooser-close")) closeChooser();
      });
      document.body.appendChild(chooser);
      const closeButton = chooser.querySelector(".chooser-close");
      if (closeButton) closeButton.focus();
    });
  }
})();
