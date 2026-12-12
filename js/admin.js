/* ========== SECTION: Render tables ========== */
const form = $("#unit-form");
function draw() {
  $("#units").innerHTML = units().map(u => `<tr><td>${esc(u.id)}</td><td>${esc(u.title)}</td><td>${esc(u.status)}</td><td><button class="btn" data-edit="${esc(u.id)}">Edit</button></td></tr>`).join("");
  $("#leads").innerHTML = load("leads", []).map(l => `<tr>${Object.values(l).map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("") || "<tr><td>No inquiries yet.</td></tr>";
  $$("[data-edit]").forEach(b => b.onclick = () => {
    const u = units().find(x => x.id === b.dataset.edit);
    Object.keys(u).forEach(k => { if (form[k]) form[k].type === "checkbox" ? form[k].checked = u[k] : form[k].value = u[k]; });
    form.scrollIntoView();
  });
}

/* ========== SECTION: Save unit ========== */
form.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form)), list = units();
  const i = list.findIndex(u => u.id === d.id);
  const unit = { ...(list[i] || {}), ...d, id: d.id || "IR-" + (101 + list.length), year: +d.year, hours: +d.hours, price: +d.price, featured: form.featured.checked, img: d.img || SEED[0].img };
  i < 0 ? list.push(unit) : list[i] = unit;
  save("units", list); form.reset(); form.id.value = ""; draw();
};

/* ========== SECTION: CSV export ========== */
$("#csv").onclick = () => {
  const keys = ["date", "product", "name", "email", "country", "code", "phone", "message"];
  const cell = v => '"' + String(v ?? "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
  const csv = [keys, ...load("leads", []).map(l => keys.map(k => l[k]))].map(r => r.map(cell).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "inquiries.csv"; a.click();
};
draw();
