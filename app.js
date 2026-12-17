(() => {
  const I18N = {
    ar: {
      skip: "تخطي إلى المحتوى",
      brandSub: "مكتبتك الرقمية",
      navDiscover: "ابحث عن كتاب",
      navShelf: "مكتبتي",
      navFix: "رتّب بيانات كتابك",
      navReader: "أرسل للقارئ",
      devModeOff: "وضع المطور",
      devModeOn: "إخفاء وضع المطور",
      heroEyebrow: "كل أدوات المكتبة الرقمية في مكان واحد — بدون أي تعقيد",
      heroTitle: "ابحث عن كتبك، رتّب ملفاتها، وأرسلها لقارئك بضغطة زر.",
      heroLead:
        "منصة مصممة للقرّاء: اكتشف الكتب واحفظها في قائمتك، أصلح عناوين ومؤلفي ملفات EPUB مباشرة وحمّل النسخة المرتبة، وتابع إرسالها إلى Kindle أو تطبيقات القراءة بكل سهولة.",
      heroBtnSearch: "ابحث عن كتاب الآن",
      heroBtnFix: "رتّب ملف EPUB",
      sec1Kicker: "01 · البحث والاستكشاف",
      sec1Title: "ابحث عن أي كتاب",
      sec1Desc: "اكتب اسم الكتاب أو المؤلف أو رقم ISBN، ثم احفظه في مكتبتك أو استخدم بياناته لإصلاح ملفك.",
      searchLabel: "اسم الكتاب أو المؤلف",
      searchPlaceholder: "ابحث عن كتاب... مثال: ابن خلدون أو Atomic Habits",
      srcOL: "المكتبة المفتوحة (Open Library)",
      srcGB: "كتب جوجل (Google Books)",
      searchBtn: "بحث",
      quickTopics: "اقتراحات سريعة:",
      copy: "نسخ",
      copied: "تم النسخ",
      searching: "جاري البحث...",
      noResults: "لم نجد نتائج مطابقة. جرّب كتابة الاسم بشكل مختلف.",
      searchErr: "تعذر الاتصال بالمكتبة الآن. حاول مرة أخرى بعد قليل.",
      resultsCount: "تم العثور على {n} نتيجة",
      saveToShelf: "حفظ في مكتبتي",
      savedInShelf: "محفوظ ✓",
      useDetails: "استخدم بياناته",
      remove: "حذف",
      sec2Kicker: "02 · قائمتك الشخصية",
      sec2Title: "مكتبتي المحفوظة",
      exportShelf: "تصدير القائمة (JSON)",
      clearShelf: "مسح الكل",
      shelfEmpty: "لم تحفظ أي كتاب بعد. اضغط على \"حفظ في مكتبتي\" على أي كتاب في نتائج البحث أعلاه.",
      sec3Kicker: "03 · تصحيح بيانات الكتاب",
      sec3Title: "رتّب بيانات ملف EPUB وحمّله فوراً",
      sec3Desc: "إذا كان لديك ملف كتاب اسمه غير مرتب أو بدون مؤلف، اسحبه هنا لنعدّل بياناته داخل المتصفح ونجهز لك نسخة جديدة للتحميل مباشرة.",
      dropTitle: "اسحب ملف الكتاب (.epub) هنا أو اضغط للاختيار",
      dropSub: "خصوصية تامة: الملف لا يغادر جهازك أبداً",
      currentDetails: "البيانات الموجودة داخل الملف",
      autoFindMeta: "جلب البيانات الصحيحة تلقائياً",
      editDetailsTitle: "تعديل البيانات وحفظ نسخة جديدة",
      lblTitle: "عنوان الكتاب",
      lblAuthor: "اسم المؤلف",
      lblPublisher: "دار النشر",
      lblIsbn: "رقم ISBN",
      lblLang: "اللغة",
      lblDate: "سنة النشر",
      saveEpubBtn: "حفظ وتحميل الكتاب المعدّل (.epub)",
      saveEpubHint: "اختر ملف EPUB أولاً لتفعيل زر التحميل المعدّل.",
      saveEpubReady: "جاهز! يمكنك تعديل الحقول ثم الضغط على الزر لتحميل النسخة الجديدة.",
      epubSavedOk: "تم حفظ البيانات الجديدة وتحميل الملف بنجاح!",
      sec4Kicker: "04 · القراءة على أجهزتك",
      sec4Title: "أرسل كتابك إلى Kindle أو تطبيقات القراءة",
      sec4Desc: "خطوات واضحة وسريعة لقراءة كتبك على جهاز Kindle أو الهاتف دون أسلاك.",
      kindleWebTitle: "الإرسال المباشر عبر Amazon",
      kindleWebDesc: "أسهل طريقة دون إعدادات: ارفع ملف EPUB أو PDF مباشرة إلى صفحة Amazon الرسمية وسيصل لجهاز Kindle فوراً.",
      openSendToKindle: "فتح صفحة Send to Kindle",
      kindleMailTitle: "الإرسال عبر بريد Kindle",
      kindleMailDesc: "أدخل بريد جهازك (@kindle.com) للتحقق من صيغة الملف وتجهيز رسالة إرسال سريعة من تطبيق بريدك.",
      openEmailApp: "فتح تطبيق البريد",
      appsTitle: "تطبيقات القراءة والمزامنة",
      appsDesc: "لقراءة ملفات EPUB و PDF على الهاتف أو التابلت، نرشح تطبيقات تدعم المكتبات المفتوحة (OPDS):",
      devPanelTitle: "أدوات المطور والوكلاء الذكيين (zlib CLI & Skills)",
      fmtEpubOk: "صيغة EPUB مدعومة ومفضلة لدى Kindle.",
      fmtPdfOk: "صيغة PDF مدعومة على أجهزة Kindle.",
      fmtMobiWarn: "تنبيه: خدمة Kindle لم تعد تدعم إرسال ملفات MOBI؛ يُنصح بصيغة EPUB.",
      footerCopy: "Maktaba — منصة القراءة الذكية المدمجة مع مهارات zlib و metadata و kindle."
    },
    en: {
      skip: "Skip to content",
      brandSub: "Your Digital Library",
      navDiscover: "Find Books",
      navShelf: "My Library",
      navFix: "Fix Book Info",
      navReader: "Send to Reader",
      devModeOff: "Developer Mode",
      devModeOn: "Hide Dev Mode",
      heroEyebrow: "All your digital library tools in one place — zero complexity",
      heroTitle: "Find books, organize your files, and send them to your reader in one click.",
      heroLead:
        "Built for everyday readers: discover books and save them to your reading list, fix missing EPUB titles and authors right in your browser and download the clean file, or send books to Kindle.",
      heroBtnSearch: "Search Books",
      heroBtnFix: "Fix an EPUB File",
      sec1Kicker: "01 · Search & Discover",
      sec1Title: "Find Any Book",
      sec1Desc: "Search by title, author, or ISBN, then save books to your library or use their details to fix your file.",
      searchLabel: "Book title or author",
      searchPlaceholder: "Search a book... e.g. Atomic Habits or Ibn Khaldun",
      srcOL: "Open Library",
      srcGB: "Google Books",
      searchBtn: "Search",
      quickTopics: "Quick picks:",
      copy: "Copy",
      copied: "Copied",
      searching: "Searching...",
      noResults: "No matching books found. Try a different query.",
      searchErr: "Could not reach the catalog right now. Please try again shortly.",
      resultsCount: "Found {n} results",
      saveToShelf: "Save to Library",
      savedInShelf: "Saved ✓",
      useDetails: "Use details",
      remove: "Remove",
      sec2Kicker: "02 · Personal Reading List",
      sec2Title: "My Saved Library",
      exportShelf: "Export List (JSON)",
      clearShelf: "Clear All",
      shelfEmpty: "No saved books yet. Click \"Save to Library\" on any book in the search results above.",
      sec3Kicker: "03 · Fix Book Details",
      sec3Title: "Fix EPUB Metadata & Download Immediately",
      sec3Desc: "Drop any messy .epub file here to edit its title, author, or ISBN right in your browser and download the updated copy.",
      dropTitle: "Drop an EPUB file here or click to choose",
      dropSub: "100% private: your file never leaves your device",
      currentDetails: "Current Details in File",
      autoFindMeta: "Auto-Find Correct Details",
      editDetailsTitle: "Edit Details & Save New Copy",
      lblTitle: "Book Title",
      lblAuthor: "Author",
      lblPublisher: "Publisher",
      lblIsbn: "ISBN",
      lblLang: "Language",
      lblDate: "Year",
      saveEpubBtn: "Save & Download Fixed Book (.epub)",
      saveEpubHint: "Select an EPUB file first to enable downloading the fixed copy.",
      saveEpubReady: "Ready! Edit any field above, then click to download your fixed EPUB.",
      epubSavedOk: "Metadata updated and fixed EPUB downloaded!",
      sec4Kicker: "04 · Read Anywhere",
      sec4Title: "Send to Kindle or Reading Apps",
      sec4Desc: "Simple, wire-free ways to read your books on Kindle, phone, or tablet.",
      kindleWebTitle: "Direct Upload via Amazon",
      kindleWebDesc: "Easiest option with zero setup: upload your EPUB or PDF on Amazon's official page to deliver it straight to Kindle.",
      openSendToKindle: "Open Send to Kindle",
      kindleMailTitle: "Send via Kindle Email",
      kindleMailDesc: "Enter your @kindle.com address to check format compatibility and open a ready-to-send email.",
      openEmailApp: "Open Email App",
      appsTitle: "Recommended Reading Apps",
      appsDesc: "For reading EPUB and PDF files on phone or tablet with open library (OPDS) support:",
      devPanelTitle: "Developer & AI Agent Tools (zlib CLI & Skills)",
      fmtEpubOk: "EPUB is supported and recommended for Kindle.",
      fmtPdfOk: "PDF is supported on Kindle.",
      fmtMobiWarn: "Note: Amazon Send to Kindle no longer supports MOBI. Use EPUB instead.",
      footerCopy: "Maktaba — Smart reading platform integrated with zlib, metadata, and kindle skills."
    }
  };

  let currentLang = localStorage.getItem("zlib_lang") || "ar";
  let currentTheme = localStorage.getItem("zlib_theme") || "light";
  let devMode = localStorage.getItem("zlib_dev_mode") === "1";
  let savedShelf = JSON.parse(localStorage.getItem("zlib_shelf") || "[]");

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("zlib_theme", theme);
  }

  function applyDevMode(enabled) {
    devMode = enabled;
    localStorage.setItem("zlib_dev_mode", enabled ? "1" : "0");
    document.body.classList.toggle("dev-mode", enabled);
    const btn = document.getElementById("dev-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(enabled));
      btn.querySelector("span").textContent = enabled ? I18N[currentLang].devModeOn : I18N[currentLang].devModeOff;
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("zlib_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    const badge = document.querySelector(".lang-badge");
    if (badge) badge.textContent = lang === "ar" ? "EN" : "عربي";
    applyDevMode(devMode);
    updateKindleHelper();
    renderShelf();
    renderStudioParams();
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLang(currentLang === "ar" ? "en" : "ar");
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });
  document.getElementById("dev-toggle").addEventListener("click", () => {
    applyDevMode(!devMode);
  });

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn-copy[data-copy-target]");
    if (!btn) return;
    const target = document.getElementById(btn.getAttribute("data-copy-target"));
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      const orig = btn.textContent;
      btn.textContent = I18N[currentLang].copied;
      setTimeout(() => (btn.textContent = orig), 1400);
    } catch {}
  });

  // 1. Search & Saved Shelf
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const sourceFilter = document.getElementById("source-filter");
  const liveSearchCmd = document.getElementById("live-search-cmd");
  const searchStatus = document.getElementById("search-status");
  const searchResults = document.getElementById("search-results");
  const shelfGrid = document.getElementById("shelf-grid");
  const shelfEmpty = document.getElementById("shelf-empty");

  function saveShelfToStorage() {
    localStorage.setItem("zlib_shelf", JSON.stringify(savedShelf));
    renderShelf();
  }

  function isBookSaved(book) {
    return savedShelf.some((b) => b.title === book.title && b.author === book.author);
  }

  function renderShelf() {
    const countEl = document.getElementById("nav-shelf-count");
    if (countEl) countEl.textContent = String(savedShelf.length);

    shelfGrid.innerHTML = "";
    shelfEmpty.classList.toggle("hidden", savedShelf.length > 0);
    for (let i = 0; i < savedShelf.length; i++) {
      const book = savedShelf[i];
      const card = createBookCard(book, {
        inShelf: true,
        onRemove: () => {
          savedShelf.splice(i, 1);
          saveShelfToStorage();
        }
      });
      shelfGrid.appendChild(card);
    }
  }

  function createBookCard(book, opts = {}) {
    const card = document.createElement("article");
    card.className = "book-card";

    const top = document.createElement("div");
    top.className = "book-top";
    if (book.cover) {
      const img = document.createElement("img");
      img.className = "book-thumb";
      img.src = book.cover;
      img.alt = book.title;
      img.loading = "lazy";
      top.appendChild(img);
    }
    const info = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.className = "book-title";
    h3.textContent = book.title;
    const meta = document.createElement("p");
    meta.className = "book-meta";
    meta.textContent = [book.author, book.year].filter(Boolean).join(" · ");
    info.append(h3, meta);
    top.appendChild(info);
    card.appendChild(top);

    if (book.isbn || book.lang) {
      const tags = document.createElement("div");
      tags.className = "book-tags";
      if (book.isbn) {
        const t = document.createElement("span");
        t.className = "tag";
        t.textContent = `ISBN: ${book.isbn}`;
        tags.appendChild(t);
      }
      if (book.lang) {
        const t = document.createElement("span");
        t.className = "tag";
        t.textContent = book.lang.toUpperCase();
        tags.appendChild(t);
      }
      card.appendChild(tags);
    }

    const actions = document.createElement("div");
    actions.className = "book-actions";

    if (opts.inShelf) {
      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "btn-secondary";
      rmBtn.textContent = I18N[currentLang].remove;
      rmBtn.addEventListener("click", opts.onRemove);
      actions.appendChild(rmBtn);
    } else {
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-secondary";
      const already = isBookSaved(book);
      saveBtn.textContent = already ? I18N[currentLang].savedInShelf : I18N[currentLang].saveToShelf;
      saveBtn.disabled = already;
      saveBtn.addEventListener("click", () => {
        if (!isBookSaved(book)) {
          savedShelf.unshift(book);
          saveShelfToStorage();
          saveBtn.textContent = I18N[currentLang].savedInShelf;
          saveBtn.disabled = true;
        }
      });
      actions.appendChild(saveBtn);
    }

    const useBtn = document.createElement("button");
    useBtn.type = "button";
    useBtn.className = "btn-primary";
    useBtn.textContent = I18N[currentLang].useDetails;
    useBtn.addEventListener("click", () => {
      document.getElementById("meta-title").value = book.title || "";
      document.getElementById("meta-author").value = book.author || "";
      document.getElementById("meta-isbn").value = book.isbn || "";
      document.getElementById("meta-lang").value = book.lang || "";
      document.getElementById("meta-date").value = book.year || "";
      updateMetaCli();
      document.getElementById("fix-book").scrollIntoView({ behavior: "smooth" });
    });
    actions.appendChild(useBtn);

    card.appendChild(actions);
    return card;
  }

  function renderBooks(items) {
    searchResults.innerHTML = "";
    if (!items.length) {
      searchStatus.textContent = I18N[currentLang].noResults;
      return;
    }
    searchStatus.textContent = I18N[currentLang].resultsCount.replace("{n}", String(items.length));
    for (const book of items) {
      searchResults.appendChild(createBookCard(book));
    }
  }

  async function runSearch(query) {
    if (liveSearchCmd) {
      liveSearchCmd.textContent = `zlib search "${query.replace(/"/g, '\\"')}" --json --count 10`;
    }
    searchStatus.textContent = I18N[currentLang].searching;
    try {
      let books = [];
      if (sourceFilter.value === "openlibrary") {
        const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=9`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        books = (data.docs || []).map((d) => ({
          title: d.title || "Untitled",
          author: (d.author_name && d.author_name[0]) || "",
          year: d.first_publish_year ? String(d.first_publish_year) : "",
          isbn: (d.isbn && d.isbn[0]) || "",
          lang: (d.language && d.language[0]) || "",
          cover: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : ""
        }));
      } else {
        const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=9`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        books = (data.items || []).map((item) => {
          const v = item.volumeInfo || {};
          const isbnObj = (v.industryIdentifiers || []).find((x) => x.type === "ISBN_13") || (v.industryIdentifiers || [])[0];
          return {
            title: v.title || "Untitled",
            author: (v.authors && v.authors[0]) || "",
            year: v.publishedDate ? v.publishedDate.slice(0, 4) : "",
            isbn: isbnObj ? isbnObj.identifier : "",
            lang: v.language || "",
            cover: v.imageLinks?.thumbnail ? v.imageLinks.thumbnail.replace("http://", "https://") : ""
          };
        });
      }
      renderBooks(books);
    } catch {
      searchStatus.textContent = I18N[currentLang].searchErr;
    }
  }

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (q) runSearch(q);
  });

  document.querySelectorAll(".pill-btn[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      searchInput.value = btn.getAttribute("data-q");
      runSearch(searchInput.value);
    });
  });

  document.getElementById("export-shelf-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(savedShelf, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my-library.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("clear-shelf-btn").addEventListener("click", () => {
    savedShelf = [];
    saveShelfToStorage();
  });

  renderBooks([
    {
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      year: "2017",
      isbn: "9781449373320",
      lang: "en",
      cover: "assets/covers/11390745.jpg"
    },
    {
      title: "The Pragmatic Programmer",
      author: "David Thomas, Andrew Hunt",
      year: "2019",
      isbn: "9780135957059",
      lang: "en",
      cover: "assets/covers/19288013.jpg"
    },
    {
      title: "Structure and Interpretation of Computer Programs",
      author: "Harold Abelson, Gerald Jay Sussman",
      year: "1996",
      isbn: "9780262510875",
      lang: "en",
      cover: "assets/covers/27462851.jpg"
    }
  ]);

  // 2. Real In-Browser EPUB Metadata Reader & Editor (using JSZip)
  const dropZone = document.getElementById("drop-zone");
  const epubInput = document.getElementById("epub-input");
  const epubStatus = document.getElementById("epub-status");
  const epubCurrentCard = document.getElementById("epub-current-card");
  const epubFields = document.getElementById("epub-fields");
  const saveEpubBtn = document.getElementById("save-epub-btn");
  const saveEpubHint = document.getElementById("save-epub-hint");
  const onlineMatchBox = document.getElementById("online-match-box");

  let loadedZip = null;
  let loadedOpfPath = "";
  let loadedOpfXml = "";
  let loadedFileName = "book.epub";

  function updateMetaCli() {
    const title = document.getElementById("meta-title").value.trim();
    const author = document.getElementById("meta-author").value.trim();
    const isbn = document.getElementById("meta-isbn").value.trim();
    const flags = [];
    if (title) flags.push(`--title "${title.replace(/"/g, '\\"')}"`);
    if (author) flags.push(`--authors "${author.replace(/"/g, '\\"')}"`);
    if (isbn) flags.push(`--isbn "${isbn}"`);
    flags.push("--dry-run --json");
    document.getElementById("meta-cli-out").textContent = `zlib meta "./${loadedFileName}" ${flags.join(" ")}`;
  }

  ["meta-title", "meta-author", "meta-publisher", "meta-isbn", "meta-lang", "meta-date"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateMetaCli);
  });

  async function handleEpubFile(file) {
    if (!file) return;
    if (typeof JSZip === "undefined") {
      epubStatus.textContent = "JSZip is still loading, please try again in a second.";
      return;
    }
    loadedFileName = file.name;
    epubStatus.textContent = "";
    try {
      loadedZip = await JSZip.loadAsync(file);
      const containerFile = loadedZip.file("META-INF/container.xml");
      if (!containerFile) throw new Error("Invalid EPUB: missing container.xml");
      const containerXml = await containerFile.async("string");
      const parser = new DOMParser();
      const containerDoc = parser.parseFromString(containerXml, "application/xml");
      loadedOpfPath = containerDoc.querySelector("rootfile")?.getAttribute("full-path") || "";
      if (!loadedOpfPath || !loadedZip.file(loadedOpfPath)) throw new Error("Invalid EPUB: missing OPF");

      loadedOpfXml = await loadedZip.file(loadedOpfPath).async("string");
      const opfDoc = parser.parseFromString(loadedOpfXml, "application/xml");
      const getDC = (tag) => opfDoc.getElementsByTagNameNS("*", tag)[0]?.textContent.trim() || "";
      const identifiers = Array.from(opfDoc.getElementsByTagNameNS("*", "identifier")).map((n) => n.textContent.trim());
      const isbn = identifiers.find((v) => /^(97[89])?\d{9}[\dXx]$/.test(v.replace(/[-\s]/g, ""))) || "";

      const meta = {
        Title: getDC("title"),
        Author: getDC("creator"),
        Publisher: getDC("publisher"),
        ISBN: isbn,
        Language: getDC("language"),
        Date: getDC("date")
      };

      epubFields.innerHTML = "";
      for (const [k, v] of Object.entries(meta)) {
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v || "—";
        epubFields.append(dt, dd);
      }

      document.getElementById("meta-title").value = meta.Title;
      document.getElementById("meta-author").value = meta.Author;
      document.getElementById("meta-publisher").value = meta.Publisher;
      document.getElementById("meta-isbn").value = meta.ISBN;
      document.getElementById("meta-lang").value = meta.Language;
      document.getElementById("meta-date").value = meta.Date;

      epubCurrentCard.classList.remove("hidden");
      saveEpubBtn.disabled = false;
      saveEpubHint.textContent = I18N[currentLang].saveEpubReady;
      updateMetaCli();
    } catch (err) {
      epubStatus.textContent = err.message;
      saveEpubBtn.disabled = true;
    }
  }

  dropZone.addEventListener("click", () => epubInput.click());
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      epubInput.click();
    }
  });
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    handleEpubFile(e.dataTransfer.files[0]);
  });
  epubInput.addEventListener("change", () => handleEpubFile(epubInput.files[0]));

  document.getElementById("auto-find-meta-btn").addEventListener("click", async () => {
    const isbn = document.getElementById("meta-isbn").value.trim();
    const title = document.getElementById("meta-title").value.trim();
    const q = isbn ? `isbn:${isbn}` : title;
    if (!q) return;
    onlineMatchBox.classList.remove("hidden");
    onlineMatchBox.textContent = I18N[currentLang].searching;
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=1`);
      const data = await res.json();
      const doc = data.docs?.[0];
      if (!doc) {
        onlineMatchBox.textContent = I18N[currentLang].noResults;
        return;
      }
      if (doc.title) document.getElementById("meta-title").value = doc.title;
      if (doc.author_name?.[0]) document.getElementById("meta-author").value = doc.author_name[0];
      if (doc.publisher?.[0]) document.getElementById("meta-publisher").value = doc.publisher[0];
      if (doc.isbn?.[0]) document.getElementById("meta-isbn").value = doc.isbn[0];
      if (doc.language?.[0]) document.getElementById("meta-lang").value = doc.language[0];
      if (doc.first_publish_year) document.getElementById("meta-date").value = String(doc.first_publish_year);
      onlineMatchBox.textContent = `✓ ${doc.title || ""} — ${doc.author_name?.[0] || ""}`;
      updateMetaCli();
    } catch {
      onlineMatchBox.textContent = I18N[currentLang].searchErr;
    }
  });

  saveEpubBtn.addEventListener("click", async () => {
    if (!loadedZip || !loadedOpfPath) return;
    const parser = new DOMParser();
    const opfDoc = parser.parseFromString(loadedOpfXml, "application/xml");
    const metadataEl = opfDoc.getElementsByTagNameNS("*", "metadata")[0];
    if (!metadataEl) return;

    const dcNS = "http://purl.org/dc/elements/1.1/";
    const setDC = (tag, val) => {
      if (!val) return;
      let el = opfDoc.getElementsByTagNameNS("*", tag)[0];
      if (!el) {
        el = opfDoc.createElementNS(dcNS, `dc:${tag}`);
        metadataEl.appendChild(el);
      }
      el.textContent = val;
    };

    const newTitle = document.getElementById("meta-title").value.trim();
    setDC("title", newTitle);
    setDC("creator", document.getElementById("meta-author").value.trim());
    setDC("publisher", document.getElementById("meta-publisher").value.trim());
    setDC("language", document.getElementById("meta-lang").value.trim());
    setDC("date", document.getElementById("meta-date").value.trim());

    const newIsbn = document.getElementById("meta-isbn").value.trim();
    if (newIsbn) {
      const idEl = opfDoc.createElementNS(dcNS, "dc:identifier");
      idEl.textContent = newIsbn;
      metadataEl.appendChild(idEl);
    }

    const updatedOpf = new XMLSerializer().serializeToString(opfDoc);
    loadedZip.file(loadedOpfPath, updatedOpf);

    // Ensure mimetype stays uncompressed (STORE) per EPUB spec
    const mimeFile = loadedZip.file("mimetype");
    if (mimeFile) {
      const mimeText = await mimeFile.async("string");
      loadedZip.file("mimetype", mimeText, { compression: "STORE" });
    }

    const outBlob = await loadedZip.generateAsync({ type: "blob", mimeType: "application/epub+zip" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(outBlob);
    const safeName = (newTitle || loadedFileName.replace(/\.epub$/i, "")).replace(/[\\/:*?"<>|]/g, " ").trim();
    a.download = `${safeName}.epub`;
    a.click();
    URL.revokeObjectURL(a.href);
    saveEpubHint.textContent = I18N[currentLang].epubSavedOk;
  });

  // 3. Kindle Email Helper
  function updateKindleHelper() {
    const email = document.getElementById("simple-kindle-email").value.trim();
    const ext = document.getElementById("simple-file-ext").value;
    const msg = document.getElementById("format-check-msg");
    const btn = document.getElementById("mailto-kindle-btn");

    if (ext === "epub") msg.textContent = I18N[currentLang].fmtEpubOk;
    else if (ext === "pdf") msg.textContent = I18N[currentLang].fmtPdfOk;
    else msg.textContent = I18N[currentLang].fmtMobiWarn;

    btn.href = `mailto:${encodeURIComponent(email)}?subject=Send%20to%20Kindle`;
  }
  document.getElementById("simple-kindle-email").addEventListener("input", updateKindleHelper);
  document.getElementById("simple-file-ext").addEventListener("change", updateKindleHelper);

  // 4. Developer Mode Studio (hidden by default)
  const studioParams = document.getElementById("studio-params");
  const studioCmdOut = document.getElementById("studio-cmd-out");
  let activeCmd = "search";

  function buildStudioCmd() {
    const val = (id) => document.getElementById(`sp-${id}`)?.value.trim() || "";
    if (activeCmd === "search") studioCmdOut.textContent = `zlib search "${val("q") || "golang"}" --json --count 10`;
    else if (activeCmd === "download") studioCmdOut.textContent = `zlib download "${val("id") || "115066162:e9f13b"}" --json`;
    else if (activeCmd === "favorites") studioCmdOut.textContent = `zlib favorites --page ${val("page") || "1"} --json`;
    else studioCmdOut.textContent = `zlib ${activeCmd} --json`;
  }

  function renderStudioParams() {
    if (!studioParams) return;
    studioParams.innerHTML = "";
    const specs = {
      search: [{ id: "q", label: "Query", def: "golang" }],
      download: [{ id: "id", label: "id:hash", def: "115066162:e9f13b" }],
      favorites: [{ id: "page", label: "Page", def: "1" }],
      doctor: []
    };
    for (const f of specs[activeCmd] || []) {
      const label = document.createElement("label");
      const span = document.createElement("span");
      span.textContent = f.label;
      const input = document.createElement("input");
      input.type = "text";
      input.id = `sp-${f.id}`;
      input.value = f.def;
      input.addEventListener("input", buildStudioCmd);
      label.append(span, input);
      studioParams.appendChild(label);
    }
    buildStudioCmd();
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCmd = btn.getAttribute("data-cmd");
      renderStudioParams();
    });
  });

  const skillSelect = document.getElementById("skill-select");
  const skillContent = document.getElementById("skill-content");
  async function loadSkillFile(name) {
    try {
      const res = await fetch(`.agents/skills/${name}/SKILL.md`);
      skillContent.textContent = res.ok ? await res.text() : "Unavailable";
    } catch {
      skillContent.textContent = "Unavailable";
    }
  }
  if (skillSelect) {
    skillSelect.addEventListener("change", () => loadSkillFile(skillSelect.value));
    loadSkillFile("zlib");
  }

  applyTheme(currentTheme);
  applyLang(currentLang);
})();
