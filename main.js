 
    // ================= بيانات المشاريع الستة =================
    const PROJECTS_LIST = [
      {
        id: 1,
        title: "مستشفى قوس الأمل لطب الأطفال",
        category: "healthcare",
        categoryLabel: "المشاريع الصحية",
        viewsCount: 3,
        images: [
          "images/مستشفى الواجهة الرئيسية وقوس الألوان (Rainbow of Hope).jpg",
          "images/مستشفى مدخل تقوي وقسم الأشعة والتصوير .jpg",
          "images/مستشفى المسقط العلوي والساحات والحدائق الداخلية.jpg"
        ],
        viewTitles: [
          "الواجهة الرئيسية وقوس الألوان (Rainbow of Hope)",
          "مدخل تقوي وقسم الأشعة والتصوير",
          "المسقط العلوي والساحات والحدائق الداخلية"
        ],
        summary: "تصميم طبي إنساني متخصص لطب الأطفال يجمع بين واجهة ترحيبية بقوس ألوان مبهج، مداخل واضحة للأقسام الطبية، وحدائق خضراء داخلية مريحة.",
        palette: ["#c89d45", "#2c7da0", "#52b788", "#e9c46a"]
      },
      {
        id: 2,
        title: "إذاعة move",
        category: "media",
        categoryLabel: "الاستوديوهات والإعلام",
        viewsCount: 1,
        images: [
          "images/إذاعة move.jpg"
        ],
        viewTitles: [
          "واجهة الاستوديو (More Studio) والكتل الخشبية والنافورة الدائرية"
        ],
        summary: "تصميم معماري حديث لاستوديوهات البث والإعلام يدمج التكسية الخشبية المتموجة مع الحجر الفاتح ونافورة دائرية خارجية مميزة.",
        palette: ["#c89d45", "#8d6e63", "#455a64", "#cfd8dc"]
      },
      {
        id: 3,
        title: "مباني سكنية",
        category: "residential",
        categoryLabel: "المباني السكنية",
        viewsCount: 7,
        images: [
          "images/مباني سكنية1.jpg",
          "images/مباني سكنية2.jpg",
          "images/مباني سكنية3.jpg",
          "images/مباني سكنية4.jpg",
          "images/مباني سكنية5.jpg",
          "images/مباني سكنية6.jpg",
          "images/مباني سكنية7.jpg"
        ],
        viewTitles: [
          "فيلا سكنية حجرية بحديقة أمامية ومظلة",
          "واجهة سكنية مع موقف سيارات ومدخل رئيسي",
          "حديقة جانبية مع شلال مياه جداري وجلسة خارجية",
          "ممر الحديقة والورود الحمراء والجلسة الخشبية",
          "فيلا سكنية فاخرة بمسبح خارجي وتكسية خشبية",
          "نموذج سكني مودرن بأسقف بارزة وواجهات زجاجية",
          "تفاصيل المدخل والدرج الحجري والزراعات الجانبية"
        ],
        summary: "مجموعة تصاميم سكنية وفلل متنوعة تجمع بين الخصوصية والرحابة، تشمل حدائق خاصة، شلالات مياه، مسابح، وواجهات حجرية ومودرن.",
        palette: ["#d8cbb8", "#6d5947", "#3b6e5c", "#c89d45"]
      },
      {
        id: 4,
        title: "إذاعة ATHER",
        category: "media",
        categoryLabel: "الاستوديوهات والإعلام",
        viewsCount: 1,
        images: [
          "images/اذاعه Ather.jpg"
        ],
        viewTitles: [
          "الواجهة المنحنية الديناميكية (Studio Tared) والدرج الرئيسي"
        ],
        summary: "كتلة معمارية انسيابية بشريط بارز يلتف حول الواجهة مع توازن أنيق بين الحجر الطبيعي والخشب الداكن والمدخل الزجاجي.",
        palette: ["#546e7a", "#5d4037", "#d7ccc8", "#c89d45"]
      },
      {
        id: 5,
        title: "فندق Almona",
        category: "hospitality",
        categoryLabel: "الفنادق والضيافة",
        viewsCount: 2,
        images: [
          "images/فندق Almona البرج الفندقي الزجاجي بإطلالة بحرية وكتلة بارزة.jpg",
          "images/فندق Almona مظلة المدخل الرئيسية والحديقة ذات النافورة المركزية.jpg"
        ],
        viewTitles: [          
          "البرج الفندقي الزجاجي بإطلالة بحرية وكتلة بارزة",
          "مظلة المدخل الرئيسية والحديقة ذات النافورة المركزية"
        ],
        summary: "مشروع فندقي ساحلي بإطلالة بحرية مباشرة، يتميز بواجهات زجاجية، كتل علوية بارزة، مسابح وتراسات، وحدائق خارجية تتوسطها نافورة.",
        palette: ["#1e3a5f", "#c89d45", "#4a7c59", "#374151"]
      },
      {
        id: 6,
        title: "فندق Maris",
        category: "hospitality",
        categoryLabel: "الفنادق والضيافة",
        viewsCount: 3,
        images: [
          "images/فندق Maris البرج الفندقي الزجاجي المنحني ومسبح الواجهة البحرية.jpg",
          "images/فندق Maris  منظر جوي للموقع الساحلي والمدخل والحدائق المحيطة.jpg",
          "images/فندق Maris تراس السطح العلوي ومجلس المطعم ذي الإطلالة البحرية.jpg"
        ],
        viewTitles: [
          "البرج الفندقي الزجاجي المنحني ومسبح الواجهة البحرية",
          "منظر جوي للموقع الساحلي والمدخل والحدائق المحيطة",
          "تراس السطح العلوي ومجلس المطعم ذي الإطلالة البحرية"
        ],
        summary: "برج فندقي زجاجي منحني على واجهة بحرية خضراء يضم مسبحاً خارجياً واسعاً وتراساً علوياً راقياً بإطلالات مفتوحة على البحر.",
        palette: ["#0f4c5c", "#c89d45", "#2b5876", "#e6dec8"]
      }
    ];

    // ================= بيانات الهيكل الإداري (11 وظيفة + إيميلات فقط) =================
    const ORG_ROLES = [
      { num: "01", title: "المدير العام", email: "gm@strac-eng.com" },
      { num: "02", title: "مدير المشاريع", email: "pm@strac-eng.com" },
      { num: "03", title: "المهندس الاستشاري", email: "consultant@strac-eng.com" },
      { num: "04", title: "مسؤول التخطيط والجدولة", email: "planning@strac-eng.com" },
      { num: "05", title: "مسؤول العقود والمشتريات", email: "contracts@strac-eng.com" },
      { num: "06", title: "مسؤول الجودة والسلامة", email: "hse@strac-eng.com" },
      { num: "07", title: "المحاسب المالي", email: "finance@strac-eng.com" },
      { num: "08", title: "المسؤول الإداري وشؤون الموظفين", email: "hr@strac-eng.com" },
      { num: "09", title: "مسؤول الاستشارات الإنشائية", email: "structural@strac-eng.com" },
      { num: "10", title: "مسؤول التسويق والعلاقات العامة", email: "pr@strac-eng.com" },
      { num: "11", title: "مسؤول التسويق الإلكتروني وإدارة المحتوى", email: "media@strac-eng.com" }
    ];

    // ================= بيانات الأخبار (01 / 03) =================
    const NEWS_ITEMS = [
      {
        num: "01",
        date: "10 ديسمبر 2026",
        title: "استكمال التصاميم المعمارية والإنشائية لمشروع مستشفى قوس الأمل لطب الأطفال",
        body: "تواصل ستراك للأعمال الهندسية والإنشائية تطوير مخططات مستشفى قوس الأمل لطب الأطفال وفق معايير هندسية متقدمة تراعي الجوانب الوظيفية والبيئة المريحة للأطفال والزوار."
      },
      {
        num: "02",
        date: "24 نوفمبر 2026",
        title: "إبراز التصاميم الفندقية لمشروعي فندق Almona وفندق Maris",
        body: "قدمت ستراك تصورات معمارية متكاملة لفندقي Almona وMaris تجمع بين الواجهات الزجاجية الحديثة، المسابح والتراسات العلوية، والإطلالات الساحلية المميزة."
      },
      {
        num: "03",
        date: "05 نوفمبر 2026",
        title: "دعم المهندسين الشباب وتطوير المشاريع السكنية والإعلامية والمرافق العامة",
        body: "انطلاقاً من رؤية الشركة التأسيسية، تركز ستراك على إشراك الكفاءات الهندسية الشابة وتنفيذ مشاريع متنوعة تشمل المباني السكنية وإذاعتي move وATHER."
      }
    ];

    let currentFilter = "all";
    let currentNewsIndex = 0;
    let isEnglish = false;

    // دالة إشعارات لطيفة بدون alert()
    function showToast(message) {
      const banner = document.getElementById("toastBanner");
      const textEl = document.getElementById("toastMessageText");
      textEl.textContent = message;
      banner.classList.remove("hidden");
      banner.classList.add("flex");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        banner.classList.add("hidden");
        banner.classList.remove("flex");
      }, 3200);
    }

    function getProjectImages(project) {
      return project.images.map((src) => encodeURI(src));
    }

    // ================= عرض المشاريع والتصفية =================
    function renderProjects() {
      const grid = document.getElementById("projectsCardsGrid");
      const filtered = currentFilter === "all"
        ? PROJECTS_LIST
        : PROJECTS_LIST.filter((p) => p.category === currentFilter);

      grid.innerHTML = "";
      filtered.forEach((proj) => {
        const imgs = getProjectImages(proj);
        const card = document.createElement("article");
        card.className = "bg-white rounded-3xl overflow-hidden border border-stoneBorder hover:border-gold shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer";
        card.innerHTML = `
          <div>
            <div class="relative h-56 overflow-hidden bg-charcoal">
              <img src="${imgs[0]}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-charcoal/85 text-gold text-xs font-extrabold border border-gold/30">
                ${proj.categoryLabel}
              </span>
              <span class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold">
                <i class="fa-regular fa-images text-gold ml-1"></i> ${proj.viewsCount} ${proj.viewsCount === 1 ? "صورة" : "صور"}
              </span>
            </div>
            <div class="p-6">
              <div class="text-xs font-black text-gold mb-1">0${proj.id}</div>
              <h3 class="text-xl font-black text-charcoal group-hover:text-gold transition mb-2">${proj.title}</h3>
              <p class="text-sm text-gray-600 leading-relaxed">${proj.summary}</p>
            </div>
          </div>
          <div class="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-extrabold text-charcoal border-t border-stoneLight">
            <span>عرض التفاصيل والصور</span>
            <i class="fa-solid fa-arrow-left text-gold group-hover:translate-x-[-4px] transition"></i>
          </div>
        `;
        card.addEventListener("click", () => openProjectModal(proj.id));
        grid.appendChild(card);
      });
    }

    document.querySelectorAll(".proj-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll(".proj-filter-btn").forEach((b) => {
          b.className = "proj-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-charcoal text-slateDark hover:text-gold border border-stoneBorder transition";
        });
        btn.className = "proj-filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-charcoal text-gold shadow transition";
        renderProjects();
      });
    });

    // ================= نافذة تفاصيل المشروع =================
    function openProjectModal(projectId) {
      const project = PROJECTS_LIST.find((p) => p.id === projectId);
      if (!project) return;
      const imgs = getProjectImages(project);

      const thumbsHtml = imgs.map((src, idx) => `
        <button type="button" onclick="selectGallerySlide(${project.id}, ${idx})" class="gallery-thumb-btn rounded-xl overflow-hidden border-2 ${idx === 0 ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"} transition shrink-0 w-24 h-16">
          <img src="${src}" alt="${project.viewTitles[idx] || ""}" class="w-full h-full object-cover" />
        </button>
      `).join("");

      const content = document.getElementById("projectModalContent");
      content.innerHTML = `
        <div class="pr-2">
          <span class="text-xs font-extrabold text-gold">${project.categoryLabel} • مشروع 0${project.id}</span>
          <h3 class="text-2xl sm:text-3xl font-black text-charcoal mt-1">${project.title}</h3>
          <p class="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed">${project.summary}</p>

          <div class="mt-5 rounded-2xl overflow-hidden bg-charcoal border border-stoneBorder aspect-video">
            <img id="activeProjectModalImg" src="${imgs[0]}" alt="${project.title}" class="w-full h-full object-cover" />
          </div>
          <p id="activeProjectViewCaption" class="text-xs sm:text-sm font-bold text-slateDark mt-2.5 text-center">${project.viewTitles[0] || ""}</p>

          <div class="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2">
            ${thumbsHtml}
          </div>
        </div>
      `;

      const modal = document.getElementById("projectModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }

    window.selectGallerySlide = function(projectId, idx) {
      const project = PROJECTS_LIST.find((p) => p.id === projectId);
      if (!project) return;
      const imgs = getProjectImages(project);
      const mainImg = document.getElementById("activeProjectModalImg");
      const cap = document.getElementById("activeProjectViewCaption");
      if (mainImg) mainImg.src = imgs[idx];
      if (cap) cap.textContent = project.viewTitles[idx] || "";

      const btns = document.querySelectorAll(".gallery-thumb-btn");
      btns.forEach((b, i) => {
        b.className = `gallery-thumb-btn rounded-xl overflow-hidden border-2 ${i === idx ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"} transition shrink-0 w-24 h-16`;
      });
    };

    document.getElementById("closeProjectModalBtn").addEventListener("click", () => {
      const m = document.getElementById("projectModal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    });

    // ================= عرض الهيكل الإداري (وظيفة + إيميل فقط) =================
    function renderOrgRoles() {
      const grid = document.getElementById("orgRolesGrid");
      grid.innerHTML = "";
      ORG_ROLES.forEach((role) => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-2xl p-5 border border-stoneBorder hover:border-gold transition flex items-center justify-between gap-4 shadow-sm";
        card.innerHTML = `
          <div class="flex items-center gap-3.5 min-w-0">
            <span class="w-10 h-10 rounded-xl bg-charcoal text-gold font-black text-sm flex items-center justify-center shrink-0">${role.num}</span>
            <div class="min-w-0">
              <div class="font-extrabold text-charcoal text-sm sm:text-base truncate">${role.title}</div>
              <a href="mailto:${role.email}" class="text-xs text-gray-600 hover:text-gold font-latin truncate block mt-0.5">${role.email}</a>
            </div>
          </div>
          <a href="mailto:${role.email}" aria-label="إرسال بريد إلى ${role.title}" class="w-9 h-9 rounded-xl bg-stoneLight hover:bg-gold text-charcoal flex items-center justify-center shrink-0 transition">
            <i class="fa-regular fa-envelope text-sm"></i>
          </a>
        `;
        grid.appendChild(card);
      });
    }

    // ================= شريط الأخبار (01 / 03) =================
    function renderNewsSlide() {
      const item = NEWS_ITEMS[currentNewsIndex];
      document.getElementById("newsCounterCurrent").textContent = item.num;
      document.getElementById("newsSlideContainer").innerHTML = `
        <div class="flex flex-col md:flex-row md:items-start gap-6 animate-fade-up">
          <div class="text-4xl sm:text-5xl font-black text-gold shrink-0">${item.num}</div>
          <div class="space-y-3">
            <div class="text-xs font-bold text-gray-500">${item.date}</div>
            <h3 class="text-xl sm:text-2xl font-black text-charcoal">${item.title}</h3>
            <p class="text-sm sm:text-base text-gray-600 leading-relaxed">${item.body}</p>
          </div>
        </div>
      `;
    }

    document.getElementById("nextNewsBtn").addEventListener("click", () => {
      currentNewsIndex = (currentNewsIndex + 1) % NEWS_ITEMS.length;
      renderNewsSlide();
    });

    document.getElementById("prevNewsBtn").addEventListener("click", () => {
      currentNewsIndex = (currentNewsIndex - 1 + NEWS_ITEMS.length) % NEWS_ITEMS.length;
      renderNewsSlide();
    });

    // ================= القائمة الجانبية =================
    const overlayMenu = document.getElementById("overlayMenu");
    document.getElementById("openMenuBtn").addEventListener("click", () => overlayMenu.classList.remove("hidden"));
    document.getElementById("closeMenuBtn").addEventListener("click", () => overlayMenu.classList.add("hidden"));
    document.querySelectorAll(".overlay-nav-link").forEach((a) => {
      a.addEventListener("click", () => overlayMenu.classList.add("hidden"));
    });

    // ================= نافذة الفيديو التعريفي =================
    document.getElementById("openVideoModalBtn").addEventListener("click", () => {
      const modal = document.getElementById("videoModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      const mv = document.getElementById("modalVideoElement");
      if (mv && mv.src) mv.play().catch(() => {});
    });

    document.getElementById("closeVideoModalBtn").addEventListener("click", () => {
      const modal = document.getElementById("videoModal");
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      const mv = document.getElementById("modalVideoElement");
      if (mv) mv.pause();
    });

    // ================= نافذة التوظيف والتدريب =================
    window.openCareerModal = function(categoryTitle) {
      document.getElementById("careerModalTitle").textContent = `التقديم على ${categoryTitle}`;
      const modal = document.getElementById("careerModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    };

    document.getElementById("closeCareerModalBtn").addEventListener("click", () => {
      const modal = document.getElementById("careerModal");
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });

    document.getElementById("careerApplicationForm").addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      const modal = document.getElementById("careerModal");
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      showToast("تم استلام طلب التقديم بنجاح لدى شركة ستراك");
    });

    // زر الملف التعريفي
    document.getElementById("profileDownloadBtn").addEventListener("click", () => {
      showToast("الملف التعريفي لشركة ستراك (STRAC Profile) جاهز ضمن بيانات الموقع");
    });

    // زر تبديل اللغة AR / EN (تبديل اتجاه وعناوين رئيسية)
    document.getElementById("langToggleBtn").addEventListener("click", () => {
      isEnglish = !isEnglish;
      document.documentElement.lang = isEnglish ? "en" : "ar";
      document.documentElement.dir = isEnglish ? "ltr" : "rtl";
      document.getElementById("langToggleBtn").textContent = isEnglish ? "AR" : "EN";
      document.querySelector('[data-i18n="heroTitle"]').textContent = isEnglish
        ? "STRAC Construction & Engineering"
        : "ستراك للأعمال الهندسية والإنشائية";
      document.querySelector('[data-i18n="heroSlogan"]').textContent = isEnglish
        ? "Building the Future .. With Higher Standards"
        : "نبني المستقبل .. بمعايير أعلى";
      showToast(isEnglish ? "Switched layout direction to LTR (EN)" : "تمت العودة إلى العربية (RTL)");
    });

    // إغلاق النوافذ المنبثقة عند النقر خارجها أو الضغط على Escape
    ["videoModal", "projectModal", "careerModal"].forEach((id) => {
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.add("hidden");
          modal.classList.remove("flex");
          if (id === "videoModal") {
            const mv = document.getElementById("modalVideoElement");
            if (mv) mv.pause();
          }
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      overlayMenu.classList.add("hidden");
      ["videoModal", "projectModal", "careerModal"].forEach((id) => {
        const modal = document.getElementById(id);
        if (modal && !modal.classList.contains("hidden")) {
          modal.classList.add("hidden");
          modal.classList.remove("flex");
          if (id === "videoModal") {
            const mv = document.getElementById("modalVideoElement");
            if (mv) mv.pause();
          }
        }
      });
    });

    // تهيئة الصفحة عند التحميل
    window.addEventListener("load", () => {
      renderProjects();
      renderOrgRoles();
      renderNewsSlide();

      ["heroBackgroundVideo", "heroSlotVideoPreview"].forEach((id) => {
        const videoEl = document.getElementById(id);
        if (videoEl) {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        }
      });
    });