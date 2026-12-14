export function start({ t, $, $$, icon }) {
  const root = $("#film"),
    quality = $("#quality"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const low =
    reduced ||
    navigator.connection?.saveData ||
    navigator.hardwareConcurrency < 4 ||
    innerWidth < 700;
  const names = [
    t("Зерно", "Дән", "Seed"),
    t("Рост", "Өсу", "Growth"),
    t("Поле", "Егістік", "Field"),
    t("Урожай", "Өнім", "Harvest"),
    t("Цифровая карта", "Цифрлық карта", "Digital map"),
  ];
  const frames = ["seed", "season2", "scene0", "hero0", "story1"];
  const model = { progress: 0, paused: reduced, visible: true, time: 0 };
  let i = -1,
    dispose,
    version = 0;
  function scroll() {
    const r = root.getBoundingClientRect(),
      h = r.height - $(".hero").offsetHeight;
    const y = Math.max(0, Math.min(1, -r.top / h));
    model.visible = r.bottom > 0 && r.top < innerHeight;
    root.classList.toggle("visible", r.bottom > innerHeight * 0.62);
    model.progress = Math.min(4.99, y * 5);
    const next = Math.floor(model.progress);
    if (next === i) return;
    i = next;
    root.dataset.scene = i;
    $("#num").textContent = "0" + (i + 1);
    $("#caption").innerHTML =
      i === 4
        ? `<a href="${document.documentElement.lang === "ru" ? "/ru/" : "/" + document.documentElement.lang + "/"}map">${names[i]} ↗</a>`
        : names[i];
    $(".visual img").src = "/" + frames[i] + ".jpg";
    $$(".bars button").forEach((x, j) => {
      x.classList.toggle("active", j === i);
      x.setAttribute("aria-label", names[j]);
      x.setAttribute("aria-pressed", i === j);
    });
  }
  const pause = () => {
    $("#pause").innerHTML = icon(model.paused ? "play" : "pause");
    $("#pause").setAttribute("aria-label", model.paused ? "Play" : "Pause");
  };
  $("#pause").onclick = () => {
    model.paused = !model.paused;
    pause();
  };
  $$(".bars button").forEach(
    (x, j) =>
      (x.onclick = () =>
        scrollTo({
          top:
            root.offsetTop +
            ((root.offsetHeight - $(".hero").offsetHeight) *
              (j ? j + 0.32 : 0)) /
              5,
          behavior: "instant",
        })),
  );
  addEventListener("scroll", scroll, { passive: true });
  addEventListener("resize", scroll);
  scroll();
  pause();
  const stored = localStorage.getItem("quality");
  if (stored) quality.value = stored;
  async function change() {
    const n = ++version;
    dispose?.();
    root.classList.remove("webgl");
    const chosen =
      quality.value === "auto"
        ? low
          ? "LITE"
          : navigator.hardwareConcurrency >= 12
            ? "ULTRA"
            : "STANDARD"
        : quality.value;
    root.dataset.mode = chosen;
    $("#pause").hidden = chosen === "LITE";
    if (chosen === "LITE") return;
    const fallback = () => {
      if (n !== version) return;
      root.classList.remove("webgl");
      root.dataset.mode = "LITE";
      quality.value = "LITE";
      $("#pause").hidden = true;
    };
    try {
      const ctx = document.createElement("canvas").getContext("webgl2");
      if (!ctx) return fallback();
      const ext = ctx.getExtension("WEBGL_debug_renderer_info");
      const software =
        ext &&
        /swiftshader|llvmpipe|software/i.test(
          ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL),
        );
      ctx.getExtension("WEBGL_lose_context")?.loseContext();
      if (software && quality.value === "auto") return fallback();
      const lib = await import("./cinema.js");
      if (n !== version) return;
      dispose = lib.mount(
        $("#world"),
        model,
        chosen === "ULTRA",
        () => {
          if (n === version) root.classList.add("webgl");
        },
        fallback,
      );
    } catch {
      fallback();
    }
  }
  quality.onchange = () => {
    localStorage.setItem("quality", quality.value);
    change();
  };
  change();
}
