document.documentElement.classList.add("js");

const menu = document.getElementById("menu");
menu.onclick = () => menu.setAttribute("aria-expanded", document.getElementById("nav").classList.toggle("open"));

// Each syllogism plays once, premises first, when it scrolls into view.
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("play"); seen.unobserve(e.target); }
}, { threshold: 0 });
document.querySelectorAll(".syl").forEach((s) => seen.observe(s));

const form = document.getElementById("search");
if (form) {
  const q = document.getElementById("q"), out = document.getElementById("results"), count = document.getElementById("count");
  const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'");
  const index = fetch(form.dataset.index).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const run = async () => {
    const words = plain(q.value).split(/\s+/).filter(Boolean);
    let all;
    try { all = await index; } catch { count.textContent = "Search could not load. Please reload the page."; return; }
    const text = (e) => plain(`${e.t} ${e.k} ${e.x}`);
    const phrase = words.join(" ");
    let hits = words.length ? all.filter((e) => text(e).includes(phrase)) : [];
    if (!hits.length && words.length) hits = all.filter((e) => words.every((w) => text(e).includes(w)));
    out.replaceChildren(...hits.map((e) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = e.u; a.textContent = e.t; li.append(a, ` (${e.k})`); return li;
    }));
    count.textContent = words.length ? (hits.length ? `${hits.length} found` : "Nothing found. Try fewer words.") : "";
    history.replaceState(null, "", words.length ? `?q=${encodeURIComponent(q.value)}` : location.pathname);
  };
  q.value = new URLSearchParams(location.search).get("q") ?? "";
  q.oninput = run; form.onsubmit = (e) => { e.preventDefault(); run(); }; run();
}
