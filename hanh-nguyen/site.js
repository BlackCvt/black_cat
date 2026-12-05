/* Phần dùng chung cho mọi trang: đọc nội dung từ thư mục content/ (do trang quản trị sửa) */
{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const digits = s => String(s || "").replace(/\D/g, "");
const money = n => Number(n).toLocaleString("vi-VN") + "đ";
const pad = n => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const viDate = iso => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : esc(iso); };
const daysUntil = iso => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); if (!m) return null; const end = new Date(+m[1], m[2] - 1, +m[3]); const n = new Date(); const start = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return Math.round((end - start) / 864e5); };
/* Đường dẫn ảnh: chấp nhận "assets/x.jpg", "/assets/x.jpg" hoặc link đầy đủ */
const src = p => { p = String(p || ""); if (/^https?:\/\//.test(p)) return p; return p.replace(/^\/+/, ""); };

/* Định dạng bài viết: ## tiêu đề, **đậm**, *nghiêng*, - danh sách, 1. danh sách số, > trích dẫn, [chữ](link), ![mô tả](ảnh) */
function inline(s) {
  return esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) => `<img src="${src(u)}" alt="${a}" loading="lazy">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, a, u) => /^(https?:|mailto:|tel:|#|[\w-]+\.html)/.test(u) ? `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${a}</a>` : a)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
}
function markdown(text) {
  const out = []; let list = null, para = [], quote = [];
  const flushP = () => { if (para.length) { out.push(`<p>${para.map(inline).join("<br>")}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.t}>${list.items.map(i => `<li>${inline(i)}</li>`).join("")}</${list.t}>`); list = null; } };
  const flushQ = () => { if (quote.length) { out.push(`<blockquote>${quote.map(inline).join("<br>")}</blockquote>`); quote = []; } };
  const flush = () => { flushP(); flushL(); flushQ(); };
  for (const raw of String(text || "").replace(/\r/g, "").split("\n")) {
    const line = raw.trimEnd(); let m;
    if (!line.trim()) { flush(); continue; }
    if ((m = line.match(/^(#{1,4})\s+(.*)/))) { flush(); const n = Math.min(m[1].length + 1, 4); out.push(`<h${n}>${inline(m[2])}</h${n}>`); continue; }
    if ((m = line.match(/^\s*[-*+]\s+(.*)/))) { flushP(); flushQ(); if (!list || list.t !== "ul") { flushL(); list = { t: "ul", items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { flushP(); flushQ(); if (!list || list.t !== "ol") { flushL(); list = { t: "ol", items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^>\s?(.*)/))) { flushP(); flushL(); quote.push(m[1]); continue; }
    flushL(); flushQ(); para.push(line);
  }
  flush();
  return out.join("\n");
}

let settings = {};
const zaloUrl = () => "https://zalo.me/" + digits(settings.zalo || settings.hotline);
const zaloText = () => settings.zalo || settings.hotline || "";

async function loadContent(names) {
  const out = {};
  await Promise.all(names.map(async n => {
    const r = await fetch(`content/${n}.json`, { cache: "no-cache" });
    if (!r.ok) throw new Error("Không đọc được content/" + n + ".json");
    out[n] = await r.json();
  }));
  return out;
}

function renderChrome(cd) {
  settings = cd;
  document.querySelectorAll("[data-brand-logo]").forEach(i => { i.src = src(cd.logo_nho); i.alt = cd.ten_thuong_hieu || ""; });
  document.querySelectorAll("[data-brand-big]").forEach(i => { i.src = src(cd.logo_lon); i.alt = `${cd.ten_thuong_hieu || ""} – ${cd.slogan || ""}`; });
  document.querySelectorAll("[data-brand-name]").forEach(e => e.textContent = cd.ten_thuong_hieu || "");
  document.querySelectorAll("[data-brand-slogan]").forEach(e => e.textContent = cd.slogan || "");
  bindZalo();
  const foot = document.getElementById("footText");
  if (foot) foot.innerHTML = `© ${new Date().getFullYear()} ${esc(cd.ten_thuong_hieu)} · ${esc(cd.slogan)}<br>${esc(cd.dia_chi)} · Hotline/Zalo ${esc(cd.hotline)}`;
}
function bindZalo(root = document) {
  root.querySelectorAll(".js-zalo").forEach(a => { a.href = zaloUrl(); a.target = "_blank"; a.rel = "noopener"; });
}
function showError(e) {
  console.error(e);
  const main = document.querySelector("main");
  if (main) main.innerHTML = `<div class="load-error"><h2>Không tải được nội dung</h2><p>Vui lòng tải lại trang. Nếu bạn đang xem file trên máy, hãy mở qua máy chủ web.</p></div>`;
}

window.HN = { esc, digits, money, today, viDate, daysUntil, src, zaloUrl, zaloText, markdown, loadContent, renderChrome, bindZalo, showError, get settings() { return settings; } };
}
