import { spread, pairs, km, centers } from "./math.js";
export async function platform({
  page,
  l,
  t,
  tr,
  link,
  title,
  url,
  esc,
  $,
  $$,
  fmt,
  money,
  icon,
  state,
  products,
  post,
  btn,
  field,
  options,
  numeric,
  lead,
  contact,
  account,
  read,
  save,
  dialog,
  modal,
}) {
  const params = new URLSearchParams(location.search),
    user = state.user,
    admin = user?.role === "admin";
  const fetchData=async()=>({demo:true,profile:{},lots:[],saved:{},projects:[],talks:[],fees:{}});let data=await fetchData();
  const call = (b) => post("exchange", b);
  const labels = (s) => s.split(";").map(tr);
  const categories = labels(
    "Зерновые|Астық|Grain;Масличные|Майлы дақылдар|Oilseeds;Бобовые|Бұршақ|Legumes;Животноводство|Мал шаруашылығы|Livestock;Техника|Техника|Machinery;Запчасти|Бөлшектер|Parts;Семена|Тұқым|Seeds;Удобрения|Тыңайтқыш|Fertilizer;Корма|Жем|Feed;Сено и солома|Шөп пен сабан|Hay and straw;Склады|Қойма|Storage;Обработка земли|Жер өңдеу|Tillage;Уборка|Жинау|Harvesting;Перевозки|Жүк тасымалы|Transport;Переработка|Өңдеу|Processing",
  );
  const regions =
    "Костанайская;Акмолинская;Северо-Казахстанская;Павлодарская;Карагандинская;Актюбинская;Восточно-Казахстанская;Жетісу;Жамбылская;Туркестанская;Кызылординская;Западно-Казахстанская;Атырауская;Мангистауская;Абай;Ұлытау;Алматинская;Астана;Алматы;Шымкент".split(
      ";",
    );
  const ventureTypes = labels(
    "Посевная|Егіс|Sowing;Закуп зерна|Астық сатып алу|Grain purchase;Откорм КРС|Бордақылау|Cattle;Ферма|Ферма|Farm;Техника|Техника|Machinery;Зернохранилище|Астық қоймасы|Storage;Переработка|Өңдеу|Processing;Экспорт|Экспорт|Export;Логистика|Логистика|Logistics",
  );
  const roles = ["buyer", "seller", "farmer", "investor", "carrier", "dealer"];
  const roleNames = labels(
    "Покупатель|Сатып алушы|Buyer;Продавец|Сатушы|Seller;Фермер|Фермер|Farmer;Инвестор|Инвестор|Investor;Перевозчик|Тасымалдаушы|Carrier;Дилер|Дилер|Dealer",
  );
  const ask = t("Продам", "Сатамын", "Sell"),
    bid = t("Куплю", "Сатып аламын", "Buy"),
    demo = t("Демо", "Демо", "Demo"),
    reg = t("Регион", "Өңір", "Region"),
    category = t("Категория", "Санат", "Category"),
    quantity = t("Объём", "Көлем", "Quantity"),
    price = t("Цена", "Баға", "Price"),
    quality = t(
      "Класс / спецификация",
      "Класс / сипаттама",
      "Grade / specification",
    ),
    shipping = t(
      "Доставка за единицу, ₸",
      "Жеткізу, ₸/бірл.",
      "Delivery, ₸/unit",
    ),
    terms = t(
      "Отгрузка и оплата",
      "Жеткізу және төлем",
      "Dispatch and payment",
    ),
    name = t("Название", "Атауы", "Name"),
    msg = t("Сообщение", "Хабарлама", "Message"),
    submit = t("Отправить", "Жіберу", "Send"),
    saveLabel = t("Сохранить", "Сақтау", "Save"),
    no = t("Нет записей", "Жазба жоқ", "No entries"),
    all = t("Все", "Барлығы", "All"),
    more = t("Подробнее", "Толығырақ", "Details");
  const disclaimer = t(
    "Демонстрационный режим. Используйте тестовые данные.",
    "Демо режимі. Тест деректерін пайдаланыңыз.",
    "Demo mode. Use test data.",
  );
  const stages = {
    pending: "На проверке",
    live: "Опубликовано",
    rejected: "Отклонено",
    archived: "В архиве",
    open: "Обсуждение",
    agreed: "Условия согласованы",
    done: "Завершено",
    cancelled: "Отменено",
  };
  const detailNames = (c) =>
    c === 4
      ? [
          "Тип",
          "Покупка / аренда / лизинг / с оператором",
          "Производитель",
          "Модель",
          "Год",
          "Моточасы",
          "Мощность, л. с.",
          "Состояние",
          "Обслуживание",
          "Комплектация",
          "Документы",
        ]
      : c === 3
        ? [
            "Порода",
            "Возраст",
            "Пол",
            "Живой вес, кг",
            "Цена за кг, ₸",
            "Ветеринарные документы",
            "Перевозка",
          ]
        : c < 3
          ? [
              "Сорт",
              "Год урожая",
              "Влажность, %",
              "Клейковина, %",
              "Белок, %",
              "Натура, г/л",
              "Сорная примесь, %",
              "Зерновая примесь, %",
              "Число падения, с",
              "Хранение",
              "НДС",
              "Лабораторные документы",
            ]
          : ["Параметры", "Документы"];
  const thumbs = [
    "p0",
    "p3",
    "p6",
    "story2",
    "hero0",
    "hero0",
    "season1",
    "season0",
    "p11",
    "p9",
    "scene3",
    "scene1",
    "hero0",
    "scene3",
    "season3",
  ];
  const sample = (
    id,
    side,
    category,
    name,
    region,
    qty,
    min,
    price,
    quality,
    delivery,
    img,
    unit = "т",
    details = [],
  ) => ({
    id,
    side,
    category,
    name,
    region,
    qty,
    min,
    price,
    quality,
    delivery,
    img,
    unit,
    details,
    conditions: "EXW · предоплата",
    stage: "live",
    demo: true,
    posted: "2026-12-14",
    updated: "2026-12-14",
    prices: [],
    reviews: [],
  });
  const examples = [
    sample(
      -1,
      "ask",
      0,
      "Пшеница",
      0,
      500,
      20,
      95000,
      "3 класс",
      4500,
      "p0",
      "т",
      [
        "Яровая",
        "2026",
        "13",
        "24",
        "13.5",
        "760",
        "1",
        "2",
        "265",
        "Элеватор",
        "Уточнить",
        "Не приложены",
      ],
    ),
    sample(-2, "ask", 0, "Ячмень", 1, 350, 25, 72000, "Фураж", 3100, "p1"),
    sample(
      -3,
      "ask",
      4,
      "Трактор",
      0,
      1,
      1,
      14300000,
      "Колёсный",
      0,
      "scene1",
      "шт.",
      ["Трактор", "Продажа", "—", "—", "2021", "2600", "150", "Б/у"],
    ),
    sample(
      -4,
      "ask",
      3,
      "Бычки",
      2,
      50,
      10,
      225000,
      "Мясное направление",
      7000,
      "story2",
      "гол.",
      [
        "Казахская белоголовая",
        "12 мес.",
        "Самцы",
        "210",
        "—",
        "Не приложены",
        "По запросу",
      ],
    ),
    sample(-5, "bid", 0, "Пшеница", 17, 1000, 100, 106000, "3 класс", 0, "p0"),
    sample(-6, "bid", 0, "Ячмень", 3, 1000, 50, 79000, "Фураж", 0, "p1"),
    sample(-7, "ask", 0, "Ячмень", 0, 460, 20, 76000, "Фураж", 4000, "p1"),
    sample(-8, "ask", 0, "Ячмень", 2, 120, 10, 70000, "Фураж", 5500, "p1"),
    sample(
      -9,
      "ask",
      1,
      "Подсолнечник",
      6,
      200,
      20,
      180000,
      "Масличный",
      6500,
      "p3",
    ),
    sample(
      -10,
      "ask",
      13,
      "Зерновоз",
      0,
      40,
      20,
      5000,
      "Перевозка",
      0,
      "scene3",
    ),
    sample(
      -11,
      "ask",
      4,
      "Комбайн",
      3,
      1,
      1,
      320000,
      "Аренда",
      0,
      "hero0",
      "сут.",
      ["Комбайн", "Аренда с оператором"],
    ),
    sample(
      -12,
      "bid",
      3,
      "Бычки",
      0,
      35,
      15,
      230000,
      "Мясное направление",
      0,
      "story2",
      "гол.",
    ),
  ];
  const lots = [...data.lots, ...(data.demo ? examples : [])],
    live = lots.filter(
      (x) => x.stage === "live" && (x.available ?? x.qty) >= x.min,
    ),
    matches = pairs(live);
  let saved = user
    ? data.saved
    : JSON.parse(localStorage.getItem("guest2") || "{}");
  const selected = (k) => saved[k] || [];
  const select = (label, k, items, i = 0) =>
    `<label>${label}<select name="${k}">${options(items, i)}</select></label>`;
  const num = (label, k, v = 0, min = 0, max = 1e12) =>
    numeric(label, k, v, min, max);
  const act = (label, op, id = "", cls = "btn outline") =>
    `<button type="button" data-x="${op}" data-id="${id}" class="${cls}">${label}</button>`;
  const form = (op, html, label = submit, id = "") =>
    `<form data-hub="${op}" data-id="${id}">${html}<button class="btn" type="submit">${label}${icon("arrow")}</button><output role="status"></output></form>`;
  const heading = (k, tag) =>
    `<section class="heading"><small>AGRO / ${tag}</small><h1>${title(k)}</h1></section>`;
  const badge = (x) =>
    `<small class="tag">${x.demo ? demo : x.verified ? t("Проверен вручную", "Қолмен тексерілген", "Manually reviewed") : t("Пользователь", "Пайдаланушы", "User")}</small>`;
  const photo = (x) =>
    x.image
      ? "/api/photo/" + x.id
      : "/" + (x.img || thumbs[x.category]) + ".jpg";
  const enter =()=>account();
  const status = (k) => (l === "ru" ? stages[k] : k);
  const moneyLine = (key, value) =>
    `<div class="fact"><span>${key}</span><b>${value}</b></div>`;
  const cost = (x) => money(x.price) + " / " + esc(x.unit);
  const card = (x) =>
    `<div class="lot"><button data-x="lot" data-id="${x.id}"><img src="${photo(x)}" alt="" loading="lazy"><div>${badge(x)} <small>${regions[x.region]} · ${x.updated.slice(0, 10)}</small><h3>${esc(x.name)}</h3><span>${esc(x.quality)} · ${fmt(x.available ?? x.qty)} ${esc(x.unit)}</span></div><div><strong>${cost(x)}</strong><small>Min ${fmt(x.min)} ${esc(x.unit)}</small></div></button><aside>${act(icon("heart") + `<span class="sr">Favorite</span>`, "stars", x.id, "round " + (selected("stars").includes(x.id) ? "on" : ""))}${act((selected("compare").includes(x.id) ? "✓ " : "") + t("Сравнить", "Салыстыру", "Compare"), "compare", x.id, "under")}</aside></div>`;
  const market = (cat = -1) =>
    heading(page, "MARKET") +
    `<section class="board"><div class="bar"><div class="switch">${act(t("Купить", "Сатып алу", "Buy"), "mode", 0, "tab")}${act(t("Продать", "Сату", "Sell"), "mode", 1, "tab")}</div>${link("sell", title("sell") + " ＋", "btn")}</div>
<div class="filters2" id="finder">${field(t("Поиск", "Іздеу", "Search"), "q", params.get("q") || "", "search", "")}${select(category, "category", [all, ...categories], cat + 1)}${select(reg, "region", [all, ...regions])}${select(t("Сортировка", "Реттеу", "Sort"), "sort", labels("Новые|Жаңа|Newest;Дешевле|Арзан|Lowest;Дороже|Қымбат|Highest;Ближе|Жақын|Nearest"))}
<details id="advanced"><summary>${t("Дополнительные фильтры", "Қосымша сүзгілер", "More filters")}</summary><div class="filters2">${num("Min · " + quantity, "min")}${num("Max ₸", "max", "")}${select(t("Точка отсчёта", "Бастапқы нүкте", "Origin"), "origin", regions)}${field(quality, "spec", "", "text", "")}</div></details></div><div class="bar">${act(t("Избранное", "Таңдаулы", "Favorites"), "only")}${act(t("Сравнение", "Салыстыру", "Compare"), "versus")}${act(t("Подписка на поиск", "Іздеуге жазылу", "Watch search"), "watch")}${link("map", title("map"), "under")}${link("catalog", title("catalog"), "under")}</div><small>${t("Расстояния по прямой между центрами регионов.", "Өңір орталықтары арасындағы тікелей қашықтық.", "Straight-line distances between regional centers.")}</small><div id="results2"></div></section>`;
  function editor() {
    return (
      heading("sell", "MARKET") +
      `<section class="board">${user ? form("post", `<p>${data.demo ? disclaimer : t("Объявление пройдёт модерацию.", "Модерация қажет.", "Subject to moderation.")}</p><div class="duo">${select(t("Тип", "Түрі", "Side"), "side", [ask, bid], params.get("side") === "bid" ? 1 : 0)}${select(category, "category", categories)}${field(name, "name")}${select(reg, "region", regions)}${num(quantity, "qty", 100, 0.01, 1e8)}${num("Min", "min", 1, 0.01, 1e8)}${field(t("Единица", "Бірлік", "Unit"), "unit", "т")}${num(price + " ₸", "price", 95000, 0.01)}${num(shipping, "delivery")}${field(quality, "quality", "", "text", 'maxlength="80"')}${field(terms, "conditions")}${field("JPEG / PNG · ≤ 5 MB", "photo", "", "file", 'accept="image/jpeg,image/png"')}</div><div id="specific" class="duo"></div><label>${t("Описание", "Сипаттама", "Description")}<textarea name="description" maxlength="1600"></textarea></label>`, t("На модерацию", "Тексеруге", "Submit for review")) : enter()}</section>`
    );
  }
  function lotView(x) {
    const m = matches.filter((p) => p.a === x || p.b === x);
    modal(`<img class="thumb" src="${photo(x)}" alt="">${badge(x)} · ${x.side === "ask" ? ask : bid} · ${regions[x.region]}<h2>${esc(x.name)}</h2><h3>${cost(x)}</h3>
 ${moneyLine(quantity, fmt(x.available ?? x.qty) + " " + esc(x.unit))}${moneyLine("Min", fmt(x.min))}${moneyLine(quality, esc(x.quality))}${moneyLine(shipping, money(x.delivery))}${moneyLine(terms, esc(x.conditions))}<p>${esc(x.description)}</p>
 ${x.details.map((v, i) => (v ? moneyLine(detailNames(x.category)[i] || "—", esc(v)) : "")).join("")}
 <p>${esc(x.company)} · ${x.updated.slice(0, 10)}</p>
 ${x.prices.length ? `<details><summary>${price} · ${x.prices.length}</summary>${x.prices.map((p) => moneyLine(p.at.slice(0, 10), money(p.price))).join("")}</details>` : ""}
 ${x.reviews.map((r) => `<p>★ ${r.stars}/5 · ${esc(r.body)}</p>`).join("")}
 ${
   m.length
     ? `<h3>${t("Встречные заявки", "Қарсы өтінімдер", "Matches")}</h3>${m
         .map((p) => {
           const z = p.a === x ? p.b : p.a;
           return act(regions[z.region] + " · " + cost(z), "lot", z.id, "line");
         })
         .join("")}`
     : ""
 }
 ${x.demo ? `<p>${disclaimer}</p>${act(t("Запросить условия", "Шарттарды сұрау", "Request terms"), "inquiry", x.id, "btn")}` : x.mine ? link("business", title("business"), "btn") : !user ? enter() : x.stage === "live" ? form("open", num(price + " ₸", "price", x.price, 0.01) + num(quantity, "qty", x.min, x.min, x.available ?? x.qty) + field(msg, "body"), t("Предложить условия", "Шарт ұсыну", "Propose terms"), x.id) + act(t("Пожаловаться", "Шағым", "Report"), "flag", x.id, "text") : ""}`);
  }

  const projects = [
    ...data.projects,
    ...(data.demo
      ? [
          {
            id: -1,
            category: 0,
            name: "Яровая пшеница",
            operator: "Не назначен",
            description:
              "Семена, подготовка почвы и уборка. Реализация партии после сбора урожая.",
            region: 0,
            capital: 48000000,
            equity: 18000000,
            months: 9,
            income: 59500000,
            cost: 48000000,
            risk: "Засуха, снижение цены, потери качества зерна",
            exit: "По итогам реализации урожая, условия не утверждены",
            demo: true,
          },
          {
            id: -2,
            category: 2,
            name: "Откорм КРС",
            operator: "Не назначен",
            description: "Закуп молодняка, корма и ветеринарное сопровождение.",
            region: 2,
            capital: 32000000,
            equity: 12000000,
            months: 7,
            income: 35700000,
            cost: 32000000,
            risk: "Стоимость кормов, падёж, снижение привеса",
            exit: "После продажи поголовья, условия не утверждены",
            demo: true,
          },
        ]
      : []),
  ];
  const warning = t(
    "Только переговоры. Доходность не гарантируется. Средства не принимаются.",
    "Тек келіссөздер. Табысқа кепілдік берілмейді. Қаражат қабылданбайды.",
    "Negotiations only. Returns are not guaranteed. No funds accepted.",
  );
  const invest = () =>
    `<section class="fund"><small>AGRO INVEST</small><h1>${t("Инвестируйте в то, что растёт", "Өсіп жатқан іске инвестиция салыңыз", "Invest in what grows")}</h1><p>${t("Изучайте реальные проекты аграрного сектора Казахстана и возможности долгосрочного партнёрства", "Қазақстанның аграрлық жобаларын зерттеңіз", "Explore agricultural projects and long-term partnerships in Kazakhstan")}</p><small>${warning}</small></section><section class="board">${projects.map((p) => `<div class="opportunity"><img loading="lazy" src="/${p.category === 2 ? "story2" : "scene1"}.jpg" alt=""><div>${badge(p)} · ${ventureTypes[p.category]} · ${regions[p.region]}<h2>${esc(p.name)}</h2><p>${esc(p.description)}</p><strong>${money(p.capital - p.equity)}</strong> · ${p.months} ${t("мес.", "ай", "months")}<p>${esc(p.risk)}</p>${act(t("Изучить проект", "Жобаны қарау", "Explore project") + icon("arrow"), "project", p.id, "btn")}</div></div>`).join("") || no}</section>`;
  function project(p) {
    const labels = [
      t("Запросить документы", "Құжаттарды сұрау", "Request documents"),
      t(
        "Обсудить партнёрство",
        "Серіктестікті талқылау",
        "Discuss partnership",
      ),
      t(
        "Связаться с представителем",
        "Өкілмен байланысу",
        "Contact representative",
      ),
    ];
    modal(
      `<div class="deck"><small>AGRO INVEST / ${p.demo ? demo : "—"} · ${t("Без проверки", "Тексерілмеген", "Unverified")}</small><h2>${esc(p.name)}</h2><p>${esc(p.operator)} · ${regions[p.region]} · ${p.months} ${t("мес.", "ай", "months")}</p><p>${esc(p.description)}</p>${moneyLine("Капитал", money(p.capital))}<div class="allocation"><i style="width:${(100 * p.equity) / p.capital}%"></i></div>${moneyLine("Собственные средства", money(p.equity))}${moneyLine("Потребность", money(p.capital - p.equity))}${moneyLine("Выручка", money(p.income))}${moneyLine("Расходы", money(p.cost))}<h3>Сценарии прибыли</h3>${[0.75, 1, 1.1].map((n) => moneyLine(fmt(n * 100) + "% выручки", money(n * p.income - p.cost))).join("")}<p>Риски · ${esc(p.risk)}</p><p>Выход · ${esc(p.exit)}</p><p>Обеспечение и документы не подтверждены.</p><p>${warning}</p>${act(t("Презентация · сохранить PDF", "PDF сақтау", "Save PDF"), "print")}</div>${labels.map((n, i) => act(n, "invest" + i, p.id, "line")).join("")}`,
    );
  }
  const projectForm = () =>
    form(
      "project",
      select(category, "category", ventureTypes) +
        field(name, "name") +
        field("Оператор", "operator") +
        select(reg, "region", regions) +
        field("Модель и назначение капитала", "description") +
        num("Капитал", "capital", 1, 1) +
        num("Свои средства", "equity") +
        num("Выручка", "income") +
        num("Расходы", "cost") +
        num("Месяцы", "months", 12, 1, 600) +
        field("Риски", "risk") +
        field("Условия выхода", "exit"),
      saveLabel,
    );
  const fees = ["commission", "placement", "vip", "pro"];
  function dash() {
    if (!user) return "";
    const profile = data.profile;
    if (page === "admin" && admin && !data.offline) {
      const stats = data.stats;
      return `<section class="board"><h2>AGRO Business</h2><div class="figures">${[
        ["Пользователи", data.people.length],
        [
          "Активные объявления",
          data.lots.filter((x) => x.stage === "live").length,
        ],
        ["Сделки", stats.deals],
        ["Оборот сторон", money(stats.gross)],
        ["Расчётная комиссия", money(stats.fees)],
        ["Получено платформой", "Нет интеграции"],
      ]
        .map(([k, v]) => `<div><small>${k}</small><h3>${v}</h3></div>`)
        .join("")}</div>
 <h3>Модерация</h3>${data.lots.map((x) => `<div class="bar">${act("#" + x.id + " " + esc(x.name), "lot", x.id, "under")} ${status(x.stage)} ${x.stage === "archived" ? "" : act("Опубликовать", "approve", x.id) + act("Отклонить", "reject", x.id)}</div>`).join("") || no}
 <details><summary>Пользователи</summary>${data.people.map((p) => `<div class="bar">${esc(p.email)} · ${esc(p.company)} ${p.role === "admin" ? "Admin" : act(p.verified ? "Отменить проверку" : "Подтвердить вручную", "verified", p.id) + act(p.blocked ? "Разблокировать" : "Заблокировать", "blocked", p.id)}</div>`).join("")}</details>
 <details><summary>Жалобы</summary>${data.flags.map((x) => `<p>#${x.lot} · ${esc(x.body)} ${x.resolved ? "✓" : act("Закрыть", "resolve", x.id)}</p>`).join("") || no}</details>
 <details><summary>Тарифы · без списаний</summary>${form("fees", fees.map((k, i) => num(["Комиссия, %", "Размещение, ₸", "VIP, ₸", "Pro, ₸"][i], k, data.fees[k] || 0, 0, i ? 1e12 : 100)).join(""), saveLabel)}</details>
 <details><summary>AGRO Invest</summary>${data.projects.map((p) => act("Снять · " + esc(p.name), "unpublish", p.id)).join("")}${projectForm()}</details></section>`;
    }
    return `<section class="board"><div class="bar">${link({ seller: "sell", farmer: "grain", dealer: "machinery", investor: "investments", carrier: "logistics", buyer: "market" }[profile.kind] || "market", undefined, "under")}${link("business", title("business"), "btn")}${link("inbox", title("inbox") + " · " + data.talks.length, "btn outline")}${link("sell", title("sell"), "under")}</div><details><summary>${roleNames[roles.indexOf(profile.kind)] || "AGRO"} · ${esc(profile.company)} ${profile.verified ? "✓" : ""}</summary>${form("profile", select(t("Профиль", "Профиль", "Profile"), "kind", roleNames, roles.indexOf(profile.kind)) + field(t("Публичное название", "Ашық атау", "Public name"), "company", profile.company), saveLabel)}</details></section>`;
  }
  function business() {
    if (!user)
      return heading(page, "BUSINESS") + `<section>${enter()}</section>`;
    return (
      heading(page, "BUSINESS") +
      dash() +
      `<section class="board">${
        data.lots
          .filter((x) => x.mine)
          .map(
            (x) =>
              `<details><summary>${esc(x.name)} · ${status(x.stage)} · ${cost(x)}</summary>${act(more, "lot", x.id)}${x.stage !== "archived" ? form("price", num(price, "price", x.price, 0.01), saveLabel, x.id) + act(t("Снять с публикации", "Алып тастау", "Archive"), "archive", x.id) : ""}${matches
                .filter((m) => m.a === x || m.b === x)
                .map((m) =>
                  act(
                    "↔ " + cost(m.a === x ? m.b : m.a),
                    "lot",
                    m.a === x ? m.b.id : m.a.id,
                  ),
                )
                .join("")}</details>`,
          )
          .join("") || no
      }<h3>${t("Сохранённые поиски", "Сақталған іздеулер", "Saved searches")}</h3>${
        selected("watch")
          .map(
            (term, i) =>
              `<div class="bar"><a href="${url("market")}?q=${encodeURIComponent(term)}">${esc(term)} · ${live.filter((x) => x.name.toLowerCase().includes(term.toLowerCase())).length}</a>${act("×", "unwatch", i, "round")}</div>`,
          )
          .join("") || no
      }</section>`
    );
  }
  function inbox() {
    const id = +params.get("id"),
      x = data.talks.find((x) => x.id === id) || data.talks[0];
    return (
      heading("inbox", "TRADE") +
      `<section class="board">${
        !user
          ? enter()
          : !x
            ? link("market", title("market"), "btn")
            : `<div class="conversation"><div>${data.talks.map((a) => `<a class="line" href="?id=${a.id}">#${a.id} · ${esc(a.name)} ${status(a.stage)}</a>`).join("")}</div><div><h3>${esc(x.name)} · ${status(x.stage)}</h3><p>${fmt(x.qty)} × ${money(x.price)} = ${money(x.qty * x.price)}</p><div id="messages">${messages(x)}</div>
 ${["agreed", "open"].includes(x.stage) ? form("chat", field(msg, "body"), submit, x.id) : ""}
 ${x.stage === "open" ? form("counter", num(price + " ₸", "price", x.price, 0.01), t("Предложить цену", "Баға ұсыну", "Counteroffer"), x.id) + (!x.mine ? act(t("Согласовать", "Келісу", "Accept"), "accept", x.id, "btn") : "") : ""}
 ${x.stage === "agreed" ? (x.confirmed ? t("Ждём вторую сторону", "Күтілуде", "Waiting for other party") : act(t("Подтвердить исполнение", "Растау", "Confirm delivery"), "confirm", x.id, "btn")) : ""}
 ${["open", "agreed"].includes(x.stage) && !x.confirmed ? act(t("Отменить", "Бас тарту", "Cancel"), "cancel", x.id) : ""}
 ${x.stage === "done" && !x.reviewed ? form("review", num("★", "stars", 5, 1, 5) + field(msg, "body"), submit, x.id) : ""}<p>${t("Расчёты между сторонами проходят вне сайта.", "Төлем сайттан тыс жүргізіледі.", "Payments take place outside this site.")}</p></div></div>`
      }</section>`
    );
  }
  const messages = (x) =>
    x.messages
      .map(
        (m) =>
          `<p class="${m.mine ? "mine" : ""}">${esc(m.body)}<small>${new Date(m.at).toLocaleString()}</small></p>`,
      )
      .join("");
  const spreadForm = () =>
    `<div class="split profit"><form data-hub="calc" class="duo" id="inputs">${field(name, "product", "Пшеница")}${select("Закупка", "from", regions)}${select("Продажа", "to", regions, 17)}${num("Объём, т", "qty", 500, 0.01)}${num("Закупка, ₸/т", "buy", 95000)}${num("Продажа, ₸/т", "sell", 106000)}${num("Транспорт, ₸", "transport", 2250000)}${num("Хранение, ₸", "storage", 100000)}${num("Налоги, ₸", "tax")}${num("Комиссии, ₸", "commission")}${num("Потери, %", "loss", 1, 0, 99.99)}${num("Финансирование, ₸", "finance")}${num("Срок, дней", "days", 30, 1, 3650)}</form><div class="dark" id="report" aria-live="polite"></div></div>`;
  const spreadPage = () =>
    heading(page, "SPREAD") +
    `<section class="board"><p>${t("Пример расчёта. Расходы указаны на всю партию. Условия сделки требуют проверки.", "Есеп мысалы. Шығын бүкіл партияға.", "Illustrative calculation. Costs apply to the entire lot.")}</p>${spreadForm()}<h2>Спрос и предложение</h2><p>Оценка по доступному объёму с доставкой продавца. Прочие затраты задайте в расчёте. Даты и характеристики сверяйте с контрагентом.</p><div class="filters2" id="limits">${num("Прибыль от, ₸", "profit", -1e9, -1e12)}${num("Капитал до, ₸", "capital", 1e9)}${num("Спред от, %", "margin", -100, -100)}${num("Радиус, км", "radius", 4000)}${select("Сопоставимость", "alignment", [all, "Совпадают условия и дата"])}</div><div id="pairs"></div></section>`;
  function values(root) {
    return Object.fromEntries(
      [...root.querySelectorAll("[name]")].map((x) => [
        x.name,
        x.type === "number" || x.tagName === "SELECT" ? +x.value : x.value,
      ]),
    );
  }
  function calculate() {
    const v = values($("#inputs")),
      r = spread(v);
    $("#report").innerHTML =
      !r || !$("#inputs").checkValidity()
        ? "Проверьте исходные данные"
        : `<small>AGRO SPREAD / ${esc(v.product)} · ${km(v.from, v.to)} км по прямой</small><h2>${money(r.profit)}</h2><p>Чистая прибыль · ${r.days} дн.</p>${[
            ["Валовая разница", r.gross],
            ["Стоимость закупки", r.purchase],
            ["Себестоимость", r.cost],
            ["Выручка", r.revenue],
            ["Минимум продажи, ₸/т", r.breakEven],
            ["Максимум закупки, ₸/т", r.maxBuy],
          ]
            .map(([k, n]) =>
              moneyLine(
                k,
                n < 0 && k.startsWith("Макс")
                  ? "Убыточно даже при 0 ₸"
                  : money(n),
              ),
            )
            .join(
              "",
            )}${moneyLine("Чистый спред / доходность капитала", r.spread === null ? "—" : fmt(r.spread) + "%")}<small>Выручка после потерь минус закупка и затраты. Весь объём расходов считается оборотным капиталом.</small><div>${act("PDF", "print")}</div>`;
  }
  function drawPairs() {
    const v = values($("#limits"));
    $("#pairs").innerHTML =
      matches
        .map((m, i) =>
          m.profit >= v.profit &&
          m.cost <= v.capital &&
          m.spread >= v.margin &&
          m.distance <= v.radius &&
          (!v.alignment || m.aligned)
            ? `<div class="bar">${badge(m.a)} <b>${esc(m.a.name)} · ${fmt(m.qty)} ${esc(m.a.unit)}</b> ${regions[m.a.region]} → ${regions[m.b.region]} · ${m.distance} км <strong class="${m.profit > 0 ? "plus" : "minus"}">${money(m.profit)} · ${fmt(m.spread)}%</strong>${m.aligned ? "" : "Сверьте условия"}${m.a.unit === "т" ? act("В расчёт", "pair", i) : act(more, "lot", m.a.id)}</div>`
            : "",
        )
        .join("") || no;
  }

  const mapPage = () =>
    heading("map", "MAP") +
    `<section class="board"><div class="filters2" id="geo">${select(reg, "origin", regions)}${select(category, "cat", [all, ...categories])}${num("Радиус, км", "radius", 4000)}${num("Тариф, ₸/км за рейс", "rate", 400)}</div><p>Условные точки в центрах регионов. Оценка по прямой, без учёта дорожного маршрута. Высота столбца в 3D показывает число объявлений. Границы · Natural Earth.</p><div id="geomap"></div><div id="near"></div></section>`;
  async function geo() {
    const show = (arr) =>
      modal(
        arr
          .map((x) => act(esc(x.name) + " · " + cost(x), "lot", x.id, "line"))
          .join(""),
      );
    const nearList = () => {
      const v = values($("#geo")),
        near = live
          .filter(
            (x) =>
              (!v.cat || x.category === v.cat - 1) &&
              km(x.region, v.origin) <= v.radius,
          )
          .sort((a, b) => km(a.region, v.origin) - km(b.region, v.origin));
      $("#near").innerHTML =
        near
          .map(
            (x) =>
              `<div class="bar">${badge(x)} ${regions[x.region]} · ${km(x.region, v.origin)} км · ≈ ${money(v.rate * km(x.region, v.origin))} ${act(esc(x.name) + " · " + cost(x), "lot", x.id)}</div>`,
          )
          .join("") || no;
    };
    nearList();
    $("#geo").oninput = nearList;
    if (
      localStorage.getItem("quality") !== "LITE" &&
      innerWidth >= 700 &&
      document.createElement("canvas").getContext("webgl2")
    ) {
      try {
        const { country } = await import("./country.js");
        await country({ $, values, live, regions, show });
        return;
      } catch {}
    }
    const { default: boundary } = await import("./kz.js");
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/leaflet.css";
    document.head.append(css);
    await new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "/leaflet.js";
      s.onload = resolve;
      document.head.append(s);
    });
    const map = L.map("geomap", { scrollWheelZoom: false }).setView(
        [48.4, 67.7],
        4,
      ),
      group = L.layerGroup().addTo(map);
    L.geoJSON(boundary, {
      color: "#497048",
      weight: 1,
      fillOpacity: 0.16,
    }).addTo(map);
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      { attribution: "© OpenStreetMap", maxZoom: 17 },
    );
    L.control.layers({ OpenStreetMap: tiles }).addTo(map);
    tiles.on("tileerror", () => map.removeLayer(tiles));
    const draw = () => {
      const v = values($("#geo"));
      group.clearLayers();
      const near = live
        .filter(
          (x) =>
            (!v.cat || x.category === v.cat - 1) &&
            km(x.region, v.origin) <= v.radius,
        )
        .sort((a, b) => km(a.region, v.origin) - km(b.region, v.origin));
      const visible = [...new Set([v.origin, ...near.map((x) => x.region)])];
      for (let r of visible) {
        const matches = near.filter((x) => x.region === r);
        L.circleMarker(centers[r], {
          radius: r === v.origin ? 12 : 8,
          fillOpacity: 0.9,
          color: r === v.origin ? "#895510" : "#1c4936",
        })
          .addTo(group)
          .bindTooltip(regions[r] + " · " + matches.length, {
            permanent: visible.length < 6,
          })
          .on("click", () => {
            if (matches.length)
              modal(
                matches
                  .map((x) =>
                    act(esc(x.name) + " · " + cost(x), "lot", x.id, "line"),
                  )
                  .join(""),
              );
          });
        if (r !== v.origin)
          L.polyline([centers[v.origin], centers[r]], {
            weight: 1,
            dashArray: "5,5",
            color: "#517148",
          }).addTo(group);
      }
      map.fitBounds(
        visible.map((i) => centers[i]),
        { maxZoom: 6, padding: [40, 40] },
      );
      $("#near").innerHTML =
        near
          .map(
            (x) =>
              `<div class="bar">${badge(x)} ${regions[x.region]} · ${km(x.region, v.origin)} км · ≈ ${money(v.rate * km(x.region, v.origin))} ${act(esc(x.name) + " · " + cost(x), "lot", x.id)}</div>`,
          )
          .join("") || no;
    };
    $("#geo").oninput = draw;
    draw();
  }
  const lease = () =>
    `<section class="board"><h2>Покупка, лизинг или аренда</h2><p>Сравнение денежных выплат за один срок. Укажите все суммы в тенге без повторного учёта аванса.</p><div class="filters2" id="lease">${num("Цена покупки", "price", 14300000)}${num("Остаточная стоимость в конце", "residual", 6000000)}${num("Аванс", "initial", 3000000)}${num("Месяцев", "months", 36, 1, 360)}${num("Ежемесячный платёж", "payment", 410000)}${num("Выкуп", "end", 1000000)}${num("Аренда за день", "daily", 95000)}${num("Дней за весь срок", "days", 120)}</div><div id="leaseCost"></div></section>`;
  const feed = () =>
    `<section class="board">${link("calculators", t("Рассчитать откорм", "Бордақылауды есептеу", "Calculate feeding cost") + icon("arrow"), "btn").replace('calculators"', 'calculators?kind=1"')}</section>`;
  const pages = {
    market: () => market(),
    trade: () => market(),
    grain: () => market(0),
    livestock: () => market(3) + feed() + contact(title("livestock")),
    machinery: () => market(4) + lease() + contact(title("machinery")),
    sell: editor,
    spread: spreadPage,
    investments: () => invest() + contact(title("investments")),
    business,
    inbox,
    map: mapPage,
  };
  const marketStats = () =>
    `<section class="board"><small>AGRO ANALYTICS · ${t("Источник — объявления площадки", "Дереккөз — хабарландырулар", "Source — marketplace listings")}</small><div class="chapter"><h2>${t("Цены и объёмы", "Баға мен көлем", "Prices and volumes")}</h2>${link("analytics", title("analytics") + icon("up"), "under")}</div><div class="quotes">${
      live
        .slice(0, 8)
        .map((x) =>
          act(
            `<span>${esc(x.name)} · ${regions[x.region]}</span><strong>${cost(x)}</strong><small>${x.side === "ask" ? ask : bid} · ${fmt(x.available ?? x.qty)} ${esc(x.unit)} · ${x.updated.slice(0, 10)} ${x.demo ? demo : ""}</small>`,
            "lot",
            x.id,
            "quote",
          ),
        )
        .join("") || no
    }</div></section>`;
  const front = () =>
    `<section class="board"><div class="chapter"><h2>AGRO Market</h2>${link("market", title("market") + icon("arrow"), "btn")}</div><div class="bar">${["grain", "livestock", "machinery", "map", "spread", "trade"].map((k) => link(k, title(k), "under")).join("")}</div>${[
      "ask",
      "bid",
    ]
      .map(
        (side) =>
          `<h3>${side === "ask" ? t("Предложения", "Ұсыныстар", "Offers") : title("trade")}</h3>${
            live
              .filter((x) => x.side === side)
              .slice(0, 3)
              .map(card)
              .join("") || no
          }`,
      )
      .join(
        "",
      )}</section><section class="fund"><small>AGRO INVEST</small><h2>${t("Инвестируйте в то, что растёт", "Өсіп жатқан іске инвестиция салыңыз", "Invest in what grows")}</h2><p>${warning}</p>${link("investments", title("investments") + icon("arrow"), "btn")}</section><section class="board"><div class="chapter"><h2>AGRO Spread</h2>${link("spread", more + icon("arrow"), "under")}</div><small>${disclaimer}</small>${spreadForm()}</section><section id="cycle"></section>`;
  let mode = page === "trade" ? 1 : 0,
    only = false;
  function display() {
    if (!$("#finder")) return;
    const v = values($("#finder")),
      needle = v.q.trim().toLowerCase();
    const results = live.filter(
      (x) =>
        x.side === (mode ? "bid" : "ask") &&
        (!only || selected("stars").includes(x.id)) &&
        (!v.category || x.category === v.category - 1) &&
        (!v.region || x.region === v.region - 1) &&
        (x.available ?? x.qty) >= v.min &&
        (!v.max || x.price <= v.max) &&
        x.quality.toLowerCase().includes(v.spec.toLowerCase()) &&
        [x.name, categories[x.category], x.quality, ...x.details]
          .join(" ")
          .toLowerCase()
          .includes(needle),
    );
    results.sort(
      (a, b) =>
        [
          b.updated.localeCompare(a.updated),
          a.price - b.price,
          b.price - a.price,
          km(a.region, v.origin) - km(b.region, v.origin),
        ][v.sort],
    );
    $$(".tab").forEach((el, i) => el.classList.toggle("on", i === mode));
    $("[data-x=only]").classList.toggle("on", only);
    $("#results2").innerHTML =
      `<div class="bar"><b>${mode ? bid : ask} · ${results.length}</b>${act(t("Сбросить", "Тазарту", "Reset"), "reset", "", "text")}</div>` +
      results
        .map((x) =>
          card(x).replace(
            x.updated.slice(0, 10),
            x.updated.slice(0, 10) + " · " + km(x.region, v.origin) + " км",
          ),
        )
        .join("");
  }
  function assist() {
    modal(
      `<h2>AGRO AI</h2><p>${t("Поиск по объявлениям и переход к расчётам. Языковая модель не подключена.", "Хабарландыруларды іздеу. Тілдік модель қосылмаған.", "Listing search and calculator shortcuts. No language model connected.")}</p><input id="find" type="search" placeholder="Пшеница 500 т"><div id="hits"></div>${link("contacts", title("contacts"), "btn")}`,
    );
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (Speech) {
      $("#find").insertAdjacentHTML(
        "afterend",
        `<button id="voice">◉ ${t("Голосовой ввод через браузер", "Дауыспен енгізу", "Browser voice input")}</button>`,
      );
      $("#voice").onclick = () => {
        let s = new Speech();
        s.lang = l === "kk" ? "kk-KZ" : l === "ru" ? "ru-RU" : "en-US";
        s.onresult = (e) => {
          $("#find").value = e.results[0][0].transcript;
          search();
        };
        s.onerror = () => ($("#voice").textContent = "Микрофон недоступен");
        s.start();
      };
    }
    function search() {
      const q = $("#find").value.toLowerCase(),
        limit =
          +(q.match(/до\s*(\d+)/)?.[1] || 0) * (/мил|млн/.test(q) ? 1e6 : 1),
        min = +(q.match(/(\d+)\s*(?:тон|т |т$|быч|голов)/)?.[1] || 0);
      const key = [
        ["пшени", "wheat", "бидай"],
        ["ячмен", "ячм", "barley", "арпа"],
        ["тракт", "tractor"],
        ["быч", "cattle"],
        ["подсол", "sunflower", "күнбағыс"],
      ].find((arr) => arr.some((z) => q.includes(z)));
      const list = live
        .filter(
          (x) =>
            x.side === "ask" &&
            (!limit || x.price <= limit) &&
            (x.available ?? x.qty) >= min &&
            x.name.toLowerCase().includes(key ? key[0].slice(0, 3) : q) &&
            (!q.includes("костан") || x.region === 0) &&
            (!/треть|3 кл/.test(q) || x.quality.includes("3")),
        )
        .sort((a, b) => a.price + a.delivery - b.price - b.delivery);
      let answer = "";
      if (/риски|рискам|инвест|проекты/.test(q))
        answer = projects
          .map(
            (p) =>
              `<p>${badge(p)} ${esc(p.name)} · ${esc(p.risk)}</p>` +
              act(more, "project", p.id, "line"),
          )
          .join("");
      else if (/перепродаж|спред|спрэд/.test(q))
        answer =
          "<p>Из выручки после потерь вычитаются закупка, транспорт, хранение, комиссии, налоги и финансирование. Измените параметры примера под свою сделку.</p>" +
          link("spread", "AGRO Spread " + icon("arrow"), "btn");
      else if (/быч|откорм/.test(q) && /прибы|рассчит/.test(q))
        answer = `<p>Укажите закупочный вес и цену, рацион, срок откорма, привес и цену реализации. Для ${min || 50} голов расчёт откроется с примерными параметрами.</p><a class="btn" href="${url("calculators")}?kind=1&heads=${min || 50}">Рассчитать откорм</a>`;
      else
        answer =
          list
            .slice(0, 8)
            .map(
              (x) =>
                `<a class="line" href="${url("market")}?lot=${x.id}">${esc(x.name)} · ${regions[x.region]} · ${cost(x)} ${x.demo ? demo : ""}</a>`,
            )
            .join("") || no;
      $("#hits").innerHTML =
        answer +
        ["spread", "investments", "calculators", "market"]
          .map((k) => link(k, title(k) + icon("arrow"), "line"))
          .join("") +
        products
          .filter((x) => x.name.toLowerCase().includes(q))
          .slice(0, 3)
          .map((x) => btn(x.name + " · " + demo, "details:" + x.i, "line"))
          .join("");
    }
    $("#find").oninput = search;
    search();
    $("#find").focus();
  }
  async function encode(file) {
    if (!file?.size) return "";
    if (file.size > 5e6 || !["image/jpeg", "image/png"].includes(file.type))
      throw Error("JPEG / PNG ≤ 5 MB");
    const im = await createImageBitmap(file),
      c = document.createElement("canvas"),
      scale = Math.min(1, 900 / Math.max(im.width, im.height));
    c.width = im.width * scale;
    c.height = im.height * scale;
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    im.close();
    return c.toDataURL("image/jpeg", 0.74).split(",")[1];
  }
  async function persist(k, v) {
    if (user) await call({ op: "save", k, v });
    saved[k] = v;
    if (!user) localStorage.setItem("guest2", JSON.stringify(saved));
  }
  async function click(el) {
    const op = el.dataset.x,
      id = +el.dataset.id,
      x = lots.find((l) => l.id === id);
    if (op === "mode") {
      mode = id;
      display();
    } else if (op === "reset") {
      $$("#finder input").forEach(
        (f) => (f.value = f.type === "number" && f.name === "min" ? 0 : ""),
      );
      $$("#finder select").forEach((e) => (e.selectedIndex = 0));
      only = false;
      display();
    } else if (op === "only") {
      only = !only;
      display();
    } else if (op === "lot") lotView(x);
    else if (op === "inquiry")
      modal(lead(demo + " · " + x.name + " · " + cost(x)));
    else if (op === "flag") modal(form(op, field(msg, "body"), submit, id));
    else if (op === "stars" || op === "compare") {
      const v = selected(op);
      await persist(
        op,
        v.includes(id) ? v.filter((n) => n !== id) : [...v, id],
      );
      if ($("#finder")) display();
      else el.closest(".lot").outerHTML = card(x);
    } else if (op === "versus") {
      const list = live
        .filter((x) => selected("compare").includes(x.id))
        .sort((a, b) => a.price + a.delivery - b.price - b.delivery);
      modal(
        `<h2>${t("Сравнение", "Салыстыру", "Compare")}</h2><p>Цена с доставкой за единицу. Сверьте класс, направление заявки и условия.</p>` +
          (list
            .map(
              (x) =>
                `<div>${badge(x)} ${x.side === "ask" ? ask : bid}${act(esc(x.name) + " · " + esc(x.quality) + " · " + money(x.price + x.delivery) + " / " + esc(x.unit), "lot", x.id, "line")}<small>${regions[x.region]} · ${esc(x.conditions)} · ${esc(x.details.filter(Boolean).slice(0, 5).join(" / "))}</small></div>`,
            )
            .join("") || no),
      );
    } else if (op === "watch") {
      if (!user) return modal(enter());
      const term = $("[name=q]").value.trim();
      if (!term)
        return modal(
          t(
            "Введите название в поиске",
            "Атауды енгізіңіз",
            "Enter search text",
          ),
        );
      await persist("watch", [...new Set([...selected("watch"), term])]);
      modal(
        `<p>${t("Поиск сохранён. Совпадения видны в кабинете при открытии.", "Іздеу сақталды.", "Saved. Open your dashboard for matches.")}</p>` +
          link("business", title("business"), "btn"),
      );
    } else if (op === "unwatch") {
      await persist(
        "watch",
        selected("watch").filter((_, i) => i !== id),
      );
      location.reload();
    } else if (op === "project") project(projects.find((p) => p.id === id));
    else if (op.startsWith("invest"))
      modal(
        lead(
          "AGRO Invest · " +
            projects.find((p) => p.id === id).name +
            " · " +
            el.innerText,
        ).replace('id="lead"', 'id="investLead"'),
      );
    else if (op === "print") window.print();
    else if (op === "pair") {
      const p = matches[id];
      for (const [k, n] of Object.entries({
        product: p.a.name,
        from: p.a.region,
        to: p.b.region,
        qty: p.qty,
        buy: p.a.price,
        sell: p.b.price,
        transport: p.a.delivery * p.qty,
        storage: 0,
        loss: 0,
        commission: 0,
        finance: 0,
        tax: 0,
      }))
        $("#inputs [name=" + k + "]").value = n;
      calculate();
      $("#inputs").scrollIntoView();
    } else if (["approve", "reject"].includes(op)) {
      await call({
        op: "moderate",
        id,
        stage: op === "approve" ? "live" : "rejected",
      });
      location.reload();
    } else if (["verified", "blocked"].includes(op)) {
      await call({
        op: "person",
        id,
        key: op,
        value: !data.people.find((x) => x.id === id)[op],
      });
      location.reload();
    } else {
      await call({ op, id });
      location.reload();
    }
  }
  function start() {
    if ($("#finder")) {
      $("#finder").oninput = display;
      display();
      const chosen = live.find((x) => x.id === +params.get("lot"));
      if (chosen) lotView(chosen);
    }
    if ($("#inputs")) {
      $("#inputs").oninput = calculate;
      calculate();
    }
    if ($("#limits")) {
      $("#limits").oninput = drawPairs;
      drawPairs();
    }
    if ($("#geo")) geo();
    if ($("#lease")) {
      const run = () => {
        const v = values($("#lease"));
        $("#leaseCost").innerHTML = $("#lease :invalid")
          ? "Проверьте данные"
          : moneyLine("Покупка с учётом остатка", money(v.price - v.residual)) +
            moneyLine(
              "Лизинг с выкупом и остатком",
              money(v.initial + v.payment * v.months + v.end - v.residual),
            ) +
            moneyLine("Аренда", money(v.daily * v.days));
      };
      $("#lease").oninput = run;
      run();
    }
    if ($("#specific")) {
      const c = $("[name=category]");
      const specific = () => {
        $("#specific").innerHTML = detailNames(+c.value)
          .map((n, i) =>
            field(
              n,
              "d" + i,
              "",
              "text",
              +c.value === 3 && i === 5
                ? 'required maxlength="140"'
                : 'maxlength="140"',
            ),
          )
          .join("");
        $("[name=unit]").value =
          +c.value === 3 ? "гол." : +c.value === 4 ? "шт." : "т";
      };
      c.onchange = specific;
      specific();
    }
    if ($("#messages")) {
      const tid = +params.get("id") || data.talks[0].id;
      setInterval(async () => {
        if (document.hidden) return;
        try {
          const list = await fetchData(),
            th = list.talks.find((x) => x.id === tid),
            old = data.talks.find((x) => x.id === tid);
          if (th && th.stage === old.stage && th.price === old.price)
            $("#messages").innerHTML = messages(th);
          else if (!$("form:focus-within")) location.reload();
        } catch {}
      }, 6000);
    }
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-x]");
      if (el) click(el).catch((err) => modal(esc(err.message)));
    });
    document.addEventListener("submit", async (e) => {
      const f = e.target;
      if (!f.hasAttribute("data-hub")) return;
      e.preventDefault();
      const op = f.dataset.hub;
      if (op === "calc") return;
      const b = { ...values(f), op, id: +f.dataset.id },
        out = f.querySelector("output"),
        send = f.querySelector("button[type=submit]");
      send.disabled = true;
      try {
        if (op === "post") {
          b.side = b.side ? "bid" : "ask";
          b.details = detailNames(b.category).map((_, i) => b["d" + i]);
          b.photo = await encode(f.elements.photo.files[0]);
        }
        if (op === "profile") b.kind = roles[b.kind];
        const res = await call(b);
        if (op === "post") location.href = url("business");
        else if (op === "open") location.href = url("inbox") + "?id=" + res.id;
        else if (op === "flag")
          modal(
            t("Жалоба зарегистрирована", "Шағым қабылданды", "Report received"),
          );
        else location.reload();
      } catch (err) {
        out.textContent = err.message;
        send.disabled = false;
      }
    });
  }
  return { front, pages, start, dash, assist, marketStats };
}
