/* PaperSpark 纸间火花 — Zero-Backend Interest Recommender & Play Tracker */

(function () {
  const KITS = window.PAPERSPARK_KITS || [];
  const UPCOMING = window.PAPERSPARK_UPCOMING || [];
  const INTEREST_CHIPS = window.PAPERSPARK_INTEREST_CHIPS || [];
  const KEYWORD_MAP = window.PAPERSPARK_KEYWORD_MAP || [];
  const STORAGE_KEY = "paperspark_played_kits_v1";

  const state = {
    query: "",
    selectedInterests: new Set(),
    age: "all",
    effort: "all",
    domain: "all",
    spotlightId: null,
    played: loadPlayed()
  };

  function loadPlayed() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function savePlayed() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.played]));
    } catch {
      // ignore storage errors in restricted browsing modes
    }
  }

  function kitIconSvg(type) {
    if (type === "flashlight") {
      return `
        <svg width="48" height="48" viewBox="0 0 80 60" aria-hidden="true">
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
        <svg width="48" height="48" viewBox="0 0 80 80" aria-hidden="true">
          <polygon stroke="#1e293b" stroke-width="3.2" stroke-linejoin="round" fill="#f6c98e" points="24,42 56,42 40,74" />
          <path stroke="#1e293b" stroke-width="2" fill="none" d="M30 52 L48 42 M35 62 L52 48 M50 52 L32 42" />
          <path stroke="#1e293b" stroke-width="3.2" fill="#fda4af" d="M18 40 Q18 16 40 16 Q62 16 62 40 Q56 46 48 42 Q40 48 32 42 Q24 46 18 40 Z" />
          <circle stroke="#1e293b" stroke-width="2.4" fill="#f43f5e" cx="40" cy="14" r="7" />
        </svg>`;
    }
    return `
      <svg width="48" height="48" viewBox="0 0 100 80" aria-hidden="true">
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
      if (hit) {
        return { matched: hit, ...rule };
      }
    }
    return null;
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

    const scored = KITS.map((kit) => {
      let score = 0;
      const reasons = [];

      // Hard filters
      if (state.age !== "all" && !kit.ages.includes(state.age)) return null;
      if (state.effort !== "all" && kit.effort !== state.effort) return null;
      if (state.domain !== "all" && !kit.domains.includes(state.domain)) return null;

      // Interest chips
      for (const tag of state.selectedInterests) {
        if (kit.interestTags.includes(tag)) {
          score += 6;
          reasons.push(`契合兴趣「${tag}」`);
        }
      }

      // IP anchor mapping boost
      if (ipRule && kit.interestTags.includes(ipRule.originalTag)) {
        score += 10;
        reasons.push(`已承接「${ipRule.label}」原创元素`);
      }

      // Free-text tokens
      if (tokens.length > 0) {
        const haystack = [
          kit.title,
          kit.subtitle,
          ...kit.interestTags,
          ...kit.keywords,
          ...kit.domainLabels,
          ...kit.pedagogy
        ]
          .join(" ")
          .toLowerCase();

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

      // If user typed something or selected interests, keep matching items only
      if ((tokens.length > 0 || state.selectedInterests.size > 0) && score === 0) {
        return null;
      }

      // Slight boost for simpler kits when browsing unfiltered
      if (!hasFilter) {
        score = kit.pages === 2 ? (kit.effort === "zero-cut" ? 10 : 8) : 5;
      }

      return {
        kit,
        score,
        reasons: [...new Set(reasons)].slice(0, 2)
      };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

    return { items: scored, ipRule, hasFilter };
  }

  function renderChips() {
    const wrap = document.getElementById("interest-chips");
    wrap.innerHTML = INTEREST_CHIPS.map(
      (tag) => `
      <button type="button" class="chip interest ${state.selectedInterests.has(tag) ? "active" : ""}" data-tag="${tag}">
        ${tag}
      </button>`
    ).join("");

    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tag = btn.dataset.tag;
        if (state.selectedInterests.has(tag)) {
          state.selectedInterests.delete(tag);
        } else {
          state.selectedInterests.add(tag);
        }
        state.spotlightId = null;
        render();
      });
    });
  }

  function renderPlayedCounter() {
    const el = document.getElementById("played-count");
    if (el) el.textContent = `${state.played.size} / ${KITS.length}`;
  }

  function renderResults() {
    const { items, ipRule, hasFilter } = scoreAndFilter();
    const notice = document.getElementById("ip-notice");
    const grid = document.getElementById("kits-grid");
    const summary = document.getElementById("results-summary");

    if (ipRule) {
      notice.textContent = `版权安全转化：已将「${ipRule.matched}」映射到 100% 原创主题「${ipRule.label}」——${ipRule.hint}。`;
      notice.classList.add("show");
    } else {
      notice.classList.remove("show");
    }

    summary.textContent = hasFilter
      ? `为你匹配到 ${items.length} 套活动包（按契合度排序）`
      : `当前共有 ${KITS.length} 套可打印活动包，默认把 2 页极简款排在前面`;

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="margin:0 0 8px;">暂未找到完全匹配的活动包</h3>
          <p style="margin:0 0 14px;color:var(--muted);font-size:14px;">
            可以先试试点击下方“重置筛选”，或者看看下面的「即将上线路线图」——也可以去 GitHub 给我们许愿这个新主题！
          </p>
          <button type="button" class="btn btn-sun" onclick="window.__psReset()">查看全部活动包</button>
        </div>`;
      return;
    }

    grid.innerHTML = items
      .map(({ kit, reasons }) => {
        const isPlayed = state.played.has(kit.id);
        const isSpotlight = state.spotlightId === kit.id;
        const reasonHtml = reasons.length
          ? `<div class="match-reason">推荐理由：${reasons.join(" · ")}</div>`
          : "";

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
            ${reasonHtml}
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
                <a class="dl-btn bw" href="${kit.pdfs.bw}" target="_blank" rel="noopener">黑白涂色版 PDF</a>
                <a class="dl-btn color" href="${kit.pdfs.color}" target="_blank" rel="noopener">彩色打印版 PDF</a>
              </div>
              <div class="card-util-row">
                <button type="button" class="util-btn" data-action="detail" data-id="${kit.id}">查看玩法与清单</button>
                <button type="button" class="util-btn ${isPlayed ? "played" : ""}" data-action="toggle-played" data-id="${kit.id}">
                  ${isPlayed ? "✓ 已陪娃玩过" : "打卡：玩过了"}
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-action='detail']").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.id));
    });
    grid.querySelectorAll("[data-action='toggle-played']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.played.has(id)) {
          state.played.delete(id);
        } else {
          state.played.add(id);
        }
        savePlayed();
        render();
      });
    });
  }

  function renderUpcoming() {
    const wrap = document.getElementById("roadmap-grid");
    wrap.innerHTML = UPCOMING.map(
      (item) => `
      <div class="road-card">
        <div class="road-top"><span>${item.code} · ${item.pages}</span><span>${item.effort}</span></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="kit-tags" style="margin-top:auto;">
          ${item.tags.map((t) => `<span class="kit-tag">${t}</span>`).join("")}
        </div>
      </div>`
    ).join("");
  }

  function openModal(kitId) {
    const kit = KITS.find((k) => k.id === kitId);
    if (!kit) return;
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = `
      <span class="kit-code" style="margin-bottom:8px;">${kit.code} · ${kit.pages} 页 A4 · ${kit.effortEmoji} ${kit.effortLabel}</span>
      <h3>${kit.title}</h3>
      <p style="margin:0 0 12px;color:var(--ink-soft);font-size:14px;">${kit.subtitle}</p>
      <div class="dl-row" style="margin-bottom:12px;">
        <a class="dl-btn bw" href="${kit.pdfs.bw}" target="_blank" rel="noopener">下载黑白涂色版 PDF</a>
        <a class="dl-btn color" href="${kit.pdfs.color}" target="_blank" rel="noopener">下载彩色打印版 PDF</a>
      </div>
      <div class="modal-block" style="background:var(--lavender);">
        <h4>背后的教育理念（${kit.pedagogy.join(" · ")}）</h4>
        <p style="margin:0;font-size:13px;">${kit.pedagogyNote}</p>
      </div>
      <div class="modal-block">
        <h4>家里需要准备的小东西</h4>
        <ul>${kit.homeItems.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="modal-block">
        <h4>逐页内容预览</h4>
        <div class="page-preview-list">
          ${kit.previewPages
            .map((p) => `<div class="page-preview-item"><strong>${p.page} · ${p.name}：</strong>${p.desc}</div>`)
            .join("")}
        </div>
      </div>
      <div class="modal-block" style="background:var(--mint);">
        <h4>亮点速览</h4>
        <ul>${kit.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      </div>
    `;
    document.getElementById("modal-backdrop").classList.add("open");
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.remove("open");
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
    const pool = KITS;
    if (!pool.length) return;
    resetAll();
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    state.spotlightId = chosen.id;
    render();
    const el = document.getElementById(`card-${chosen.id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function render() {
    renderChips();
    renderPlayedCounter();
    renderResults();
  }

  // Bind events
  window.__psReset = resetAll;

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

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    renderUpcoming();
    render();
  });
})();
