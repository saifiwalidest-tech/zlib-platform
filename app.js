(() => {
  const I18N = {
    ar: {
      skip: "تخطي إلى المحتوى",
      brandSub: "منصة المهارات والمكتبة",
      navExplorer: "البحث والفهرس",
      navMetadata: "مختبر البيانات",
      navStudio: "استوديو المهارات",
      navDelivery: "Kindle و OPDS",
      heroEyebrow: "مدمجة مع مهارات zlib · metadata · kindle · zlib-tui",
      heroTitle: "مكتبتك الرقمية، من البحث حتى القارئ في مكان واحد.",
      heroLead:
        "منصة عملية مبنية على حزمة مهارات zlib: ابحث في الفهارس المفتوحة، افحص ملفات EPUB محلياً في متصفحك، ولّد أوامر CLI و MCP بدقة، وجهّز إعدادات Kindle و OPDS دون مغادرة الصفحة.",
      heroBtnSearch: "ابدأ البحث عن كتاب",
      heroBtnMeta: "افحص ملف EPUB محلياً",
      shelfCaption: "أغلفة من مستودع zlib المرفق — ابحث أو انقر على أي كتاب لتوليد أوامره.",
      expKicker: "01 · مهارة zlib",
      expTitle: "مستكشف الكتب وتوليد أوامر البحث",
      expDesc:
        "بحث مباشر عبر Open Library و Google Books لاستخراج العناوين والمؤلفين و ISBN، مع توليد أمر zlib search المطابق.",
      searchLabel: "ابحث بالعنوان أو المؤلف أو ISBN",
      searchPlaceholder: "مثال: Designing Data-Intensive Applications أو ابن خلدون أو 9781449373320",
      optAllFmt: "كل الصيغ",
      searchBtn: "بحث",
      cliEquivalent: "الأمر المكافئ في zlib CLI:",
      copy: "نسخ",
      copied: "تم النسخ",
      searching: "جاري البحث في الفهرس...",
      noResults: "لم يتم العثور على نتائج مطابقة.",
      searchErr: "تعذر الاتصال بالفهرس الآن. يمكنك نسخ أمر zlib search واستخدامه في الطرفية.",
      resultsCount: "تم عرض {n} نتيجة",
      copySearchCmd: "نسخ أمر البحث",
      sendToMeta: "نقل لمختبر البيانات",
      metaKicker: "02 · مهارة metadata",
      metaTitle: "مختبر فحص ومطابقة البيانات الوصفية (EPUB)",
      metaDesc:
        "اقرأ ملف .epub محلياً داخل المتصفح دون رفعه لأي خادم، قارنه مع Open Library وفق خطوات مهارة metadata الأربع، وانسخ أمر التعديل الآمن.",
      dropTitle: "اسحب ملف EPUB هنا أو انقر للاختيار",
      dropSub: "يتم فحص الملف محلياً بالكامل (META-INF/container.xml → content.opf)",
      fileHolds: "ما يحتويه الملف حالياً",
      lookupOnline: "مطابقة عبر الإنترنت (Open Library)",
      metaCmdBuilder: "منشئ أمر تعديل البيانات الوصفية",
      lblFilePath: "مسار الملف",
      lblTitle: "العنوان",
      lblAuthor: "المؤلف",
      lblIsbn: "ISBN",
      lblDryRun: "معاينة آمنة أولاً (--dry-run / dry_run: true)",
      studioKicker: "03 · حزمة .agents/skills",
      studioTitle: "استوديو المهارات المدمجة",
      studioDesc:
        "استعرض المهارات الأربع المرفقة مع المشروع، ولّد الأوامر غير التفاعلية (Non-interactive JSON)، وافحص رموز الخروج ومعانيها.",
      cmdStudioTitle: "مولّد أوامر zlib التفاعلي",
      generatedCmd: "الأمر الناتج",
      exitCodesTitle: "رموز الخروج المعتمدة في المهارة",
      exit0: "نجاح العملية وإرجاع JSON صالح.",
      exit3: "انتهت الجلسة: يجب تشغيل zlib login في الطرفية.",
      exit4: "مشكلة شبكة أو نطاق: شغّل zlib doctor --json.",
      exit5: "تم حفظ الكتاب لكن فشل الإرسال إلى Kindle/WeRead.",
      exit130: "تم إلغاء العملية من المستخدم.",
      skillFilesTitle: "مستعرض ملفات المهارات (SKILL.md)",
      downloadSkill: "تحميل ملف المهارة",
      copySkill: "نسخ النص",
      delKicker: "04 · التوصيل والقراءة",
      delTitle: "إعداد Kindle SMTP و OPDS",
      delDesc:
        "جهّز متغيرات البيئة اللازمة لإرسال الكتب إلى Kindle (مع التحقق من قيود الصيغ والأمان)، أو اربط قارئك عبر OPDS.",
      kindleBuilder: "مولّد إعدادات Kindle SMTP",
      smtpHost: "خادم SMTP",
      smtpPort: "المنفذ (465 TLS / 587 STARTTLS)",
      smtpUser: "بريد المرسل",
      kindleAddr: "بريد Kindle المستلم",
      kindleNote:
        "تنبيه المهارة: أداة zlib kindle send ترفض ملفات MOBI وتتحقق من TLS/STARTTLS قبل الإرسال. لا تشارك كلمة مرور SMTP أبداً في المحادثات.",
      opdsTitle: "البث المحلي للقراءات (OPDS) وتشخيص الشبكة",
      opdsText:
        "شغّل خادم OPDS المحلي لتصفح الكتب مباشرة من تطبيقات القراءة مثل KOReader أو Moon+ Reader أو KyBook:",
      installTitle: "تثبيت أداة zlib",
      footerCopy:
        "Maktaba Z-Lib — منصة مخصصة مدمجة مع مهارات zlib، مبنية بـ HTML/CSS/JS خالصة ومستضافة على GitHub Pages."
    },
    en: {
      skip: "Skip to content",
      brandSub: "Skills & Library Platform",
      navExplorer: "Book Explorer",
      navMetadata: "Metadata Lab",
      navStudio: "Skill Studio",
      navDelivery: "Kindle & OPDS",
      heroEyebrow: "Powered by zlib · metadata · kindle · zlib-tui skills",
      heroTitle: "Your digital library, from discovery to e-reader in one place.",
      heroLead:
        "A practical web platform built on the zlib skill suite: search open catalogs, inspect local EPUB metadata right in your browser, generate exact CLI & MCP commands, and configure Kindle and OPDS delivery.",
      heroBtnSearch: "Search Books",
      heroBtnMeta: "Inspect Local EPUB",
      shelfCaption: "Covers from the bundled zlib repository — search or pick any book to generate commands.",
      expKicker: "01 · zlib skill",
      expTitle: "Book Explorer & Search Command Builder",
      expDesc:
        "Live search across Open Library and Google Books for titles, authors, years, and ISBNs with matching zlib search commands.",
      searchLabel: "Search by title, author, or ISBN",
      searchPlaceholder: "e.g. Designing Data-Intensive Applications, Ibn Khaldun, or 9781449373320",
      optAllFmt: "All formats",
      searchBtn: "Search",
      cliEquivalent: "Equivalent zlib CLI command:",
      copy: "Copy",
      copied: "Copied",
      searching: "Searching catalog...",
      noResults: "No matching books found.",
      searchErr: "Catalog request failed. You can still copy and run the zlib search command in your terminal.",
      resultsCount: "Showing {n} results",
      copySearchCmd: "Copy search cmd",
      sendToMeta: "Send to Metadata Lab",
      metaKicker: "02 · metadata skill",
      metaTitle: "Local EPUB Metadata Workbench",
      metaDesc:
        "Read any .epub locally in your browser without uploading, compare against Open Library using the 4-step metadata workflow, and copy safe edit commands.",
      dropTitle: "Drop an EPUB file here or click to choose",
      dropSub: "Parsed 100% locally in your browser (META-INF/container.xml → content.opf)",
      fileHolds: "What the file currently holds",
      lookupOnline: "Lookup Online (Open Library)",
      metaCmdBuilder: "Metadata Edit Command Builder",
      lblFilePath: "File path",
      lblTitle: "Title",
      lblAuthor: "Author",
      lblIsbn: "ISBN",
      lblDryRun: "Dry-run preview first (--dry-run / dry_run: true)",
      studioKicker: "03 · .agents/skills bundle",
      studioTitle: "Integrated Skill Studio",
      studioDesc:
        "Inspect all four bundled SKILL.md files, build non-interactive JSON commands, and check standard exit codes.",
      cmdStudioTitle: "Interactive zlib Command Builder",
      generatedCmd: "Generated command",
      exitCodesTitle: "Skill Exit Codes",
      exit0: "Success with valid JSON output.",
      exit3: "Authentication required: run zlib login in your terminal.",
      exit4: "Network or mirror error: run zlib doctor --json.",
      exit5: "Book saved, but Kindle/WeRead delivery failed.",
      exit130: "Cancelled by user.",
      skillFilesTitle: "Skill File Viewer (SKILL.md)",
      downloadSkill: "Download SKILL.md",
      copySkill: "Copy text",
      delKicker: "04 · Delivery & Reading",
      delTitle: "Kindle SMTP & OPDS Setup",
      delDesc:
        "Configure environment variables for Kindle delivery (with format and TLS checks) or connect your e-reader via OPDS.",
      kindleBuilder: "Kindle SMTP Config Builder",
      smtpHost: "SMTP Host",
      smtpPort: "Port (465 TLS / 587 STARTTLS)",
      smtpUser: "Sender Email",
      kindleAddr: "Kindle Recipient Email",
      kindleNote:
        "Skill rule: zlib kindle send rejects MOBI files and enforces TLS/STARTTLS. Never share your SMTP password in chat.",
      opdsTitle: "Local OPDS Server & Network Diagnostics",
      opdsText:
        "Start the local OPDS feed to browse and download books directly from KOReader, Moon+ Reader, or KyBook:",
      installTitle: "Install zlib CLI",
      footerCopy:
        "Maktaba Z-Lib — Custom platform integrated with zlib skills, built with plain HTML/CSS/JS and hosted on GitHub Pages."
    }
  };

  let currentLang = localStorage.getItem("zlib_lang") || "ar";
  let currentTheme = localStorage.getItem("zlib_theme") || "light";

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("zlib_theme", theme);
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
    renderStudioParams();
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLang(currentLang === "ar" ? "en" : "ar");
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });

  // Copy helper
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn-copy[data-copy-target]");
    if (!btn) return;
    const target = document.getElementById(btn.getAttribute("data-copy-target"));
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      const orig = btn.textContent;
      btn.textContent = I18N[currentLang].copied;
      setTimeout(() => {
        btn.textContent = orig;
      }, 1400);
    } catch {
      // Clipboard blocked
    }
  });

  // 1. Book Explorer
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const extFilter = document.getElementById("ext-filter");
  const sourceFilter = document.getElementById("source-filter");
  const liveSearchCmd = document.getElementById("live-search-cmd");
  const searchStatus = document.getElementById("search-status");
  const searchResults = document.getElementById("search-results");

  function updateSearchCmd() {
    const q = (searchInput.value || "Designing Data-Intensive Applications").trim();
    const ext = extFilter.value ? ` --ext ${extFilter.value}` : "";
    liveSearchCmd.textContent = `zlib search "${q.replace(/"/g, '\\"')}"${ext} --json --count 10`;
  }

  searchInput.addEventListener("input", updateSearchCmd);
  extFilter.addEventListener("change", updateSearchCmd);

  function renderBooks(items) {
    searchResults.innerHTML = "";
    if (!items.length) {
      searchStatus.textContent = I18N[currentLang].noResults;
      return;
    }
    searchStatus.textContent = I18N[currentLang].resultsCount.replace("{n}", String(items.length));
    for (const book of items) {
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
      if (tags.children.length) card.appendChild(tags);

      const actions = document.createElement("div");
      actions.className = "book-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn-secondary";
      copyBtn.textContent = I18N[currentLang].copySearchCmd;
      copyBtn.addEventListener("click", async () => {
        const query = book.isbn || book.title;
        const ext = extFilter.value ? ` --ext ${extFilter.value}` : "";
        const cmd = `zlib search "${query.replace(/"/g, '\\"')}"${ext} --json --count 5`;
        await navigator.clipboard.writeText(cmd).catch(() => {});
        copyBtn.textContent = I18N[currentLang].copied;
        setTimeout(() => {
          copyBtn.textContent = I18N[currentLang].copySearchCmd;
        }, 1200);
      });

      const metaBtn = document.createElement("button");
      metaBtn.type = "button";
      metaBtn.className = "btn-primary";
      metaBtn.textContent = I18N[currentLang].sendToMeta;
      metaBtn.addEventListener("click", () => {
        document.getElementById("meta-title").value = book.title || "";
        document.getElementById("meta-author").value = book.author || "";
        document.getElementById("meta-isbn").value = book.isbn || "";
        updateMetaCommands();
        document.getElementById("metadata-lab").scrollIntoView({ behavior: "smooth" });
      });

      actions.append(copyBtn, metaBtn);
      card.appendChild(actions);
      searchResults.appendChild(card);
    }
  }

  async function runSearch(query) {
    updateSearchCmd();
    searchStatus.textContent = I18N[currentLang].searching;
    try {
      const source = sourceFilter.value;
      let books = [];
      if (source === "openlibrary") {
        const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=9`);
        if (!res.ok) throw new Error("HTTP " + res.status);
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
        if (!res.ok) throw new Error("HTTP " + res.status);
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
            cover: v.imageLinks && v.imageLinks.thumbnail ? v.imageLinks.thumbnail.replace("http://", "https://") : ""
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

  // Seed initial curated results from local covers so page opens with real content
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

  // 2. Local EPUB Metadata Reader (Zero-dependency ZIP Central Directory + DecompressionStream)
  const dropZone = document.getElementById("drop-zone");
  const epubInput = document.getElementById("epub-input");
  const epubMetaOutput = document.getElementById("epub-meta-output");
  const epubFields = document.getElementById("epub-fields");
  const onlineMatchBox = document.getElementById("online-match-box");

  async function readZipEntryText(buffer, matcher) {
    const view = new DataView(buffer);
    let eocdOffset = -1;
    for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset < 0) throw new Error("Invalid ZIP/EPUB");

    const cdSize = view.getUint32(eocdOffset + 12, true);
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const decoder = new TextDecoder("utf-8");
    let offset = cdOffset;

    while (offset < cdOffset + cdSize) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const compression = view.getUint16(offset + 10, true);
      const compSize = view.getUint32(offset + 20, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const localHeaderOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(new Uint8Array(buffer, offset + 46, nameLen));

      if (matcher(name)) {
        const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
        const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
        const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
        const compressed = new Uint8Array(buffer, dataStart, compSize);

        if (compression === 0) return decoder.decode(compressed);
        if (compression === 8 && typeof DecompressionStream !== "undefined") {
          const ds = new DecompressionStream("deflate-raw");
          const writer = ds.writable.getWriter();
          writer.write(compressed);
          writer.close();
          const out = await new Response(ds.readable).arrayBuffer();
          return decoder.decode(out);
        }
        throw new Error("Unsupported compression");
      }
      offset += 46 + nameLen + extraLen + commentLen;
    }
    return null;
  }

  async function handleEpubFile(file) {
    if (!file) return;
    document.getElementById("meta-file-path").value = `./${file.name}`;
    try {
      const buf = await file.arrayBuffer();
      const containerXml = await readZipEntryText(buf, (n) => n === "META-INF/container.xml");
      if (!containerXml) throw new Error("Missing container.xml");
      const parser = new DOMParser();
      const containerDoc = parser.parseFromString(containerXml, "application/xml");
      const rootfile = containerDoc.querySelector("rootfile")?.getAttribute("full-path");
      if (!rootfile) throw new Error("Missing OPF path");

      const opfXml = await readZipEntryText(buf, (n) => n === rootfile);
      const opfDoc = parser.parseFromString(opfXml, "application/xml");
      const getDC = (tag) => {
        const el = opfDoc.getElementsByTagNameNS("*", tag)[0];
        return el ? el.textContent.trim() : "";
      };

      const identifiers = Array.from(opfDoc.getElementsByTagNameNS("*", "identifier")).map((n) => n.textContent.trim());
      const isbn = identifiers.find((v) => /^(97[89])?\d{9}[\dXx]$/.test(v.replace(/[-\s]/g, ""))) || "";

      const meta = {
        Title: getDC("title"),
        Author: getDC("creator"),
        ISBN: isbn,
        Publisher: getDC("publisher"),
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
      document.getElementById("meta-isbn").value = meta.ISBN;
      epubMetaOutput.classList.remove("hidden");
      updateMetaCommands();
    } catch (err) {
      epubFields.innerHTML = `<dt>Error</dt><dd>${err.message}</dd>`;
      epubMetaOutput.classList.remove("hidden");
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

  document.getElementById("lookup-online-btn").addEventListener("click", async () => {
    const isbn = document.getElementById("meta-isbn").value.trim();
    const title = document.getElementById("meta-title").value.trim();
    const q = isbn ? `isbn:${isbn}` : title;
    if (!q) return;
    onlineMatchBox.classList.remove("hidden");
    onlineMatchBox.textContent = I18N[currentLang].searching;
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=1`);
      const data = await res.json();
      const doc = data.docs && data.docs[0];
      if (!doc) {
        onlineMatchBox.textContent = I18N[currentLang].noResults;
        return;
      }
      const matchIsbn = (doc.isbn && doc.isbn[0]) || isbn;
      onlineMatchBox.innerHTML = `<strong>Open Library Match:</strong> ${doc.title || ""} — ${(doc.author_name && doc.author_name[0]) || ""} (${doc.first_publish_year || ""}) ${matchIsbn ? `[ISBN: ${matchIsbn}]` : ""}`;
      if (doc.title && !document.getElementById("meta-title").value) document.getElementById("meta-title").value = doc.title;
      if (doc.author_name?.[0] && !document.getElementById("meta-author").value) document.getElementById("meta-author").value = doc.author_name[0];
      if (matchIsbn && !document.getElementById("meta-isbn").value) document.getElementById("meta-isbn").value = matchIsbn;
      updateMetaCommands();
    } catch {
      onlineMatchBox.textContent = I18N[currentLang].searchErr;
    }
  });

  function updateMetaCommands() {
    const file = document.getElementById("meta-file-path").value.trim() || "./books/book.epub";
    const title = document.getElementById("meta-title").value.trim();
    const author = document.getElementById("meta-author").value.trim();
    const isbn = document.getElementById("meta-isbn").value.trim();
    const dryRun = document.getElementById("meta-dry-run").checked;

    const flags = [];
    if (title) flags.push(`--title "${title.replace(/"/g, '\\"')}"`);
    if (author) flags.push(`--authors "${author.replace(/"/g, '\\"')}"`);
    if (isbn) flags.push(`--isbn "${isbn}"`);
    if (dryRun && flags.length) flags.push("--dry-run");
    flags.push("--json");

    document.getElementById("meta-cli-out").textContent = `zlib meta "${file}" ${flags.join(" ")}`;

    const mcpArgs = { file_path: file };
    if (title) mcpArgs.title = title;
    if (author) mcpArgs.authors = [author];
    if (isbn) mcpArgs.isbn = isbn;
    mcpArgs.dry_run = dryRun;
    document.getElementById("meta-mcp-out").textContent = JSON.stringify(mcpArgs, null, 2);
  }

  ["meta-file-path", "meta-title", "meta-author", "meta-isbn", "meta-dry-run"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateMetaCommands);
  });
  updateMetaCommands();

  // 3. Skill Studio
  const studioParams = document.getElementById("studio-params");
  const studioCmdOut = document.getElementById("studio-cmd-out");
  let activeCmd = "search";

  const CMD_SPECS = {
    search: [
      { id: "q", labelAr: "عبارة البحث", labelEn: "Query", def: "golang" },
      { id: "ext", labelAr: "الصيغة (--ext)", labelEn: "Format (--ext)", def: "epub" },
      { id: "count", labelAr: "العدد (--count)", labelEn: "Count (--count)", def: "10" }
    ],
    download: [
      { id: "id", labelAr: "المعرّف (id:hash)", labelEn: "Book ID (id:hash)", def: "115066162:e9f13b" },
      { id: "dir", labelAr: "مجلد الحفظ (--dir)", labelEn: "Folder (--dir)", def: "./books" }
    ],
    favorites: [{ id: "page", labelAr: "الصفحة (--page)", labelEn: "Page (--page)", def: "1" }],
    history: [
      { id: "page", labelAr: "الصفحة (--page)", labelEn: "Page (--page)", def: "1" },
      { id: "format", labelAr: "الصيغة (--format)", labelEn: "Format (--format)", def: "epub" }
    ],
    profile: [],
    doctor: []
  };

  function buildStudioCmd() {
    const val = (id) => document.getElementById(`sp-${id}`)?.value.trim() || "";
    if (activeCmd === "search") {
      const ext = val("ext") ? ` --ext ${val("ext")}` : "";
      const cnt = val("count") ? ` --count ${val("count")}` : "";
      studioCmdOut.textContent = `zlib search "${val("q") || "golang"}"${ext}${cnt} --json`;
    } else if (activeCmd === "download") {
      const dir = val("dir") ? ` --dir "${val("dir")}"` : "";
      studioCmdOut.textContent = `zlib download "${val("id") || "115066162:e9f13b"}"${dir} --json`;
    } else if (activeCmd === "favorites") {
      studioCmdOut.textContent = `zlib favorites --page ${val("page") || "1"} --json`;
    } else if (activeCmd === "history") {
      const fmt = val("format") ? ` --format ${val("format")}` : "";
      studioCmdOut.textContent = `zlib history --page ${val("page") || "1"}${fmt} --json`;
    } else {
      studioCmdOut.textContent = `zlib ${activeCmd} --json`;
    }
  }

  function renderStudioParams() {
    studioParams.innerHTML = "";
    const fields = CMD_SPECS[activeCmd] || [];
    for (const f of fields) {
      const label = document.createElement("label");
      const span = document.createElement("span");
      span.textContent = currentLang === "ar" ? f.labelAr : f.labelEn;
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

  // Skill File Viewer
  const skillSelect = document.getElementById("skill-select");
  const skillContent = document.getElementById("skill-content");
  const skillRawLink = document.getElementById("skill-raw-link");

  async function loadSkillFile(name) {
    const path = `.agents/skills/${name}/SKILL.md`;
    skillRawLink.href = path;
    skillContent.textContent = "Loading...";
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error("HTTP " + res.status);
      skillContent.textContent = await res.text();
    } catch {
      skillContent.textContent = `Could not load ${path} via fetch.`;
    }
  }

  skillSelect.addEventListener("change", () => loadSkillFile(skillSelect.value));
  loadSkillFile("zlib");

  // 4. Kindle SMTP Builder
  function updateKindleEnv() {
    const host = document.getElementById("smtp-host").value.trim() || "smtp.gmail.com";
    const port = Number(document.getElementById("smtp-port").value) || 587;
    const user = document.getElementById("smtp-user").value.trim() || "you@example.com";
    const to = document.getElementById("kindle-to").value.trim() || "name@kindle.com";
    const sec = port === 465 ? "tls" : "starttls";
    document.getElementById("kindle-env-out").textContent = [
      `ZLIB_SMTP_HOST=${host}`,
      `ZLIB_SMTP_PORT=${port}`,
      `ZLIB_SMTP_SECURITY=${sec}`,
      `ZLIB_SMTP_USER=${user}`,
      `ZLIB_KINDLE_TO=${to}`,
      `# Set ZLIB_SMTP_PWD via: zlib kindle config`,
      `zlib kindle send "./books/book.epub"`
    ].join("\n");
  }

  ["smtp-host", "smtp-port", "smtp-user", "kindle-to"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateKindleEnv);
  });
  updateKindleEnv();

  // Init
  applyTheme(currentTheme);
  applyLang(currentLang);
})();
