const $ = (s) => document.querySelector(s);

// Access gate (frontend only, not real security)
$("#gate").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#code");
  if (input.value.trim() !== T5YAT_CONFIG.accessCode) {
    $("#error").textContent = "رمز الدخول غير صحيح. تحقق منه وحاول مرة أخرى.";
    input.select();
    return;
  }
  $("#login").hidden = true;
  $("#site").hidden = false;
  scrollTo(0, 0);
  $("h1").focus({ preventScroll: true });
});

let timer;
function toast(text) {
  $("#toast").textContent = text;
  $("#toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("#toast").classList.remove("show"), 3000);
}

document.querySelectorAll("[data-link]").forEach((button) =>
  button.addEventListener("click", () => {
    const link = (T5YAT_CONFIG.links[button.dataset.link] || "").trim();
    let url = null;
    if (link && !link.startsWith("PUT_")) {
      try { url = new URL(link, location.href); } catch {}
    }
    if (!url || !["http:", "https:", "file:", "itms-services:"].includes(url.protocol)) {
      toast("قريباً! هذه النسخة غير متوفرة بعد.");
      return;
    }
    window.open(url.href, "_blank", "noopener");
  })
);

document.querySelectorAll(".shot").forEach((shot) =>
  shot.addEventListener("click", () => {
    const img = shot.querySelector("img");
    $("#lightbox img").src = img.src;
    $("#lightbox img").alt = img.alt;
    $("#lightbox").showModal();
  })
);
