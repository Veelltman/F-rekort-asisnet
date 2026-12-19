/* Иконки приложения из icons/logo.svg: рисует их Chrome (или Edge) без окна.
   Запуск: node scripts/make-icons.js
   Готовые PNG лежат в репозитории, запускать нужно только после правки логотипа. */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const out = path.join(root, "icons");
const svg = fs.readFileSync(path.join(out, "logo.svg"), "utf8");
/* Без скругления: для maskable и apple-touch система сама обрезает углы */
const square = svg.replace(/rx="22"/, 'rx="0"');
/* maskable: знак в «безопасной зоне» 80 %, фон до краёв */
const maskable = square.replace('<g id="mark">', '<g transform="translate(10 10) scale(0.8)">');

const ICONS = [
  ["icon-192.png", 192, svg],
  ["icon-512.png", 512, svg],
  ["icon-maskable-512.png", 512, maskable],
  ["apple-touch-icon.png", 180, square],
  ["favicon-32.png", 64, svg]
];

const BROWSERS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
];
const browser = BROWSERS.find(p => fs.existsSync(p));
if (!browser) { console.error("Не найден Chrome или Edge"); process.exit(1); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "icons-"));
for (const [file, size, src] of ICONS) {
  const html = path.join(tmp, file + ".html");
  fs.writeFileSync(html, `<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${src}`);
  const target = path.join(out, file);
  /* Chrome при первом запуске иногда не успевает записать файл — пробуем до 3 раз */
  for (let k = 0; k < 3; k++) {
    if (fs.existsSync(target)) fs.rmSync(target);
    execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
      `--window-size=${size},${size}`, `--screenshot=${target}`, "file:///" + html.replace(/\\/g, "/")], { stdio: "ignore" });
    if (fs.existsSync(target)) break;
  }
  if (!fs.existsSync(target)) throw new Error("Не удалось создать " + file);
  console.log(file, size);
}
fs.rmSync(tmp, { recursive: true, force: true });
