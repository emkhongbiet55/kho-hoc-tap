(function () {
  const DONE_KEY = "examhub_done_v1";
  const THEME_KEY = "examhub_theme_v1";

  let state = {
    activeTab: "exams",
    subject: "dgnl", // Mặc định mở ĐGNL (V-ACT) vì đang có sẵn 10 đề
    search: "",
    year: "all",
    category: "all",
    doneIds: JSON.parse(localStorage.getItem(DONE_KEY) || "[]"),
  };

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
  }

  function initBranding() {
    document.title = SITE_CONFIG.brandName + " – ĐGNL, Toán, Vật Lý, Tiếng Anh";
    document.getElementById("brandName").textContent = SITE_CONFIG.brandName;
    document.getElementById("brandShort").textContent = SITE_CONFIG.brandShort || "ÔT";
    document.getElementById("heroBadge").textContent = SITE_CONFIG.badgeText || "🎓 Kho đề ôn thi Đại học";
    document.getElementById("heroTitle").textContent = SITE_CONFIG.brandName;
    document.getElementById("heroTagline").textContent = SITE_CONFIG.tagline;
    document.getElementById("footerNote").textContent = SITE_CONFIG.footerNote;
  }

  function renderNavAndCustomSections() {
    const navTabs = document.getElementById("navTabs");
    const main = document.getElementById("mainContent");

    const builtInTabs = [
      { id: "exams", label: "Kho đề thi" },
      { id: "knowledge", label: "Kiến thức & Mẹo" },
      { id: "tools", label: "Công cụ ôn thi" },
    ];

    const customTabs = (typeof CUSTOM_SECTIONS !== "undefined" ? CUSTOM_SECTIONS : []).map((sec) => ({
      id: sec.id,
      label: sec.navLabel || sec.title,
    }));

    const allTabs = [...builtInTabs, ...customTabs];
    navTabs.innerHTML = allTabs
      .map(
        (t) =>
          `<button class="nav-tab ${t.id === state.activeTab ? "active" : ""}" data-tab="${t.id}">${t.label}</button>`
      )
      .join("");

    (typeof CUSTOM_SECTIONS !== "undefined" ? CUSTOM_SECTIONS : []).forEach((sec) => {
      if (document.getElementById("sec-" + sec.id)) return;
      const el = document.createElement("section");
      el.className = "section";
      el.id = "sec-" + sec.id;
      el.innerHTML = `
        <div class="section-head">
          <h2>${sec.title}</h2>
          <p>${sec.subtitle || ""}</p>
        </div>
        <div class="grid">
          ${
            sec.items && sec.items.length
              ? sec.items
                  .map(
                    (item) => `
                <article class="card">
                  <div class="card-top">
                    <span class="badge badge-official">${item.tag || "Tài liệu"}</span>
                  </div>
                  <h3 class="card-title">${item.title}</h3>
                  <p class="card-desc">${item.description || ""}</p>
                  ${
                    item.url
                      ? `<div class="card-actions">
                          <a class="btn btn-primary" href="${item.url}" target="_blank" rel="noopener">${item.buttonText || "Mở liên kết"} ↗</a>
                        </div>`
                      : ""
                  }
                </article>`
                  )
                  .join("")
              : renderComingSoonCard("Sẽ mở sớm", "Nội dung cho mục này đang được chuẩn bị.")
          }
        </div>
      `;
      main.appendChild(el);
    });

    navTabs.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".section").forEach((s) => s.classList.toggle("active", s.id === "sec-" + tabId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateProgress() {
    const total = EXAMS.length;
    const done = state.doneIds.filter((id) => EXAMS.some((e) => e.id === id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("progressCount").textContent = `${done}/${total} đề`;
    document.getElementById("progressFill").style.width = pct + "%";
    document.getElementById("progressSub").textContent =
      total > 0 && done === total
        ? "Xuất sắc! Bạn đã hoàn thành toàn bộ kho đề!"
        : `Đã hoàn thành ${pct}% • Nhấn ✓ trên từng đề để đánh dấu`;
  }

  function getSubjectName(subjectId) {
    const found = SUBJECTS.find((s) => s.id === subjectId);
    return found ? found.name : subjectId;
  }

  function renderSubjectBar() {
    const bar = document.getElementById("subjectBar");
    const allItems = [
      { id: "all", name: "Tất cả môn", icon: "📚", count: EXAMS.length },
      ...SUBJECTS.map((s) => ({
        ...s,
        count: EXAMS.filter((e) => e.subject === s.id).length,
      })),
    ];

    bar.innerHTML = allItems
      .map(
        (s) => `
        <button class="subject-pill ${state.subject === s.id ? "active" : ""}" data-subject="${s.id}">
          <span>${s.icon || "📘"}</span>
          <span>${s.name}</span>
          <span class="subject-count">${s.count}</span>
        </button>`
      )
      .join("");

    bar.querySelectorAll(".subject-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.subject = btn.dataset.subject;
        state.year = "all";
        state.category = "all";
        renderSubjectBar();
        renderYearFilters();
        renderCategoryFilters();
        renderExams();
      });
    });
  }

  function getSubjectExams() {
    return state.subject === "all" ? EXAMS : EXAMS.filter((e) => e.subject === state.subject);
  }

  function renderYearFilters() {
    const subExams = getSubjectExams();
    const wrap = document.getElementById("yearFilters");
    if (!subExams.length) {
      wrap.innerHTML = "";
      return;
    }
    const years = ["all", ...Array.from(new Set(subExams.map((e) => e.year)))];
    wrap.innerHTML =
      `<span class="filter-group-label">Năm:</span>` +
      years
        .map(
          (y) =>
            `<button class="chip ${state.year === y ? "active" : ""}" data-year="${y}">${
              y === "all" ? "Tất cả" : y
            }</button>`
        )
        .join("");

    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.year = btn.dataset.year;
        renderYearFilters();
        renderExams();
      });
    });
  }

  function renderCategoryFilters() {
    const subExams = getSubjectExams();
    const wrap = document.getElementById("categoryFilters");
    if (!subExams.length) {
      wrap.innerHTML = "";
      return;
    }
    const cats = [
      { id: "all", label: "Tất cả" },
      { id: "real", label: "Đề thi thật" },
      { id: "official", label: "Đề mẫu / minh họa" },
      { id: "new_format", label: "Đề cấu trúc mới" },
    ];
    wrap.innerHTML =
      `<span class="filter-group-label">Phân loại:</span>` +
      cats
        .map(
          (c) =>
            `<button class="chip ${state.category === c.id ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
        )
        .join("");

    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderCategoryFilters();
        renderExams();
      });
    });
  }

  function getBadgeClass(cat) {
    if (cat === "real") return "badge-real";
    if (cat === "official") return "badge-official";
    return "badge-new";
  }

  function renderComingSoonCard(title, desc) {
    return `
      <div class="coming-soon">
        <div class="coming-soon-icon">🚀</div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
    `;
  }

  function renderExams() {
    const grid = document.getElementById("examGrid");
    const subExams = getSubjectExams();

    if (!subExams.length) {
      const subName = getSubjectName(state.subject);
      grid.innerHTML = renderComingSoonCard(
        `Kho đề môn ${subName} — Sẽ mở sớm`,
        `Hiện chưa có đề môn ${subName}. Khi nào có file PDF, bạn chỉ cần bỏ vào thư mục pdfs/ và thêm vào file data.js là sẽ tự động hiện tại đây.`
      );
      return;
    }

    const q = state.search.trim().toLowerCase();
    const filtered = subExams.filter((e) => {
      if (state.year !== "all" && e.year !== state.year) return false;
      if (state.category !== "all" && e.category !== state.category) return false;
      if (q) {
        const hay = `${e.title} ${e.year} ${e.categoryLabel} ${getSubjectName(e.subject)} ${e.description} ${(
          e.tags || []
        ).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Không tìm thấy đề phù hợp. Thử đổi từ khóa hoặc bộ lọc nhé!</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((e) => {
        const isDone = state.doneIds.includes(e.id);
        return `
        <article class="card ${isDone ? "done" : ""}">
          <div class="card-top">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge ${getBadgeClass(e.category)}">${e.categoryLabel}</span>
              ${state.subject === "all" ? `<span class="badge badge-subject">${getSubjectName(e.subject)}</span>` : ""}
            </div>
            <span class="year-pill">${e.year}</span>
          </div>
          <h3 class="card-title">${e.title}</h3>
          <p class="card-desc">${e.description}</p>
          <div class="meta-row">
            <span>📄 ${e.pages} trang</span>
            <span>💾 ${e.size}</span>
            <span>✅ ${e.answerType}</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary" data-preview="${e.id}">Xem đề</button>
            <a class="btn btn-secondary" href="${e.file}" download>Tải PDF</a>
            <button class="btn btn-done ${isDone ? "active" : ""}" data-done="${e.id}" title="${
              isDone ? "Bỏ đánh dấu đã làm" : "Đánh dấu đã làm"
            }">${isDone ? "✓ Đã làm" : "✓"}</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exam = EXAMS.find((x) => x.id === btn.dataset.preview);
        if (exam) openPreview(exam);
      });
    });

    grid.querySelectorAll("[data-done]").forEach((btn) => {
      btn.addEventListener("click", () => toggleDone(btn.dataset.done));
    });
  }

  function toggleDone(id) {
    if (state.doneIds.includes(id)) {
      state.doneIds = state.doneIds.filter((x) => x !== id);
    } else {
      state.doneIds.push(id);
    }
    localStorage.setItem(DONE_KEY, JSON.stringify(state.doneIds));
    updateProgress();
    renderExams();
  }

  function openPreview(exam) {
    const modal = document.getElementById("pdfModal");
    document.getElementById("modalTitle").textContent = exam.title;
    document.getElementById("modalFrame").src = exam.file;
    document.getElementById("modalNewTab").href = exam.file;
    document.getElementById("modalDownload").href = exam.file;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    const modal = document.getElementById("pdfModal");
    modal.classList.remove("open");
    document.getElementById("modalFrame").src = "about:blank";
    document.body.style.overflow = "";
  }

  function renderKnowledge() {
    const grid = document.getElementById("knowledgeGrid");
    if (!KNOWLEDGE_ITEMS.length) {
      grid.innerHTML = renderComingSoonCard(
        "Sẽ mở sớm",
        "Mục Kiến thức & Mẹo làm bài đang được để trống để bạn bổ sung sau. Khi cần thêm, chỉ cần điền vào KNOWLEDGE_ITEMS trong file data.js."
      );
      return;
    }
    grid.innerHTML = KNOWLEDGE_ITEMS.map(
      (k) => `
      <article class="card">
        <div class="card-top">
          <span class="badge badge-official">${k.tag}</span>
        </div>
        <h3 class="card-title">${k.title}</h3>
        <p class="card-desc">${k.summary || ""}</p>
        ${
          k.bullets && k.bullets.length
            ? `<ul class="knowledge-list">${k.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
            : ""
        }
        ${
          k.link
            ? `<div class="card-actions"><a class="btn btn-secondary" href="${k.link}" target="_blank" rel="noopener">Xem thêm ↗</a></div>`
            : ""
        }
      </article>
    `
    ).join("");
  }

  function renderTools() {
    const grid = document.getElementById("toolLinksGrid");
    if (!TOOL_LINKS.length) {
      grid.innerHTML = renderComingSoonCard(
        "Sẽ mở sớm",
        "Mục Công cụ ôn thi đang được để trống để bạn bổ sung sau. Khi cần thêm, chỉ cần điền vào TOOL_LINKS trong file data.js."
      );
      return;
    }
    grid.innerHTML = TOOL_LINKS.map(
      (t) => `
      <article class="card">
        <div class="card-top">
          <span style="font-size:1.35rem">${t.icon || "🛠️"}</span>
          <span class="badge badge-new">${t.badge || "Công cụ"}</span>
        </div>
        <h3 class="card-title">${t.title}</h3>
        <p class="card-desc">${t.description || ""}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="${t.url}" ${t.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>Mở công cụ ↗</a>
        </div>
      </article>
    `
    ).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initBranding();
    renderNavAndCustomSections();
    renderSubjectBar();
    renderYearFilters();
    renderCategoryFilters();
    renderExams();
    updateProgress();
    renderKnowledge();
    renderTools();

    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    document.getElementById("examSearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderExams();
    });
    document.getElementById("modalClose").addEventListener("click", closePreview);
    document.getElementById("pdfModal").addEventListener("click", (e) => {
      if (e.target.id === "pdfModal") closePreview();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePreview();
    });
  });
})();
