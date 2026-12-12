/* ========== SECTION: Featured inventory ========== */
$("#featured").innerHTML = visible().filter(u => u.featured).slice(0, 8).map(card).join("");
/* ========== SECTION: Category unit counts ========== */
$$("[data-count]").forEach(p => p.textContent = visible().filter(u => u.cat === p.dataset.count).length + " units");
/* ========== SECTION: Metric counter ========== */
$$("[data-n]").forEach(el => { let n = 0; const t = setInterval(() => { n = Math.min(+el.dataset.n, n + Math.ceil(el.dataset.n / 40)); el.textContent = n + "+"; if (n >= el.dataset.n) clearInterval(t); }, 30); });
