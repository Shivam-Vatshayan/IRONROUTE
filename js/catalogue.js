/* ========== SECTION: Build filter dropdowns ========== */
const f = $("#filters");
[["cat", "All categories"], ["sub", "All subcategories"], ["make", "All makes"]].forEach(([k, label]) =>
  f[k].innerHTML = `<option value="">${label}</option>` + [...new Set(visible().map(u => u[k]).filter(Boolean))].map(v => `<option>${esc(v)}</option>`).join(""));

/* ========== SECTION: Values from home search ========== */
new URLSearchParams(location.search).forEach((v, k) => {
  if (!f[k]) return;
  if (k === "make") v = [...f.make.options].map(o => o.value).find(o => o.toLowerCase() === v.toLowerCase()) || "";
  f[k].value = v;
});

/* ========== SECTION: Filter and sort ========== */
function show() {
  const d = Object.fromEntries(new FormData(f));
  const list = visible().filter(u =>
    `${u.title} ${u.id} ${u.make} ${u.model}`.toLowerCase().includes(d.q.toLowerCase()) &&
    ["cat", "sub", "make", "cond", "status"].every(k => !d[k] || u[k] === d[k]) &&
    (!d.from || u.year >= +d.from) && (!d.to || u.year <= +d.to) && (!d.hrs || u.hours <= +d.hrs));
  const by = { added: (a, b) => b.id.localeCompare(a.id), price: (a, b) => (a.price || Infinity) - (b.price || Infinity), year: (a, b) => b.year - a.year, hours: (a, b) => a.hours - b.hours };
  $("#count").textContent = list.length + " units found";
  $("#list").innerHTML = list.sort(by[d.sort]).map(card).join("") || "<p>No units match. Reset the filters or request a quote.</p>";
}
f.oninput = show;
f.onsubmit = e => e.preventDefault();
f.onreset = () => setTimeout(show);

/* ========== SECTION: Grid / list view ========== */
$("#view").onclick = e => e.target.textContent = $("#list").classList.toggle("list") ? "Grid view" : "List view";
show();
