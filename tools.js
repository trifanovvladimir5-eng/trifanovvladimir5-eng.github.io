export function start({
  $,
  t,
  tr,
  btn,
  field,
  numeric,
  options,
  title,
  save,
  read,
  money,
  fmt,
  demo,
  saveLabel,
  products,
  esc,
  lang,
}) {
  if ($("#map")) {
    const ob = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      ob.disconnect();
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/leaflet.css";
      document.head.append(css);
      const script = document.createElement("script");
      script.src = "/leaflet.js";
      script.onload = () => {
        const m = L.map("map", { scrollWheelZoom: false }).setView(
          [54.44, 65.31],
          10,
        );
        const tiles = L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 18,
          },
        );
        const plan = L.layerGroup().addTo(m);
        const outline = [
          [54.421, 65.134],
          [54.497, 65.151],
          [54.526, 65.334],
          [54.492, 65.418],
          [54.422, 65.369],
        ];
        L.polygon(outline, {
          color: "#59724d",
          fillColor: "#ced7b7",
          fillOpacity: 0.7,
          weight: 1,
          interactive: false,
        }).addTo(plan);
        for (let i = 0; i < 6; i++) {
          const lon = 65.16 + i * 0.036;
          L.polygon(
            [
              [54.431, lon],
              [54.49, lon + 0.009],
              [54.501, lon + 0.041],
              [54.434, lon + 0.031],
            ],
            {
              weight: 1,
              color: "#f4f1d8",
              fillColor: ["#c8ae56", "#70945e", "#8aaa52"][i % 3],
              fillOpacity: 0.72,
              interactive: false,
            },
          ).addTo(plan);
        }
        let failed = false;
        tiles.on("tileerror", () => {
          if (!m.hasLayer(tiles) || failed) return;
          failed = true;
          m.removeLayer(tiles);
          plan.addTo(m);
          m.openPopup(
            t(
              "Нет связи с OpenStreetMap. Включена демонстрационная схема.",
              "OpenStreetMap қолжетімсіз. Демо схема қосылды.",
              "OpenStreetMap unavailable. Showing demo plan.",
            ),
            m.getCenter(),
          );
        });
        tiles.on("add", () => {
          failed = false;
        });
        const layers = {};
        [
          title("crops"),
          title("livestock"),
          title("production"),
          title("logistics"),
        ].forEach((x, i) => {
          let lat = 54.45 + i * 0.024,
            lon = 65.18 + i * 0.09;
          layers[x] = (
            i === 3
              ? L.polyline(
                  [
                    [54.45, 65.18],
                    [54.474, 65.27],
                    [54.498, 65.36],
                  ],
                  { color: "#153044" },
                )
              : L.circle([lat, lon], {
                  radius: 1800,
                  color: ["#558615", "#a05d13", "#194634"][i],
                  fillOpacity: 0.65,
                })
          )
            .addTo(m)
            .bindPopup(
              `${demo}<br>${x}` +
                (i === 0 ? ` · ${products[0].name} · 120 ha` : ""),
            );
        });
        L.control
          .layers(
            {
              [t("Демосхема", "Демо схема", "Demo plan")]: plan,
              OpenStreetMap: tiles,
            },
            layers,
            { collapsed: true },
          )
          .addTo(m);
        const fit = () => {
          if (m.hasLayer(plan))
            m.fitBounds(outline, {
              paddingTopLeft: [14, 50],
              paddingBottomRight: [14, 25],
              animate: false,
            });
        };
        m.on("resize", fit);
        plan.on("add", fit);
        fit();
      };
      document.head.append(script);
    });
    ob.observe($("#map"));
  }
  if ($("#cycle")) {
    const stages =
      "Подготовка почвы|Топырақты дайындау|Soil preparation;Посев|Егіс|Sowing;Всходы|Өскін|Germination;Рост|Өсу|Growth;Созревание|Пісу|Ripening;Уборка|Жинау|Harvest;Переработка|Өңдеу|Processing;Доставка|Жеткізу|Delivery"
        .split(";")
        .map(tr);

    const photos = [
      "season0",
      "season1",
      "season2",
      "scene1",
      "scene0",
      "hero0",
      "season3",
      "scene3",
    ];
    const story = [
      "Перед посевом оценивают влажность и структуру почвы.|Егіс алдында топырақтың ылғалдылығы мен құрылымын бағалайды.|Soil moisture and structure guide seedbed preparation.",
      "Сеялка укладывает семена в борозды на заданную глубину.|Сепкіш тұқымды белгіленген тереңдікке салады.|The drill places seeds in furrows at a set depth.",
      "По первым росткам проверяют равномерность посева.|Алғашқы өскіндер арқылы егістің біркелкілігін тексереді.|The first shoots reveal gaps in the stand.",
      "В период роста следят за состоянием растений и запасом влаги.|Өсу кезінде өсімдіктер мен ылғал қорын бақылайды.|Crop condition and available moisture are monitored through growth.",
      "Зерно наливается, колосья приобретают золотистый оттенок.|Дән толысып, масақ алтын түске енеді.|Kernels fill and the ears turn gold.",
      "Комбайн срезает колосья и отделяет зерно от соломы.|Комбайн масақты орып, дәнді сабаннан бөледі.|The combine cuts the crop and separates grain from straw.",
      "После очистки зерно распределяют по партиям и направляют на хранение.|Тазартылған астықты партияларға бөліп, сақтауға жібереді.|Cleaned grain is sorted into lots for storage.",
      "Для отгрузки согласуют объём, маршрут и документы партии.|Жөнелту үшін көлем, маршрут және құжаттар келісіледі.|Volume, route and lot documents are agreed before dispatch.",
    ].map(tr);
    $("#cycle").innerHTML =
      `<div class="sequence"><div class="index"><b>08</b>${t("Цикл урожая", "Егін циклі", "Harvest cycle")}</div><figure><img id="stage" alt="${stages[0]}" loading="lazy" src="/season0.jpg"><figcaption>${t("Иллюстрации ИИ", "ЖИ иллюстрациялары", "AI illustrations")}</figcaption></figure></div><div class="steps">${stages.map((name, i) => `<button data-stage="${i}" aria-pressed="${!i}"><span>0${i + 1}</span><strong>${name}</strong><small>${story[i]}</small></button>`).join("")}</div>`;
    const buttons = Array.from(document.querySelectorAll("[data-stage]"));
    let current = 0,
      queued = false;
    function select(i) {
      if (i === current) return;
      buttons[current].setAttribute("aria-pressed", "false");
      buttons[i].setAttribute("aria-pressed", "true");
      current = i;
      const img = $("#stage");
      img.src = "/" + photos[i] + ".jpg";
      img.alt = stages[i];
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        img.animate([{ opacity: 0.63 }, { opacity: 1 }], { duration: 360 });
    }
    let manualAt = null;
    function sync() {
      queued = false;
      if (manualAt !== null && Math.abs(scrollY - manualAt) < 32) return;
      manualAt = null;
      const bounds = $("#cycle").getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) return;
      const baseline = innerHeight * (innerWidth <= 700 ? 0.73 : 0.52);
      const distances = buttons.map((b) => {
        const r = b.getBoundingClientRect();
        return Math.abs(r.top + r.height / 2 - baseline);
      });
      select(distances.indexOf(Math.min(...distances)));
    }
    buttons.forEach((b, i) => {
      b.onclick = b.onfocus = () => {
        manualAt = scrollY;
        select(i);
      };
    });
    addEventListener(
      "scroll",
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(sync);
        }
      },
      { passive: true },
    );
    sync();
  }
  if ($("#analytics")) {
    const periods = [7, 30, 90, 180, 365, 1825];
    $("#analytics").innerHTML =
      `<p>${demo} · AGRO / ${t("Модельные цены", "Үлгілік бағалар", "Simulated prices")} · Kostanay · ₸/t · ${new Date().toLocaleDateString()}</p><div class="row"><select id="crop">${options(products.slice(0, 12).map((p) => p.name))}</select><select id="period">${options(periods.map((x) => x + " " + t("дн.", "күн", "days")))}</select></div><h2 id="quote"></h2><div id="plot"></div><a id="csv" class="btn" download="demo.csv">CSV</a> ${btn("PDF", "print", "btn outline")}`;
    let closeChart,
      version = 0;
    function plot() {
      let n = periods[+$("#period").value],
        base = products[+$("#crop").value].price;
      let data = Array.from({ length: n }, (_, i) =>
        Math.round(
          base *
            (1 +
              0.045 * Math.sin((i - n + 1) * 0.58) +
              0.08 * Math.sin((i - n + 1) * 0.07)),
        ),
      );
      let min = Math.min(...data),
        max = Math.max(...data);
      $("#quote").textContent = money(min) + " — " + money(max);
      closeChart?.();
      const revision = ++version;
      import("./chart.js")
        .then(({ plotChart }) => {
          if (revision === version) closeChart = plotChart($("#plot"), data);
        })
        .catch(() => {});
      $("#plot").innerHTML =
        `<svg viewBox="0 0 800 200"><polyline points="${data.map((x, i) => `${(i * 800) / (n - 1)},${185 - (170 * (x - min)) / (max - min || 1)}`).join(" ")}"/></svg>`;
      $("#csv").href =
        "data:text/csv;charset=utf-8," +
        encodeURIComponent(
          "DEMO days ago;KZT/t\n" +
            data.map((x, i) => [n - i - 1, x].join(";")).join("\n"),
        );
    }
    $("#crop").onchange = $("#period").onchange = plot;
    plot();
  }
  if (!$("#calc")) return;
  const kinds = ["crops", "livestock", "investments", "logistics"].map(title);
  const specs = [
    [
      "Площадь, га|Аудан, га|Area, ha;Урожайность, т/га|Өнімділік, т/га|Yield, t/ha;Цена, ₸/т|Баға, ₸/т|Price, ₸/t;Потери, %|Шығын, %|Loss, %;Семена|Тұқым|Seeds;Топливо|Отын|Fuel;Удобрения|Тыңайтқыш|Fertilizer;Аренда|Жалдау|Rent;Техника|Техника|Machinery;Зарплаты|Жалақы|Wages;Логистика|Логистика|Logistics;Налоги|Салық|Tax",
      [
        100, 2, 95000, 5, 2000000, 1000000, 1500000, 500000, 700000, 1000000,
        300000, 200000,
      ],
    ],
    [
      "Голов|Мал саны|Head;Закупка, ₸/гол.|Сатып алу, ₸/бас|Purchase, ₸/head;Вес, кг|Салмақ, кг|Weight, kg;Цель, кг|Мақсат, кг|Target, kg;Привес, кг/день|Өсім, кг/күн|Gain, kg/day;Дни|Күн|Days;Корм, ₸/гол./день|Жем, ₸/бас/күн|Feed, ₸/head/day;Ветеринария|Ветеринария|Vet;Прочее|Басқа|Other;Потери, %|Шығын, %|Loss, %;Цена, ₸/кг|Баға, ₸/кг|Price, ₸/kg",
      [50, 200000, 200, 400, 1, 180, 550, 200000, 100000, 2, 1200],
    ],
    [
      "Свои, ₸|Өз капиталы, ₸|Equity, ₸;Заём, ₸|Қарыз, ₸|Debt, ₸;Ставка, %|Мөлшерлеме, %|Interest, %;Срок, лет|Мерзім, жыл|Years;Выручка за год|Жылдық түсім|Annual revenue;Расходы за год|Жылдық шығын|Annual costs;Инфляция затрат, %|Шығын өсімі, %|Cost inflation, %;Реинвестиции, %|Қайта инвестиция, %|Reinvestment, %",
      [5000000, 5000000, 10, 5, 8000000, 4000000, 6, 15],
    ],
    [
      "Масса, т|Салмақ, т|Weight, t;Объём, м³|Көлем, м³|Volume, m³;Тонн за рейс|Рейс, т|Tonnes/trip;м³ за рейс|Рейс, м³|m³/trip;Км за рейс|Рейс, км|km/trip;Тариф, ₸/км|Тариф, ₸/км|Rate, ₸/km;Доп. расходы|Қосымша шығын|Extras",
      [40, 60, 20, 80, 250, 450, 20000],
    ],
  ];
  const box = $("#calc"),
    saved = "calculations-" + lang;
  box.innerHTML = `<p>${demo} · ${t("Расходы указаны в ₸ за весь проект, если не указано иное", "Өзгеше көрсетілмесе, шығындар бүкіл жобаға ₸", "Unless specified, costs are project totals in ₸")}</p><select id="kind">${options(kinds)}</select><div class="split"><form id="params"></form><div class="dark" id="result"></div></div><div class="row"><button class="btn" id="save">${saveLabel}</button>${btn("PDF", "print", "btn outline")}</div><div id="saved"></div>`;
  let k, summary;
  function draw() {
    k = +$("#kind").value;
    $("#params").innerHTML =
      (k === 0
        ? `<select aria-label="Crop" id="variety">${options(products.slice(0, 9).map((p) => p.name))}</select>`
        : k === 3
          ? field(t("Откуда", "Қайдан", "From"), "from", "Kostanay") +
            field(t("Куда", "Қайда", "To"), "to", "Astana") +
            field(
              t("Транспорт", "Көлік", "Transport"),
              "vehicle",
              t("Авто", "Авто", "Truck"),
            )
          : "") +
      specs[k][0]
        .split(";")
        .map((x, i) =>
          numeric(
            tr(x),
            "n" + i,
            specs[k][1][i],
            [[0], [0], [3], [2, 3]][k].includes(i) ? 1 : 0,
            x.includes("%") ? 100 : k === 2 && i === 3 ? 50 : 1e12,
          ),
        )
        .join("");
    if (!k)
      $("#variety").onchange = () => {
        $("[name=n2]").value = products[+$("#variety").value].price;
        compute();
      };
    compute();
  }
  function compute() {
    const x = Array.from(
        document.querySelectorAll("#params input[type=number]"),
        (e) => +e.value,
      ),
      [a, b, c, d, e, f, g, h, i, j, l] = x;
    const out = $("#result");
    if (
      !$("#params").checkValidity() ||
      (k === 1 && (!Number.isInteger(a) || d < c || !Number.isInteger(f))) ||
      (k === 2 && (!Number.isInteger(d) || !(a + b)))
    ) {
      out.textContent = t(
        "Проверьте значения",
        "Мәндерді тексеріңіз",
        "Check values",
      );
      $("#save").disabled = true;
      return;
    }
    $("#save").disabled = false;
    let rev,
      cost,
      units,
      extra = "",
      cap = 0;
    if (!k) {
      units = a * b * (1 - d / 100);
      rev = units * c;
      cost = x.slice(4).reduce((v, z) => v + z, 0);
    }
    if (k === 1) {
      units = a * (1 - j / 100) * Math.min(d, c + e * f);
      rev = units * l;
      cost = a * (b + f * g) + h + i;
    }
    if (k === 2) {
      cap = a + b;
      rev = e;
      cost = f + (b * c) / 100;
      extra =
        t(
          "Поток после реинвестирования и погашения долга равными частями",
          "Қайта инвестиция мен қарызды тең бөліктермен өтегеннен кейінгі ағын",
          "Flow after reinvestment and equal principal payments",
        ) +
        Array.from({ length: d }, (_, y) => {
          let net = e - f * (1 + g / 100) ** y - (b * (1 - y / d) * c) / 100;
          return `<p>${y + 1} · ${money(net - (Math.max(0, net) * h) / 100 - b / d)}</p>`;
        }).join("");
    }
    if (k === 3) {
      units = Math.ceil(Math.max(a / c, b / d));
      cost = units * e * f + g;
      rev = 0;
    }
    let profit = rev - cost;
    const pct = (v, z) => (z ? fmt((v / z) * 100) + "%" : "—");
    summary =
      k === 3
        ? `${t("Рейсов", "Рейс", "Trips")} ${units} · ${money(cost)} · ${a ? money(cost / a) + "/t" : "—"}`
        : `${t("Прибыль", "Пайда", "Profit")} ${money(profit)} · ${k === 2 ? "ROI" : t("Рентабельность", "Рентабельділік", "Return on cost")} ${pct(profit, cap || cost)}`;
    out.innerHTML =
      `<h3>${summary}</h3>` +
      (k === 3
        ? ""
        : `${t("Выручка", "Түсім", "Revenue")} ${money(rev)}<div class="meter" style="width:${(100 * rev) / (Math.max(rev, cost) || 1)}%"></div>${t("Затраты", "Шығын", "Costs")} ${money(cost)}<div class="meter" style="background:#d4af61;width:${(100 * cost) / (Math.max(rev, cost) || 1)}%"></div><p>${cap ? t("Первый год · капитал", "Бірінші жыл · капитал", "Year one · capital") + " " + money(cap) : t("Безубыточная цена", "Залалсыз баға", "Break-even price") + " " + (units ? money(cost / units) + (k ? "/kg" : "/t") : "—")}</p>`) +
      `<p>${k === 3 ? title("logistics") : t("Выручка", "Түсім", "Revenue")} ±10%</p>` +
      [0.9, 1, 1.1]
        .map(
          (r) =>
            `<p>${Math.round(r * 100)}% · ${money(k === 3 ? cost * r : rev * r - cost)}</p>`,
        )
        .join("") +
      extra;
  }
  function history() {
    $("#saved").innerHTML = read(saved)
      .map(
        (s, i) =>
          `<details><summary>${esc(s.label)}</summary><pre>${esc(s.inputs)}</pre><button data-del="${i}">×</button></details>`,
      )
      .join("");
  }
  $("#saved").onclick = (e) => {
    if (e.target.dataset.del != null) {
      save(
        saved,
        read(saved).filter((_, i) => i != e.target.dataset.del),
      );
      history();
    }
  };
  $("#save").onclick = () => {
    save(
      saved,
      [
        {
          label: kinds[k] + " · " + summary,
          inputs: Array.from(
            document.querySelectorAll("#params label"),
            (l) => l.textContent + " " + l.querySelector("input").value,
          ).join("\n"),
        },
        ...read(saved),
      ].slice(0, 25),
    );
    history();
  };
  $("#kind").onchange = draw;
  const requested = Number(new URLSearchParams(location.search).get("kind"));
  if (Number.isInteger(requested) && requested >= 0 && requested < 4)
    $("#kind").selectedIndex = requested;
  $("#params").oninput = compute;
  $("#params").onsubmit = (e) => e.preventDefault();
  draw();
  const heads = Number(new URLSearchParams(location.search).get("heads"));
  if (
    requested === 1 &&
    Number.isSafeInteger(heads) &&
    heads > 0 &&
    heads <= 1e6
  ) {
    $("[name=n0]").value = heads;
    compute();
  }
  history();
}
