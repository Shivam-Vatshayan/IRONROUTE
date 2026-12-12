/* ========== SECTION: Find selected unit ========== */
const u = units().find(x => x.id === new URLSearchParams(location.search).get("id")) || visible()[0];
document.title = `${u.title} (${u.id}) | IronRoute Exports`;

/* ========== SECTION: Gallery & spec table ========== */
const rows = [["Stock ID", u.id], ["Category", u.cat], ["Brand and model", u.make + " " + u.model], ["Year", u.year], ["Condition", u.cond || "Used"], ["Mileage / hours", usage(u)], ["Location", u.location || "Mundra, India"], ["Status", u.status]];
$("#detail").innerHTML = `<div class="split top"><div><img class="gallery" src="${esc(u.img)}" alt="${esc(u.title)}">
<div class="thumbs">${[u.img, ...EXTRA].map(s => `<img src="${esc(s)}" alt="Photo of ${esc(u.title)}" tabindex="0">`).join("")}</div></div>
<div><h1>${esc(u.title)}</h1><h2>${price(u)}</h2><table>${rows.map(r => `<tr><td>${r[0]}</td><td><b>${esc(r[1])}</b></td></tr>`).join("")}</table>
<p>Inspected unit, ready for export. Sample description and photos.</p><button class="btn" id="ask">Get a quote</button></div></div>
<dialog id="zoom"><img alt="Enlarged photo"></dialog>`;

/* ========== SECTION: Gallery clicks & zoom popup ========== */
$$(".thumbs img").forEach(t => t.onclick = t.onkeydown = () => $(".gallery").src = t.src);
$(".gallery").onclick = () => { $("#zoom img").src = $(".gallery").src; $("#zoom").showModal(); };
$("#zoom").onclick = () => $("#zoom").close();
$("#ask").onclick = () => $("main [data-inquiry] input[name=name]").scrollIntoView({ behavior: "smooth", block: "center" });
