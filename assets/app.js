// ============================================================
// CẤU HÌNH — điền 2 URL này sau khi làm theo README.md
// ============================================================
const CONFIG = {
  // URL CSV "Publish to web" của tab NoiDung trong Google Sheet (để trống nếu chưa cấu hình)
  CONTENT_CSV_URL: "",
  // URL Web App của Google Apps Script (để trống nếu chưa cấu hình) — dùng để ghi log
  LOG_WEBHOOK_URL: ""
};

// ============================================================
// GHI LOG VỀ GOOGLE SHEET (không chặn UI, im lặng nếu lỗi/chưa cấu hình)
// ============================================================
function logToSheet(action, detail) {
  if (!CONFIG.LOG_WEBHOOK_URL) return;
  try {
    fetch(CONFIG.LOG_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        action,
        detail,
        page: location.pathname
      })
    }).catch(() => {});
  } catch (e) { /* im lặng bỏ qua */ }
}

// ============================================================
// NẠP NỘI DUNG BÀI HỌC TỪ GOOGLE SHEET (nếu đã cấu hình), fallback về data.js
// Cột kỳ vọng trong sheet "NoiDung": id | code | title | points
// (points: các ý cách nhau bởi dấu " || ")
// ============================================================
async function loadLessonsFromSheet() {
  if (!CONFIG.CONTENT_CSV_URL || typeof Papa === "undefined") return LESSONS;
  try {
    const res = await fetch(CONFIG.CONTENT_CSV_URL);
    if (!res.ok) throw new Error("fetch failed");
    const csvText = await res.text();
    const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true });
    if (!parsed.data || !parsed.data.length) return LESSONS;
    return parsed.data.map(row => ({
      id: row.id || row.code,
      code: row.code || "",
      title: row.title || "",
      points: (row.points || "").split("||").map(s => s.trim()).filter(Boolean)
    }));
  } catch (e) {
    console.warn("Không tải được nội dung từ Google Sheet, dùng dữ liệu cục bộ.", e);
    return LESSONS;
  }
}

// ============================================================
// TAB SWITCHING
// ============================================================
function initTabs() {
  const btns = document.querySelectorAll(".tab-btn");
  const views = document.querySelectorAll(".view");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      views.forEach(v => v.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.target).classList.add("active");
      logToSheet("tab_switch", btn.dataset.target);
    });
  });
}

// ============================================================
// CÂY LỊCH SỬ
// ============================================================
function renderTree() {
  const trunk = document.getElementById("trunk");
  trunk.innerHTML = "";

  HISTORY_TREE.forEach(period => {
    const el = document.createElement("div");
    el.className = "period";
    el.id = period.id;

    el.innerHTML = `
      <button class="period-btn" aria-expanded="false">
        <span class="node-dot"></span>
        <span class="period-range">${period.range}</span>
        <span class="period-title">${period.title}</span>
        <span class="period-caret">▸</span>
      </button>
      <p class="period-trunk-text">${period.trunk}</p>
      <div class="branches">
        <div class="branches-inner">
          <div class="branch-grid">
            ${period.branches.map((b, i) => `
              <div class="branch-card kind-${b.kind}" style="animation-delay:${i * 60}ms">
                <span class="branch-kind">${labelForKind(b.kind)}</span>
                <div class="branch-title">${b.title}</div>
                <div class="branch-detail">${b.detail}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    const btn = el.querySelector(".period-btn");
    btn.addEventListener("click", () => {
      const isOpen = el.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) logToSheet("tree_expand", period.id + " — " + period.title);
    });

    trunk.appendChild(el);
  });
}

function labelForKind(kind) {
  return { event: "Sự kiện", movement: "Phong trào", note: "Điều cần nhớ" }[kind] || kind;
}

// ============================================================
// TRA CỨU BÀI HỌC
// ============================================================
let LESSON_DATA = LESSONS;

function renderLessons(list) {
  const wrap = document.getElementById("lesson-results");
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state">Không tìm thấy nội dung phù hợp. Thử từ khóa khác.</div>`;
    return;
  }
  wrap.innerHTML = list.map(l => `
    <article class="lesson-card">
      <div class="lesson-code">${l.code}</div>
      <h3 class="lesson-title">${l.title}</h3>
      <ul class="lesson-points">
        ${l.points.map(p => `<li>${p}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function highlight(text, term) {
  if (!term) return text;
  const re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
  return text.replace(re, "<mark>$1</mark>");
}

function initSearch() {
  const input = document.getElementById("search-input");
  let debounce;
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      const term = input.value.trim();
      if (!term) { renderLessons(LESSON_DATA); return; }
      const lower = term.toLowerCase();
      const filtered = LESSON_DATA
        .filter(l =>
          l.title.toLowerCase().includes(lower) ||
          l.code.toLowerCase().includes(lower) ||
          l.points.some(p => p.toLowerCase().includes(lower))
        )
        .map(l => ({
          ...l,
          title: highlight(l.title, term),
          points: l.points.map(p => highlight(p, term))
        }));
      renderLessons(filtered);
      logToSheet("search", term);
    }, 200);
  });
}

// ============================================================
// INIT
// ============================================================
(async function init() {
  initTabs();
  renderTree();
  initSearch();
  LESSON_DATA = await loadLessonsFromSheet();
  renderLessons(LESSON_DATA);
  logToSheet("page_view", document.title);
})();
