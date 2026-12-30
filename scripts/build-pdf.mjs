import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const KITS_DIR = path.join(ROOT, "kits");
const DOCS_DIR = path.join(ROOT, "docs");
const DOCS_DOWNLOADS_DIR = path.join(DOCS_DIR, "downloads");
const DOCS_KITS_DIR = path.join(DOCS_DIR, "kits");
const DOCS_SHARED_DIR = path.join(DOCS_DIR, "shared");

const KIT_LABELS = {
  "01-rescue-bridge": "PaperSpark-Kit01-小小救援队",
  "02-flashlight-cave": "PaperSpark-Kit02-手电筒魔法洞穴",
  "03-icecream-shop": "PaperSpark-Kit03-魔法冰淇淋小店",
  "04-animal-barber": "PaperSpark-Kit04-小动物理发店",
  "05-color-camera": "PaperSpark-Kit05-小小摄影师挖洞找色彩",
  "06-snow-symmetry": "PaperSpark-Kit06-冰雪实验室六角雪花",
  "07-shape-magic": "PaperSpark-Kit07-几何变变变",
  "08-nature-frame": "PaperSpark-Kit08-下楼寻宝自然画框",
  "09-emotion-sprites": "PaperSpark-Kit09-情绪小精灵色彩魔法图鉴",
  "10-dino-footprints": "PaperSpark-Kit10-恐龙足迹大侦探",
  "11-sound-rhythm": "PaperSpark-Kit11-声音从哪里来传声筒与节奏卡",
  "12-shadow-theater": "PaperSpark-Kit12-睡前影子剧场手影与故事舞台",
};

function findBrowser() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error(
    "未找到 Chrome 或 Edge 浏览器。请先安装其中之一后再运行 PDF 生成脚本。"
  );
}

function setBodyMode(html, mode) {
  const className = mode === "bw" ? "mode-bw" : "mode-color";
  if (/<body\s+class="[^"]*"/i.test(html)) {
    return html.replace(/<body\s+class="[^"]*"/i, `<body class="${className}"`);
  }
  if (/<body\b[^>]*>/i.test(html)) {
    return html.replace(/<body\b([^>]*)>/i, `<body class="${className}"$1>`);
  }
  throw new Error("HTML 文件中未找到 <body> 标签");
}

function formatSizeKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function buildKit(browser, kitName) {
  const kitDir = path.join(KITS_DIR, kitName);
  const srcHtmlPath = path.join(kitDir, "index.html");
  if (!fs.existsSync(srcHtmlPath)) {
    console.warn(`跳过 ${kitName}：未找到 index.html`);
    return;
  }

  const distDir = path.join(kitDir, "dist");
  fs.mkdirSync(distDir, { recursive: true });

  // Sync live vector HTML preview into docs/kits/<kit>/index.html
  const webKitPreviewDir = path.join(DOCS_KITS_DIR, kitName);
  fs.mkdirSync(webKitPreviewDir, { recursive: true });
  const webKitPreviewPath = path.join(webKitPreviewDir, "index.html");
  fs.copyFileSync(srcHtmlPath, webKitPreviewPath);
  console.log(`  ↳ 已同步预览：${path.relative(ROOT, webKitPreviewPath)}`);

  const rawHtml = fs.readFileSync(srcHtmlPath, "utf8");
  const baseLabel = KIT_LABELS[kitName] || `PaperSpark-${kitName}`;

  const targets = [
    {
      mode: "bw",
      suffix: "黑白涂色版-A4.pdf",
      tmpFile: path.join(kitDir, "_render_bw.tmp.html"),
    },
    {
      mode: "color",
      suffix: "彩色打印版-A4.pdf",
      tmpFile: path.join(kitDir, "_render_color.tmp.html"),
    },
  ];

  const userDataDir = path.join(kitDir, "_chrome_profile.tmp");

  try {
    for (const t of targets) {
      const html = setBodyMode(rawHtml, t.mode);
      fs.writeFileSync(t.tmpFile, html, "utf8");

      const outPath = path.join(distDir, `${baseLabel}-${t.suffix}`);
      const fileUrl = pathToFileURL(t.tmpFile).href;

      const args = [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--allow-file-access-from-files",
        "--no-pdf-header-footer",
        `--user-data-dir=${userDataDir}`,
        `--print-to-pdf=${outPath}`,
        fileUrl,
      ];

      console.log(`正在生成：${path.relative(ROOT, outPath)} ...`);
      const res = spawnSync(browser, args, {
        stdio: "pipe",
        timeout: 60000,
      });

      if (res.status !== 0 || !fs.existsSync(outPath)) {
        // Fallback to legacy --headless if --headless=new fails
        const fallbackArgs = args.map((a) =>
          a === "--headless=new" ? "--headless" : a
        );
        const res2 = spawnSync(browser, fallbackArgs, {
          stdio: "pipe",
          timeout: 60000,
        });
        if (res2.status !== 0 || !fs.existsSync(outPath)) {
          throw new Error(
            `生成失败 (${outPath}):\n${res.stderr?.toString() || ""}\n${res2.stderr?.toString() || ""}`
          );
        }
      }

      const stat = fs.statSync(outPath);
      if (stat.size < 1024) {
        throw new Error(`生成的 PDF 异常过小 (${stat.size} bytes): ${outPath}`);
      }
      console.log(`  ✓ 完成 (${formatSizeKB(stat.size)})`);

      // Sync PDF into docs/downloads/<kit>/ for GitHub Pages and offline file:// links
      const webKitDir = path.join(DOCS_DOWNLOADS_DIR, kitName);
      fs.mkdirSync(webKitDir, { recursive: true });
      const webOutPath = path.join(webKitDir, path.basename(outPath));
      fs.copyFileSync(outPath, webOutPath);
      console.log(`  ↳ 已同步至：${path.relative(ROOT, webOutPath)}`);
    }
  } finally {
    for (const t of targets) {
      if (fs.existsSync(t.tmpFile)) {
        try {
          fs.unlinkSync(t.tmpFile);
        } catch {
          // ignore cleanup warning
        }
      }
    }
    if (fs.existsSync(userDataDir)) {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
      } catch {
        // ignore cleanup warning
      }
    }
  }
}

function main() {
  const browser = findBrowser();
  console.log(`使用浏览器引擎：${browser}`);

  const requestedKit = process.argv[2];
  const kitNames = requestedKit
    ? [requestedKit]
    : fs
        .readdirSync(KITS_DIR, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();

  if (kitNames.length === 0) {
    throw new Error("未在 kits/ 目录下找到任何活动包。");
  }

  // Sync shared/print-base.css & shared/kit-runtime.js into docs/shared/
  fs.mkdirSync(DOCS_SHARED_DIR, { recursive: true });
  for (const filename of ["print-base.css", "kit-runtime.js"]) {
    const sharedSrc = path.join(ROOT, "shared", filename);
    if (fs.existsSync(sharedSrc)) {
      const sharedDst = path.join(DOCS_SHARED_DIR, filename);
      fs.copyFileSync(sharedSrc, sharedDst);
      console.log(`已同步公共资源：${path.relative(ROOT, sharedDst)}`);
    }
  }

  for (const kit of kitNames) {
    buildKit(browser, kit);
  }
  console.log("\n全部 PDF 生成完成！");
}

main();
