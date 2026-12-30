/* PaperSpark 纸间火花 — Interactive Recommender, Micro-Labs, Live A4 Preview & Journal */

(function () {
  const KITS = window.PAPERSPARK_KITS || [];
  const BOOKS = window.PAPERSPARK_BOOKS || [];
  const UPCOMING = window.PAPERSPARK_UPCOMING || [];
  const INTEREST_CHIPS = window.PAPERSPARK_INTEREST_CHIPS || [];
  const KEYWORD_MAP = window.PAPERSPARK_KEYWORD_MAP || [];
  const REPO_URL = window.PAPERSPARK_REPO || "https://github.com/FrankZeChen/paper-spark";

  const PLAYED_KEY = "paperspark_played_kits_v1";
  const JOURNAL_KEY = "paperspark_journal_v1";
  const CHILD_NAME_KEY = "paperspark_child_name_v1";

  function loadText(key) {
    try {
      return (localStorage.getItem(key) || "").trim();
    } catch {
      return "";
    }
  }

  const state = {
    query: "",
    selectedInterests: new Set(),
    age: "all",
    effort: "all",
    domain: "all",
    sortMode: "code",
    spotlightId: null,
    openBookId: BOOKS[0] ? BOOKS[0].id : null,
    played: loadSet(PLAYED_KEY),
    journal: loadArray(JOURNAL_KEY),
    childName: loadText(CHILD_NAME_KEY),
    bridgeMode: "flat",
    bridgeBlocks: 0,
    torchAutoTimer: null
  };

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function loadArray(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function miniIcon(name) {
    const map = {
      dino: `<svg width="14" height="14" viewBox="0 0 24 24"><path stroke="#1e293b" stroke-width="2" fill="#4ade80" d="M4 18 Q8 16 10 12 Q12 8 15 10 V5 Q15 3 18 3 Q21 3 21 6 Q21 8 18 8 V19 H14 V16 H10 V19 H6 Z"/></svg>`,
      spark: `<svg width="14" height="14" viewBox="0 0 24 24"><polygon stroke="#1e293b" stroke-width="1.8" fill="#fde047" points="12,2 14.8,9 22,9.5 16.5,14 18.2,21 12,17.2 5.8,21 7.5,14 2,9.5 9.2,9"/></svg>`,
      shop: `<svg width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="12" rx="2" stroke="#1e293b" stroke-width="2" fill="#ffe4e6"/><path d="M2 9 L5 3 H19 L22 9 Z" stroke="#1e293b" stroke-width="2" fill="#fb7185"/></svg>`,
      truck: `<svg width="14" height="14" viewBox="0 0 24 24"><rect x="2" y="7" width="13" height="9" rx="1.5" stroke="#1e293b" stroke-width="2" fill="#f43f5e"/><path d="M15 9 H19 L22 13 V16 H15 Z" stroke="#1e293b" stroke-width="2" fill="#bae6fd"/><circle cx="7" cy="17" r="2.6" fill="#1e293b"/><circle cx="17.5" cy="17" r="2.6" fill="#1e293b"/></svg>`,
      star: `<svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#1e293b" stroke-width="2" fill="#fef08a"/><text x="12" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b">3</text></svg>`,
      palette: `<svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#1e293b" stroke-width="2" fill="#ede9fe"/><circle cx="9" cy="10" r="1.8" fill="#f43f5e"/><circle cx="15" cy="10" r="1.8" fill="#38bdf8"/><circle cx="12" cy="15.5" r="1.8" fill="#4ade80"/></svg>`,
      leaf: `<svg width="14" height="14" viewBox="0 0 24 24"><path stroke="#1e293b" stroke-width="2" stroke-linejoin="round" fill="#86efac" d="M4 20 Q4 6 20 4 Q18 18 4 20 Z"/><line x1="4" y1="20" x2="14" y2="10" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/></svg>`
    };
    return map[name] || "";
  }

  function kitIconSvg(type) {
    if (type === "flashlight") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 60" aria-hidden="true">
          <line stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" x1="58" y1="16" x2="73" y2="8" />
          <line stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" x1="62" y1="30" x2="76" y2="30" />
          <line stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" x1="58" y1="44" x2="73" y2="52" />
          <path stroke="#1e293b" stroke-width="3.4" stroke-linejoin="round" fill="#fde047" d="M8 22 H34 L46 12 H54 V48 H46 L34 38 H8 Q4 30 8 22 Z" />
          <rect stroke="#1e293b" stroke-width="2.4" fill="#ffffff" x="16" y="26" width="12" height="8" rx="3" />
          <line stroke="#1e293b" stroke-width="2.6" x1="46" y1="12" x2="46" y2="48" />
        </svg>`;
    }
    if (type === "icecream") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <polygon stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round" fill="#f6c98e" points="24,42 56,42 40,74" />
          <path stroke="#1e293b" stroke-width="2" fill="none" d="M30 52 L48 42 M35 62 L52 48 M50 52 L32 42" />
          <path stroke="#1e293b" stroke-width="3.2" fill="#fda4af" d="M18 40 Q18 16 40 16 Q62 16 62 40 Q56 46 48 42 Q40 48 32 42 Q24 46 18 40 Z" />
          <circle stroke="#1e293b" stroke-width="2.4" fill="#f43f5e" cx="40" cy="14" r="7" />
        </svg>`;
    }
    if (type === "barber") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <circle stroke="#1e293b" stroke-width="3.2" fill="#fde68a" cx="22" cy="58" r="11" />
          <circle stroke="#1e293b" stroke-width="3.2" fill="#fde68a" cx="58" cy="58" r="11" />
          <circle fill="#ffffff" stroke="#1e293b" stroke-width="2" cx="22" cy="58" r="5" />
          <circle fill="#ffffff" stroke="#1e293b" stroke-width="2" cx="58" cy="58" r="5" />
          <line stroke="#1e293b" stroke-width="4.6" stroke-linecap="round" x1="28" y1="48" x2="56" y2="12" />
          <line stroke="#1e293b" stroke-width="4.6" stroke-linecap="round" x1="52" y1="48" x2="24" y2="12" />
          <circle fill="#f43f5e" stroke="#1e293b" stroke-width="2" cx="40" cy="33" r="4" />
        </svg>`;
    }
    if (type === "camera") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 68" aria-hidden="true">
          <path stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round" fill="#fef9c3" d="M28 18 L32 10 H48 L52 18 Z" />
          <rect stroke="#1e293b" stroke-width="3.2" fill="#bae6fd" x="8" y="18" width="64" height="40" rx="8" />
          <circle stroke="#1e293b" stroke-width="3.2" fill="#ffffff" cx="40" cy="38" r="14" />
          <circle stroke="#1e293b" stroke-width="2.4" stroke-dasharray="4 3" fill="#fef08a" cx="40" cy="38" r="8" />
          <rect stroke="#1e293b" stroke-width="2.2" fill="#fb7185" x="14" y="12" width="12" height="6" rx="2" />
        </svg>`;
    }
    if (type === "snowflake") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <g stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" fill="none">
            <line x1="40" y1="8" x2="40" y2="72" />
            <line x1="12.3" y1="24" x2="67.7" y2="56" />
            <line x1="67.7" y1="24" x2="12.3" y2="56" />
            <path d="M32 18 L40 26 L48 18 M32 62 L40 54 L48 62" />
          </g>
          <polygon stroke="#1e293b" stroke-width="2.8" fill="#bae6fd" points="40,24 54,32 54,48 40,56 26,48 26,32" />
        </svg>`;
    }
    if (type === "shapes") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <polygon stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round" fill="#86efac" points="40,8 66,40 14,40" />
          <rect stroke="#1e293b" stroke-width="3.2" fill="#fde68a" x="12" y="44" width="26" height="26" rx="3" />
          <circle stroke="#1e293b" stroke-width="3.2" fill="#fda4af" cx="56" cy="57" r="14" />
        </svg>`;
    }
    if (type === "leaf") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <path stroke="#1e293b" stroke-width="3.6" stroke-linejoin="round" fill="#86efac" d="M16 64 Q14 20 66 14 Q62 62 16 64 Z" />
          <path stroke="#1e293b" stroke-width="2.8" stroke-linecap="round" fill="none" d="M16 64 L50 30 M28 52 L28 38 M38 42 L52 42" />
        </svg>`;
    }
    if (type === "emotion") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <circle stroke="#1e293b" stroke-width="3.4" fill="#fde047" cx="40" cy="42" r="24" />
          <path stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none" d="M28 36 Q32 28 36 36 M44 36 Q48 28 52 36 M28 48 Q40 60 52 48" />
          <polygon stroke="#1e293b" stroke-width="2" fill="#fb7185" points="40,6 43,13 50,14 44,19 46,26 40,22 34,26 36,19 30,14 37,13" />
        </svg>`;
    }
    if (type === "footprint") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <circle stroke="#1e293b" stroke-width="3.4" fill="#86efac" cx="40" cy="46" r="20" />
          <ellipse stroke="#1e293b" stroke-width="2.8" fill="#86efac" cx="22" cy="24" rx="6" ry="7.5" />
          <ellipse stroke="#1e293b" stroke-width="2.8" fill="#86efac" cx="40" cy="18" rx="6.5" ry="7.5" />
          <ellipse stroke="#1e293b" stroke-width="2.8" fill="#86efac" cx="58" cy="24" rx="6" ry="7.5" />
        </svg>`;
    }
    if (type === "music") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <path stroke="#1e293b" stroke-width="3.4" stroke-linejoin="round" fill="#c084fc" d="M30 56 V20 L62 12 V48" />
          <circle stroke="#1e293b" stroke-width="3.4" fill="#fde047" cx="22" cy="56" r="10" />
          <circle stroke="#1e293b" stroke-width="3.4" fill="#38bdf8" cx="54" cy="48" r="10" />
        </svg>`;
    }
    if (type === "shadow") {
      return `
        <svg width="44" height="44" viewBox="0 0 80 80" aria-hidden="true">
          <path fill="#1e293b" d="M48 12 A28 28 0 1 0 60 60 A22 22 0 1 1 48 12 Z" />
          <polygon fill="#fde047" stroke="#1e293b" stroke-width="2" points="30,36 33,43 40,44 34,48 36,55 30,51 24,55 26,48 20,44 27,43" />
        </svg>`;
    }
    return `
      <svg width="44" height="44" viewBox="0 0 100 80" aria-hidden="true">
        <path stroke="#1e293b" stroke-width="3.6" fill="#f43f5e" d="M12 56 V28 Q12 20 22 20 H60 L70 36 H82 Q89 36 89 44 V56 Q89 60 83 60 H18 Q12 60 12 56 Z" />
        <path stroke="#1e293b" stroke-width="2.6" fill="#bae6fd" d="M46 25 H58 L64 36 H46 Z" />
        <circle stroke="#1e293b" stroke-width="3" fill="#334155" cx="30" cy="60" r="10" />
        <circle stroke="#1e293b" stroke-width="2" fill="#fde047" cx="30" cy="60" r="4" />
        <circle stroke="#1e293b" stroke-width="3" fill="#334155" cx="72" cy="60" r="10" />
        <circle stroke="#1e293b" stroke-width="2" fill="#fde047" cx="72" cy="60" r="4" />
      </svg>`;
  }

  function findIpMapping(q) {
    const clean = q.trim().toLowerCase();
    if (!clean) return null;
    for (const rule of KEYWORD_MAP) {
      const hit = rule.triggers.find((t) => clean.includes(t.toLowerCase()));
      if (hit) return { matched: hit, ...rule };
    }
    return null;
  }

  function kitOrder(kit) {
    const n = parseInt(kit.id, 10);
    return Number.isNaN(n) ? 999 : n;
  }

  function effortRank(kit) {
    if (kit.effort === "zero-cut") return 0;
    if (kit.effort === "straight-cut") return 1;
    return 2;
  }

  function compareLightness(a, b) {
    if (a.kit.pages !== b.kit.pages) return a.kit.pages - b.kit.pages;
    if (effortRank(a.kit) !== effortRank(b.kit)) return effortRank(a.kit) - effortRank(b.kit);
    if (a.kit.prepMinutes !== b.kit.prepMinutes) return a.kit.prepMinutes - b.kit.prepMinutes;
    return kitOrder(a.kit) - kitOrder(b.kit);
  }

  function scoreAndFilter() {
    const q = state.query.trim().toLowerCase();
    const tokens = q ? q.split(/[\s,，、/]+/).filter(Boolean) : [];
    const ipRule = findIpMapping(q);
    const hasFilter =
      tokens.length > 0 ||
      state.selectedInterests.size > 0 ||
      state.age !== "all" ||
      state.effort !== "all" ||
      state.domain !== "all";

    const matched = KITS.map((kit) => {
      let score = 0;
      const reasons = [];

      if (state.age !== "all" && !kit.ages.includes(state.age)) return null;
      if (state.effort !== "all" && kit.effort !== state.effort) return null;
      if (state.domain !== "all" && !kit.domains.includes(state.domain)) return null;

      if (state.age === "4" && kit.pages <= 2) {
        score += 3;
      } else if (state.age === "6" && kit.pages > 2) {
        score += 2;
      }

      for (const tag of state.selectedInterests) {
        if (kit.interestTags.includes(tag)) {
          score += 6;
          reasons.push(`契合兴趣「${tag}」`);
        }
      }

      if (ipRule && kit.interestTags.includes(ipRule.originalTag)) {
        score += 10;
        reasons.push(`承接「${ipRule.label}」原创主题`);
      }

      if (tokens.length > 0) {
        const haystack = [
          kit.title, kit.subtitle, ...kit.interestTags, ...kit.keywords,
          ...kit.domainLabels, ...kit.pedagogy, ...kit.moodTags
        ].join(" ").toLowerCase();

        for (const tok of tokens) {
          if (kit.keywords.some((k) => k.toLowerCase() === tok)) {
            score += 8;
            reasons.push(`精准匹配「${tok}」`);
          } else if (haystack.includes(tok)) {
            score += 4;
            reasons.push(`包含「${tok}」`);
          }
        }
      }

      if ((tokens.length > 0 || state.selectedInterests.size > 0) && score === 0) {
        return null;
      }

      return { kit, score, reasons: [...new Set(reasons)].slice(0, 2) };
    }).filter(Boolean);

    // Smart pick for Tonight's Prescription card:
    // spotlight > top match when filtered > lightest starter kit when unfiltered
    let bestItem = null;
    if (matched.length > 0) {
      if (state.spotlightId) {
        bestItem = matched.find((x) => x.kit.id === state.spotlightId) || null;
      }
      if (!bestItem) {
        bestItem = hasFilter
          ? matched.slice().sort((a, b) => b.score - a.score || kitOrder(a.kit) - kitOrder(b.kit))[0]
          : matched.slice().sort(compareLightness)[0];
      }
    }

    // Shelf display order:
    // filtered -> relevance desc (tie-break by kit number asc)
    // unfiltered -> user's selected sort mode (default: sequential Kit #01 -> #12)
    const items = matched.slice().sort((a, b) => {
      if (hasFilter) {
        return b.score - a.score || kitOrder(a.kit) - kitOrder(b.kit);
      }
      if (state.sortMode === "easy") {
        return compareLightness(a, b);
      }
      return kitOrder(a.kit) - kitOrder(b.kit);
    });

    return { items, bestItem, ipRule, hasFilter };
  }

  function renderChips() {
    const wrap = document.getElementById("interest-chips");
    wrap.innerHTML = INTEREST_CHIPS.map(
      (c) => `
      <button type="button" class="chip ${state.selectedInterests.has(c.tag) ? "active" : ""}" data-tag="${c.tag}">
        ${miniIcon(c.icon)} ${c.tag}
      </button>`
    ).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.dataset.tag;
        if (state.selectedInterests.has(tag)) state.selectedInterests.delete(tag);
        else state.selectedInterests.add(tag);
        state.spotlightId = null;
        render();
      });
    });
  }

  function renderPrescription(topItem, hasFilter) {
    const slot = document.getElementById("prescription-slot");
    if (!topItem) {
      slot.innerHTML = "";
      return;
    }
    const { kit, reasons } = topItem;
    const badgeText = hasFilter
      ? `今晚最推荐 · ${reasons.join(" · ") || "符合全部筛选"}`
      : state.spotlightId === kit.id
        ? "摇签结果 · 今晚就玩这套！"
        : `今晚首选处方 · ${kit.pages} 页极简开玩`;

    slot.innerHTML = `
      <div class="prescription ${kit.accent}">
        <div class="pres-left">
          <span class="pres-tag">${badgeText}</span>
          <h3>${kit.code}：${kit.title}</h3>
          <p>${kit.subtitle}</p>
          <div class="pres-meta">
            <span class="meta-badge effort-${kit.effort}">${kit.effortEmoji} ${kit.effortLabel}</span>
            <span class="meta-badge">准备约 ${kit.prepMinutes} 分钟</span>
            <span class="meta-badge">${kit.pages} 页 A4</span>
            <span class="meta-badge">${kit.moodTags.join(" · ")}</span>
          </div>
          <div class="pres-btns">
            <button type="button" class="btn btn-sm btn-ink" data-pres-preview="${kit.id}">${state.childName ? `定制打印「${state.childName}」版` : "在线预览 A4 原图"}</button>
            <a class="btn btn-sm btn-sun" href="${kit.pdfs.bw}" target="_blank" rel="noopener">黑白涂色版 PDF</a>
            <a class="btn btn-sm" href="${kit.pdfs.color}" target="_blank" rel="noopener">彩色打印版 PDF</a>
          </div>
        </div>
        <div class="pres-right">
          <h4>今晚可以直接问孩子的 3 句话</h4>
          <ol class="pres-questions">
            ${kit.parentQuestions.map((q) => `<li>${q}</li>`).join("")}
          </ol>
          <div style="font-size:11.6px;color:var(--muted);margin-top:auto;">
            家里备好：${kit.homeItems.slice(0, 3).join(" / ")}
          </div>
        </div>
      </div>`;

    slot.querySelector("[data-pres-preview]").addEventListener("click", () => openPreview(kit.id));
  }

  function updateSortButtons() {
    const codeBtn = document.getElementById("btn-sort-code");
    const easyBtn = document.getElementById("btn-sort-easy");
    if (!codeBtn || !easyBtn) return;
    const isCode = state.sortMode === "code";
    codeBtn.classList.toggle("active", isCode);
    codeBtn.setAttribute("aria-pressed", String(isCode));
    easyBtn.classList.toggle("active", !isCode);
    easyBtn.setAttribute("aria-pressed", String(!isCode));
  }

  function renderResults() {
    const { items, bestItem, ipRule, hasFilter } = scoreAndFilter();
    const notice = document.getElementById("ip-notice");
    const grid = document.getElementById("kits-grid");
    const summary = document.getElementById("results-summary");
    document.getElementById("played-count").textContent = `${state.played.size}/${KITS.length}`;
    updateSortButtons();

    if (ipRule) {
      notice.textContent = `版权安全转化：已将「${ipRule.matched}」映射到 100% 原创主题「${ipRule.label}」——${ipRule.hint}。`;
      notice.classList.add("show");
    } else {
      notice.classList.remove("show");
    }

    renderPrescription(bestItem, hasFilter);

    summary.textContent = hasFilter
      ? `匹配到 ${items.length} 套活动包（当前按契合度排序）`
      : state.sortMode === "easy"
        ? `共 ${KITS.length} 套可打印活动包（当前按轻松度优先排序）`
        : `共 ${KITS.length} 套可打印活动包（当前按编号 01→${String(KITS.length).padStart(2, "0")} 排序）`;

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="margin:0 0 8px;">暂未找到完全匹配的活动包</h3>
          <p style="margin:0 0 14px;color:var(--muted);font-size:14px;">试试放宽筛选条件，或到下方路线图点击「去 GitHub 许愿」这个新主题！</p>
          <button type="button" class="btn btn-sun" id="btn-empty-reset">查看全部活动包</button>
        </div>`;
      document.getElementById("btn-empty-reset").addEventListener("click", resetAll);
      return;
    }

    grid.innerHTML = items
      .map(({ kit, reasons }) => {
        const isPlayed = state.played.has(kit.id);
        const isSpotlight = state.spotlightId === kit.id;
        return `
        <article class="kit-card ${isSpotlight ? "spotlight" : ""}" id="card-${kit.id}">
          <div class="kit-banner ${kit.accent}">
            <div>
              <span class="kit-code">${kit.code}</span>
              <h3>${kit.title}</h3>
            </div>
            <div class="kit-art">${kitIconSvg(kit.iconType)}</div>
          </div>
          <div class="kit-body">
            ${reasons.length ? `<div class="match-reason">匹配：${reasons.join(" · ")}</div>` : ""}
            <p class="kit-sub">${kit.subtitle}</p>
            <div class="kit-meta">
              <span class="meta-badge effort-${kit.effort}">${kit.effortEmoji} ${kit.effortLabel}</span>
              <span class="meta-badge">${kit.pages} 页 A4</span>
              <span class="meta-badge">${kit.ageLabel}</span>
              <span class="meta-badge">${kit.duration}</span>
            </div>
            <div class="kit-tags">
              ${kit.pedagogy.map((p) => `<span class="kit-tag">${p}</span>`).join("")}
            </div>
            <div class="kit-actions">
              <div class="dl-row">
                <a class="dl-btn bw" href="${kit.pdfs.bw}" target="_blank" rel="noopener">黑白涂色 PDF</a>
                <a class="dl-btn color" href="${kit.pdfs.color}" target="_blank" rel="noopener">彩色打印 PDF</a>
              </div>
              <div class="card-util-row">
                <button type="button" class="util-btn" data-action="preview" data-id="${kit.id}">在线预览</button>
                <button type="button" class="util-btn" data-action="detail" data-id="${kit.id}">玩法清单</button>
                <button type="button" class="util-btn ${isPlayed ? "played" : ""}" data-action="toggle-played" data-id="${kit.id}">
                  ${isPlayed ? "✓ 已玩" : "打卡"}
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-action='preview']").forEach((b) => b.addEventListener("click", () => openPreview(b.dataset.id)));
    grid.querySelectorAll("[data-action='detail']").forEach((b) => b.addEventListener("click", () => openDetail(b.dataset.id)));
    grid.querySelectorAll("[data-action='toggle-played']").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.id;
        if (state.played.has(id)) state.played.delete(id);
        else {
          state.played.add(id);
          showToast("打卡成功！已保存在你的浏览器本地");
        }
        saveJson(PLAYED_KEY, [...state.played]);
        render();
      });
    });
  }

  function renderBooks() {
    const wrap = document.getElementById("books-grid");
    wrap.innerHTML = BOOKS.map((b) => {
      const isOpen = state.openBookId === b.id;
      const linkedKits = b.kitIds
        .map((id) => KITS.find((k) => k.id === id))
        .filter(Boolean);

      return `
      <article class="book-card ${isOpen ? "open" : ""}" data-book="${b.id}">
        <div class="book-meta">
          <span class="book-author">${b.author}</span>
          <span style="font-size:11.5px;font-weight:800;color:var(--muted);">${isOpen ? "已展开" : "点我展开"}</span>
        </div>
        <h3>${b.book}</h3>
        <div class="book-principle">${b.principle}</div>
        <div class="book-detail">${b.takeaway}</div>
        ${isOpen ? `<div class="book-pitfall">${b.pitfall}</div>` : ""}
        <div class="book-links">
          ${linkedKits.map((k) => `<button type="button" class="btn btn-sm" data-jump-kit="${k.id}">${k.code} ${k.title.slice(0, 5)}…</button>`).join("")}
        </div>
      </article>`;
    }).join("");

    wrap.querySelectorAll(".book-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-jump-kit]")) return;
        state.openBookId = card.dataset.book;
        renderBooks();
      });
    });
    wrap.querySelectorAll("[data-jump-kit]").forEach((btn) => {
      btn.addEventListener("click", () => openDetail(btn.dataset.jumpKit));
    });
  }

  function renderJournal() {
    const select = document.getElementById("j-kit");
    if (select && !select.options.length) {
      select.innerHTML = KITS.map((k) => `<option value="${k.id}">${k.code} ${k.title}</option>`).join("");
    }
    const list = document.getElementById("journal-list");
    if (!state.journal.length) {
      list.innerHTML = `<div class="journal-empty">还没有记录哦！<br/>陪孩子玩完后在左边记一句真实反应，它会变成你们独一无二的成长手账。</div>`;
      return;
    }
    list.innerHTML = state.journal
      .slice()
      .reverse()
      .map((entry, idx) => {
        const realIdx = state.journal.length - 1 - idx;
        const kit = KITS.find((k) => k.id === entry.kitId);
        return `
        <div class="journal-entry">
          <div class="journal-entry-head">
            <span>${kit ? `${kit.code} ${kit.title}` : entry.kitId} · ${entry.date}${entry.age ? `（${entry.age}）` : ""}</span>
            <button type="button" class="journal-del" data-del="${realIdx}" title="删除这条记录">删除</button>
          </div>
          <div>${entry.note.replace(/</g, "&lt;")}</div>
        </div>`;
      })
      .join("");

    list.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.journal.splice(Number(btn.dataset.del), 1);
        saveJson(JOURNAL_KEY, state.journal);
        renderJournal();
      });
    });
  }

  function renderUpcoming() {
    const wrap = document.getElementById("roadmap-grid");
    wrap.innerHTML = UPCOMING.map((item) => {
      const title = encodeURIComponent(`[主题许愿] 期待上线 ${item.code}《${item.title}》`);
      const body = encodeURIComponent(`我家孩子也很喜欢这个方向！\n\n- 孩子年龄：\n- 最想增加的小玩法：\n`);
      const url = `${REPO_URL}/issues/new?title=${title}&body=${body}`;
      return `
      <div class="road-card">
        <div class="road-top"><span>${item.code} · ${item.pages}</span><span>${item.effort}</span></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="kit-tags">
          ${item.tags.map((t) => `<span class="kit-tag">${t}</span>`).join("")}
        </div>
        <a class="road-vote" href="${url}" target="_blank" rel="noopener">去 GitHub 许愿 / 投票</a>
      </div>`;
    }).join("");
  }

  function openDetail(kitId) {
    const kit = KITS.find((k) => k.id === kitId);
    if (!kit) return;
    document.getElementById("modal-body").innerHTML = `
      <span class="kit-code" style="margin-bottom:8px;">${kit.code} · ${kit.pages} 页 A4 · ${kit.effortEmoji} ${kit.effortLabel}</span>
      <h3>${kit.title}</h3>
      <p style="margin:0 0 12px;color:var(--ink-soft);font-size:13.8px;">${kit.subtitle}</p>
      <div class="dl-row" style="margin-bottom:8px;">
        <a class="dl-btn bw" href="${kit.pdfs.bw}" target="_blank" rel="noopener">下载黑白涂色版 PDF</a>
        <a class="dl-btn color" href="${kit.pdfs.color}" target="_blank" rel="noopener">下载彩色打印版 PDF</a>
      </div>
      <button type="button" class="btn btn-sm btn-sky" style="width:100%;" id="modal-open-live">在线逐页预览 A4 矢量原图</button>
      <div class="modal-block" style="background:var(--lavender);">
        <h4>背后的教育理念（${kit.pedagogy.join(" · ")}）</h4>
        <p style="margin:0;font-size:13px;">${kit.pedagogyNote}</p>
      </div>
      <div class="modal-block" style="background:var(--sun);">
        <h4>3 句直接可用的启发提问</h4>
        <ul>${kit.parentQuestions.map((q) => `<li>${q}</li>`).join("")}</ul>
      </div>
      <div class="modal-block">
        <h4>家里需要准备的小东西</h4>
        <ul>${kit.homeItems.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="modal-block">
        <h4>逐页内容预览</h4>
        <div class="page-preview-list">
          ${kit.previewPages.map((p) => `<div class="page-preview-item"><strong>${p.page} · ${p.name}：</strong>${p.desc}</div>`).join("")}
        </div>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.add("open");
    document.getElementById("modal-open-live").addEventListener("click", () => {
      document.getElementById("modal-backdrop").classList.remove("open");
      openPreview(kit.id);
    });
  }

  function buildLiveUrl(kit) {
    if (!state.childName) return kit.liveUrl;
    const sep = kit.liveUrl.includes("?") ? "&" : "?";
    return `${kit.liveUrl}${sep}child=${encodeURIComponent(state.childName)}`;
  }

  function updateChildNameHint() {
    const hint = document.getElementById("child-name-hint");
    if (!hint) return;
    if (state.childName) {
      hint.textContent = `已定制为「${state.childName}」的专属图纸，点「在线预览」后直接打印即生效！`;
    } else {
      hint.textContent = "填上小名后，点「在线预览」自动印到招牌、徽章与签名栏！";
    }
  }

  function openPreview(kitId) {
    const kit = KITS.find((k) => k.id === kitId);
    if (!kit) return;
    const liveUrl = buildLiveUrl(kit);
    document.getElementById("preview-title").textContent =
      state.childName
        ? `${kit.code}《${kit.title}》—「${state.childName}」专属预览（可切黑白/彩色并直接打印）`
        : `${kit.code}《${kit.title}》— 在线 A4 原图（可切换黑白/彩色）`;
    document.getElementById("preview-iframe").src = liveUrl;
    document.getElementById("preview-open-tab").href = liveUrl;
    document.getElementById("preview-dl-bw").href = kit.pdfs.bw;
    document.getElementById("preview-dl-color").href = kit.pdfs.color;
    document.getElementById("preview-backdrop").classList.add("open");
  }

  function closeModals() {
    document.getElementById("modal-backdrop").classList.remove("open");
    document.getElementById("preview-backdrop").classList.remove("open");
    document.getElementById("preview-iframe").src = "about:blank";
  }

  function resetAll() {
    state.query = "";
    state.selectedInterests.clear();
    state.age = "all";
    state.effort = "all";
    state.domain = "all";
    state.spotlightId = null;
    document.getElementById("search-input").value = "";
    document.getElementById("search-clear").classList.remove("show");
    document.getElementById("filter-age").value = "all";
    document.getElementById("filter-effort").value = "all";
    document.getElementById("filter-domain").value = "all";
    render();
  }

  function randomPick() {
    if (!KITS.length) return;
    resetAll();
    const chosen = KITS[Math.floor(Math.random() * KITS.length)];
    state.spotlightId = chosen.id;
    render();
    showToast(`今晚摇到了：${chosen.code}《${chosen.title}》！`);
  }

  /* ---- Interactive Lab A: Flashlight ---- */
  function initFlashlight() {
    const stage = document.getElementById("flashlight-stage");
    const autoBtn = document.getElementById("btn-auto-torch");

    function setPos(px, py) {
      stage.style.setProperty("--fx", `${px}px`);
      stage.style.setProperty("--fy", `${py}px`);
    }

    function stopAuto() {
      if (state.torchAutoTimer) {
        clearInterval(state.torchAutoTimer);
        state.torchAutoTimer = null;
        autoBtn.textContent = "自动巡游演示";
      }
    }

    function handleMove(clientX, clientY) {
      stopAuto();
      const rect = stage.getBoundingClientRect();
      setPos(clientX - rect.left, clientY - rect.top);
    }

    stage.addEventListener("pointermove", (e) => handleMove(e.clientX, e.clientY));
    stage.addEventListener("pointerdown", (e) => handleMove(e.clientX, e.clientY));

    // Initial resting spotlight right on the cute star sprite!
    setPos(240, 102);

    autoBtn.addEventListener("click", () => {
      if (state.torchAutoTimer) {
        stopAuto();
        return;
      }
      autoBtn.textContent = "停止巡游";
      let t = 0;
      state.torchAutoTimer = setInterval(() => {
        t += 0.055;
        const rect = stage.getBoundingClientRect();
        const x = rect.width * (0.5 + 0.36 * Math.sin(t));
        const y = rect.height * (0.48 + 0.16 * Math.cos(t * 1.6));
        setPos(x, y);
      }, 30);
    });
  }

  /* ---- Interactive Lab B: Bridge Load Simulator ---- */
  function renderBridge() {
    const deck = document.getElementById("bridge-deck");
    const blocksGroup = document.getElementById("bridge-blocks");
    const status = document.getElementById("bridge-status");
    const isFlat = state.bridgeMode === "flat";
    const n = state.bridgeBlocks;
    const collapsed = isFlat && n >= 2;

    status.classList.remove("collapsed", "strong");
    if (collapsed) {
      status.classList.add("collapsed");
      status.textContent = `啊哦！平纸桥放到第 ${n} 块就塌啦 → 试试切换「波浪桥」！`;
    } else if (!isFlat && n >= 5) {
      status.classList.add("strong");
      status.textContent = `好强！波浪桥稳稳撑住了 ${n} 块积木（靠 /\\/\\/\\ 支撑力）`;
    } else {
      status.textContent = `当前：${isFlat ? "1 号平纸桥" : "2 号波浪桥"} · 已放 ${n} 块积木`;
    }

    if (isFlat) {
      const sag = n === 0 ? 0 : n === 1 ? 10 : 54;
      deck.innerHTML = `
        <path d="M52 96 Q230 ${96 + sag} 408 96" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" />
        <path d="M52 96 Q230 ${96 + sag} 408 96" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 4" />
      `;
    } else {
      const pts = [];
      const steps = 16;
      for (let i = 0; i <= steps; i++) {
        const x = 52 + (i * 356) / steps;
        const y = i % 2 === 0 ? 96 : 79;
        pts.push(`${x},${y}`);
      }
      deck.innerHTML = `
        <polyline points="${pts.join(" ")}" fill="none" stroke="#1e293b" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" />
        <polyline points="${pts.join(" ")}" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        <line x1="52" y1="96" x2="408" y2="96" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 4" opacity="0.45" />
      `;
    }

    // Draw stacked wooden blocks
    const blockColors = ["#fb7185", "#facc15", "#34d399", "#38bdf8", "#c084fc"];
    let html = "";
    for (let i = 0; i < n; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const bx = 148 + col * 34;
      let by = (isFlat ? 76 : 62) - row * 20;
      let rot = 0;
      if (collapsed) {
        by = 122 - row * 12 + (i % 2 === 0 ? 6 : -4);
        rot = i % 2 === 0 ? 18 : -16;
      } else if (isFlat && n === 1) {
        by = 82;
      }
      html += `<rect x="${bx}" y="${by}" width="28" height="17" rx="3" fill="${blockColors[i % blockColors.length]}" stroke="#1e293b" stroke-width="2.2" transform="rotate(${rot} ${bx + 14} ${by + 8.5})" />`;
    }
    blocksGroup.innerHTML = html;
  }

  function initBridgeLab() {
    const flatBtn = document.getElementById("btn-bridge-flat");
    const waveBtn = document.getElementById("btn-bridge-wave");

    flatBtn.addEventListener("click", () => {
      state.bridgeMode = "flat";
      state.bridgeBlocks = 0;
      flatBtn.classList.add("active");
      waveBtn.classList.remove("active");
      renderBridge();
    });

    waveBtn.addEventListener("click", () => {
      state.bridgeMode = "wave";
      state.bridgeBlocks = 0;
      waveBtn.classList.add("active");
      flatBtn.classList.remove("active");
      renderBridge();
    });

    document.getElementById("btn-add-block").addEventListener("click", () => {
      if (state.bridgeMode === "flat" && state.bridgeBlocks >= 3) {
        showToast("平纸桥已经塌啦，切换「波浪桥」再试试！");
        return;
      }
      if (state.bridgeBlocks >= 10) {
        showToast("已经放满 10 块啦！去打印 Kit #01 挑战真硬币吧");
        return;
      }
      state.bridgeBlocks += 1;
      renderBridge();
    });

    document.getElementById("btn-reset-bridge").addEventListener("click", () => {
      state.bridgeBlocks = 0;
      renderBridge();
    });

    renderBridge();
  }

  function render() {
    renderChips();
    renderResults();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear");

    input.addEventListener("input", () => {
      state.query = input.value;
      state.spotlightId = null;
      clearBtn.classList.toggle("show", Boolean(input.value));
      render();
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      state.query = "";
      clearBtn.classList.remove("show");
      render();
    });

    document.getElementById("filter-age").addEventListener("change", (e) => {
      state.age = e.target.value;
      state.spotlightId = null;
      render();
    });

    document.getElementById("filter-effort").addEventListener("change", (e) => {
      state.effort = e.target.value;
      state.spotlightId = null;
      render();
    });

    document.getElementById("filter-domain").addEventListener("change", (e) => {
      state.domain = e.target.value;
      state.spotlightId = null;
      render();
    });

    document.getElementById("btn-reset").addEventListener("click", resetAll);
    document.getElementById("btn-random").addEventListener("click", randomPick);

    document.getElementById("btn-sort-code").addEventListener("click", () => {
      state.sortMode = "code";
      renderResults();
    });
    document.getElementById("btn-sort-easy").addEventListener("click", () => {
      state.sortMode = "easy";
      renderResults();
    });

    document.getElementById("modal-close").addEventListener("click", closeModals);
    document.getElementById("preview-close").addEventListener("click", closeModals);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModals();
    });
    document.getElementById("preview-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "preview-backdrop") closeModals();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModals();
    });

    // Journal form
    document.getElementById("journal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const kitId = document.getElementById("j-kit").value;
      const age = document.getElementById("j-age").value.trim();
      const note = document.getElementById("j-note").value.trim();
      if (!note) {
        showToast("先写一句话记录孩子的反应吧！");
        return;
      }
      const d = new Date();
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      state.journal.push({ kitId, age, note, date: dateStr });
      saveJson(JOURNAL_KEY, state.journal);
      state.played.add(kitId);
      saveJson(PLAYED_KEY, [...state.played]);
      document.getElementById("j-note").value = "";
      renderJournal();
      render();
      showToast("已保存至本地游玩手账并自动打卡！");
    });

    document.getElementById("btn-export-journal").addEventListener("click", () => {
      if (!state.journal.length) {
        showToast("还没有手账记录，先记一条再导出哦！");
        return;
      }
      const md = state.journal
        .map((en) => {
          const kit = KITS.find((k) => k.id === en.kitId);
          return `- **${kit ? `${kit.code} ${kit.title}` : en.kitId}** (${en.date}${en.age ? ` · ${en.age}` : ""}): ${en.note}`;
        })
        .join("\n");
      const fullText = `### PaperSpark 试玩反馈记录\n\n${md}\n`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullText).catch(() => {});
      }
      const issueUrl = `${REPO_URL}/issues/new?title=${encodeURIComponent("[试玩反馈] 家庭真实体验分享")}&body=${encodeURIComponent(fullText)}`;
      window.open(issueUrl, "_blank", "noopener");
      showToast("反馈已复制到剪贴板，正在打开 GitHub Issues！");
    });

    renderBooks();
    renderJournal();
    renderUpcoming();
    const nameInput = document.getElementById("child-name-input");
    if (nameInput) {
      nameInput.value = state.childName;
      updateChildNameHint();
      nameInput.addEventListener("input", () => {
        state.childName = nameInput.value.trim().slice(0, 12);
        try {
          if (state.childName) localStorage.setItem(CHILD_NAME_KEY, state.childName);
          else localStorage.removeItem(CHILD_NAME_KEY);
        } catch {
          // ignore
        }
        updateChildNameHint();
        renderResults();
      });
    }
    render();
    initFlashlight();
    initBridgeLab();
  });
})();
