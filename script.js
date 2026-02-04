(() => {
  const $ = (sel) => document.querySelector(sel);
  $("#year").textContent = new Date().getFullYear();
  $("#buildStamp").textContent = `Build: ${new Date().toISOString()}`;

  const status = $("#status");
  const btn = $("#confettiBtn");

  function ping() {
    const msgs = [
      "Status: Vercel sollte glücklich sein.",
      "Status: Static-Site-Deploy läuft.",
      "Status: ZIP → Repo → Deploy: ✅",
      "Status: weniger Magie, mehr saubere Files.",
    ];
    status.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    const pop = document.createElement("div");
    pop.textContent = "✨";
    pop.style.position = "fixed";
    pop.style.left = (Math.random() * 90 + 5) + "vw";
    pop.style.top = "12vh";
    pop.style.fontSize = (Math.random() * 18 + 18) + "px";
    pop.style.transform = "translateY(0)";
    pop.style.transition = "transform .9s ease, opacity .9s ease";
    pop.style.opacity = "1";
    document.body.appendChild(pop);
    requestAnimationFrame(() => {
      pop.style.transform = "translateY(60vh) rotate(180deg)";
      pop.style.opacity = "0";
    });
    setTimeout(() => pop.remove(), 1000);
  }

  btn?.addEventListener("click", (e) => {
    e.preventDefault();
    ping();
  });
})();