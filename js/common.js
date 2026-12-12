/* ========== SECTION: Helpers & storage ========== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { alert("Could not save in this browser."); } };
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const units = () => load("units", SEED);
const visible = () => units().filter(u => !["Draft", "Archived"].includes(u.status));
const price = u => u.price ? "USD " + u.price.toLocaleString("en-US") : "Price on application";
const usage = u => u.hours.toLocaleString("en-US") + (u.cat === "Trucks" ? " km" : " hrs");

/* ========== SECTION: Product card template ========== */
const card = u => `<article class="card"><a href="product.html?id=${esc(u.id)}"><img src="${esc(u.img)}" alt="${esc(u.title)}" loading="lazy"></a>
<div class="body"><span class="tag">${esc(u.status)}</span><h3>${esc(u.title)}</h3><p>${u.year} | ${usage(u)}<br><b>${price(u)}</b></p><a class="btn" href="product.html?id=${esc(u.id)}">View details</a></div></article>`;

/* ========== SECTION: Broken image fallback ========== */
document.addEventListener("error", e => {
  const i = e.target;
  if (i.tagName === "IMG" && !i.dataset.fallback) { i.dataset.fallback = 1; i.src = "https://picsum.photos/seed/" + encodeURIComponent(i.alt) + "/800/600"; }
}, true);

/* ========== SECTION: Mobile menu ========== */
$(".burger").onclick = e => e.currentTarget.setAttribute("aria-expanded", $(".nav").classList.toggle("open"));

/* ========== SECTION: WhatsApp links ========== */
const wa = text => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
$$("[data-wa]").forEach(a => { a.href = wa("Hello, I have an inquiry."); a.target = "_blank"; });

/* ========== SECTION: Inquiry form (page + popup) ========== */
function inquiryForm(box, unit) {
  const ref = unit ? `${unit.title} (${unit.id})` : "";
  box.innerHTML = `<form class="form">
  ${unit ? `<input name="product" value="${esc(ref)}" readonly aria-label="Product">` : ""}
  <input name="name" required placeholder="Full name" aria-label="Full name">
  <input name="email" type="email" required placeholder="Business email" aria-label="Business email">
  <input name="country" list="countries" required placeholder="Destination country or port" aria-label="Destination">
  <datalist id="countries">${["Jebel Ali, UAE","Mombasa, Kenya","Dar es Salaam, Tanzania","Durban, South Africa","Colombo, Sri Lanka","Lagos, Nigeria","Chattogram, Bangladesh"].map(c => `<option>${c}</option>`).join("")}</datalist>
  <select name="code" aria-label="Country code"><option>+91</option><option>+971</option><option>+254</option><option>+255</option><option>+27</option><option>+234</option><option>+880</option><option>+94</option><option>+1</option><option>+44</option></select>
  <input name="phone" type="tel" required pattern="[0-9 ]{6,15}" placeholder="Phone or WhatsApp number" aria-label="Phone">
  <textarea name="message" rows="4" required placeholder="Your requirement" aria-label="Message"></textarea>
  <button class="btn">Send inquiry on WhatsApp</button><p role="status"></p></form>`;
  $("form", box).onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    save("leads", [...load("leads", []), { date: new Date().toLocaleString(), ...d }]);
    window.open(wa(Object.entries(d).map(([k, v]) => k + ": " + v).join("\n")), "_blank");
    $("[role=status]", box).textContent = "WhatsApp opened. Press send there to reach our team.";
    e.target.reset();
  };
}

/* ========== SECTION: Quote popup ========== */
const modal = document.body.appendChild(document.createElement("dialog"));
modal.innerHTML = '<button class="btn ghost dark">Close</button><h2>Request a quote</h2><div></div>';
inquiryForm(modal.lastChild);
modal.firstChild.onclick = () => modal.close();
$$("[data-quote]").forEach(b => b.onclick = () => modal.showModal());
const pageBox = $("main [data-inquiry]");
if (pageBox) inquiryForm(pageBox, location.pathname.includes("product") ? units().find(u => u.id === new URLSearchParams(location.search).get("id")) || visible()[0] : null);

/* ========== SECTION: Newsletter ========== */
$("#news-form").onsubmit = e => { e.preventDefault(); save("subs", [...load("subs", []), e.target[0].value]); e.target.innerHTML = "<p>Saved. (Demo: no email is sent yet.)</p>"; };

/* ========== SECTION: Port map ========== */
$$("[data-port]").forEach(b => b.onclick = () => $("#port-info").textContent = b.dataset.port);

/* ========== SECTION: Cookie consent ========== */
if (!load("consent", null)) {
  const c = document.body.appendChild(document.createElement("div"));
  c.className = "cookie";
  c.innerHTML = '<p>We use browser storage to run this site. <a href="privacy.html">Read the policy</a></p><button class="btn" data-c="all">Accept</button> <button class="btn ghost dark" data-c="essential">Essential only</button>';
  $$("button", c).forEach(b => b.onclick = () => { save("consent", b.dataset.c); c.remove(); });
}
