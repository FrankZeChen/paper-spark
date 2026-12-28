/* PaperSpark 纸间火花 — Shared Kit Runtime (Mode Toggle + Custom Child Name)
 * Supports ?child=小名 query parameter and live editing inside .preview-bar.
 */
(function () {
  const NAME_STORAGE_KEY = "paperspark_child_name_v1";

  function getSavedName() {
    try {
      return (localStorage.getItem(NAME_STORAGE_KEY) || "").trim();
    } catch {
      return "";
    }
  }

  function saveName(name) {
    try {
      if (name) localStorage.setItem(NAME_STORAGE_KEY, name);
      else localStorage.removeItem(NAME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }

  window.setMode = function (mode) {
    const isColor = mode === "color";
    document.body.classList.remove("mode-bw", "mode-color");
    document.body.classList.add(isColor ? "mode-color" : "mode-bw");
    const bwBtn = document.getElementById("btn-bw");
    const colorBtn = document.getElementById("btn-color");
    if (bwBtn) bwBtn.classList.toggle("active", !isColor);
    if (colorBtn) colorBtn.classList.toggle("active", isColor);
  };

  window.applyChildName = function (rawName) {
    const name = (rawName || "").trim().slice(0, 12);
    const nodes = document.querySelectorAll("[data-child-slot]");
    nodes.forEach((el) => {
      const slot = el.getAttribute("data-child-slot");
      const fallback = el.getAttribute("data-default") ?? "";
      if (slot === "prefix") {
        const tpl = el.getAttribute("data-template") || "{name}的";
        el.textContent = name ? tpl.replace("{name}", name) : fallback;
      } else if (slot === "line") {
        const prefix = el.getAttribute("data-prefix") || "";
        if (name) {
          el.textContent = `${prefix}${name}`;
          el.classList.add("has-child-name");
        } else {
          el.textContent = `${prefix}${fallback}`;
          el.classList.remove("has-child-name");
        }
      }
    });

    const input = document.getElementById("kit-child-input");
    if (input && input.value !== name) {
      input.value = name;
    }
  };

  function injectChildInput() {
    const bar = document.querySelector(".preview-bar");
    if (!bar || document.getElementById("kit-child-input")) return;

    const wrap = document.createElement("label");
    wrap.className = "preview-name-wrap";
    wrap.innerHTML =
      '<span>定制小名</span>' +
      '<input id="kit-child-input" type="text" maxlength="12" placeholder="如：朵朵" autocomplete="off" />';

    const printBtn = bar.querySelector(".print-btn");
    if (printBtn) {
      bar.insertBefore(wrap, printBtn);
    } else {
      bar.appendChild(wrap);
    }

    const input = wrap.querySelector("input");
    input.addEventListener("input", () => {
      const val = input.value.trim().slice(0, 12);
      saveName(val);
      window.applyChildName(val);
    });
  }

  function init() {
    // Only run interactive preview-bar injection in browser viewing mode
    injectChildInput();
    const params = new URLSearchParams(window.location.search);
    const paramName = params.get("child");
    const initial = paramName !== null ? paramName.trim() : "";
    if (initial) {
      saveName(initial);
    }
    const effective = paramName !== null ? initial : getSavedName();
    // Keep prebuilt PDFs cleanly blank if rendered from tmp HTML without ?child
    const isTmpRender = /_render_(?:bw|color)\.tmp\.html$/i.test(window.location.pathname);
    window.applyChildName(isTmpRender ? "" : effective);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
