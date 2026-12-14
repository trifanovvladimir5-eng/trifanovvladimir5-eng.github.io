import { platform } from "./exchange.js";
import pages from "./pages.js";
const lang = document.documentElement.lang,
  L = ["ru", "kk", "en"].indexOf(lang),
  t = (...v) => v[L],
  tr = (s) => s.split("|")[L],
  page = location.pathname.split("/")[2] || "home",
  title = (k) => pages[k][L],
  url = (k) => `/${lang}/${k === "home" ? "" : k}`,
  link = (k, s = title(k), c = "") =>
    `<a class="${c}" href="${url(k)}">${s}</a>`,
  esc = (x) =>
    String(x ?? "").replace(/[&<>"']/g, (a) => "&#" + a.charCodeAt(0) + ";"),
  $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  fmt = (x) => Number(x).toLocaleString("ru", { maximumFractionDigits: 2 }),
  money = (x) => fmt(x) + " ₸",
  read = (k) => JSON.parse(localStorage.getItem(k) || "[]"),
  save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  down: "M6 9l6 6 6-6",
  user: "M4 21v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  pin: "M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  chat: "M5 18a9.5 9.5 0 1 1 4 3L3 22zM8 10h8M8 14h5",
  menu: "M2 8h20M2 16h20",
  close: "M5 5l14 14M5 19 19 5",
  pause: "M9 6v12M15 6v12",
  play: "M7 5v14l12-7z",
  scroll: "M12 3v17m-6-6 6 6 6-6",
  heart: "M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5z",
  cart: "M2 3h3l3 13h11l3-10H6M9 20h1M18 20h1",
};
const icon = (k) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`,
  demo = t("Демонстрационные данные", "Демо деректер", "Demo data"),
  ask = t("По запросу", "Сұраныс бойынша", "On request"),
  send = t("Оставить заявку", "Өтінім беру", "Send request"),
  more = t("Подробнее", "Толығырақ", "Learn more"),
  region = t("Костанайская область", "Қостанай облысы", "Kostanay Region"),
  consent = `<label class="check"><input type="checkbox" name="consent" required>${link("privacy", t("Согласие на обработку данных", "Деректерді өңдеуге келісім", "I agree to data processing"))}</label>`,
  btn = (s, a, c = "btn") =>
    `<button class="${c}" aria-label="${esc({ fav: t("Избранное", "Таңдаулы", "Favorites"), add: title("cart"), remove: t("Удалить", "Жою", "Remove") }[a.split(":")[0]] || s.replace(/<[^>]*>/g, ""))}" data-do="${a}">${s}</button>`,
  field = (s, n, v = "", type = "text", attr = "required") =>
    `<label>${s}<input name="${n}" type="${type}" value="${esc(v)}" ${attr}></label>`;
let state={site:{},leads:[]},
  site = state.site,
  admin = state.user?.role === "admin",
  basket = read("basket"),
  fav = read("fav"),
  compare = read("compare");
async function post(){throw Error("Demo")}
const names =
  "Пшеница|Бидай|Wheat;Ячмень|Арпа|Barley;Овёс|Сұлы|Oats;Подсолнечник|Күнбағыс|Sunflower;Лён|Зығыр|Flax;Рапс|Рапс|Rapeseed;Чечевица|Жасымық|Lentils;Горох|Бұршақ|Peas;Кукуруза|Жүгері|Corn;Сено|Пішен|Hay;Солома|Сабан|Straw;Комбикорм|Құрама жем|Feed;Говядина|Сиыр еті|Beef;Молоко|Сүт|Milk;Крупный рогатый скот|Ірі қара|Cattle;Овцы|Қой|Sheep;Лошади|Жылқы|Horses;Другая продукция|Басқа өнімдер|Other products".split(
    ";",
  );
const groups = [
  t("Зерновые", "Дәнді дақылдар", "Grains"),
  t("Масличные", "Майлы дақылдар", "Oilseeds"),
  t("Бобовые", "Бұршақ дақылдары", "Legumes"),
  t("Корма", "Жем", "Feed"),
  title("livestock"),
  ask,
];
const products = names.map((n, i) => ({
  i,
  name: tr(n),
  group: [0, 0, 0, 1, 1, 1, 2, 2, 0, 3, 3, 3, 4, 4, 4, 4, 4, 5][i],
  img: i === 16 ? "scene2" : i === 17 ? "scene1" : "p" + i,
  unit:
    i === 12
      ? t("кг", "кг", "kg")
      : i === 13
        ? t("л", "л", "L")
        : i >= 14 && i < 17
          ? t("гол.", "бас", "head")
          : t("т", "т", "t"),
  price:
    [
      95000, 72000, 67000, 180000, 210000, 175000, 245000, 130000, 85000, 35000,
      15000, 92000,
    ][i] || 0,
  stock: i < 12 ? 500 - i * 30 : 0,
  min: i < 9 ? 20 : 1,
  ...site.products?.[i],
}));
const dirs = [
    "crops",
    "livestock",
    "machinery",
    "land",
    "production",
    "logistics",
  ],
  photos = {
    crops: 0,
    livestock: 2,
    machinery: 4,
    land: 1,
    production: 3,
    logistics: 3,
    about: 1,
    technology: 1,
    ecology: 0,
    export: 3,
    career: 4,
    partnership: 2,
    investments: 1,
    news: 0,
  },
  pic = (k) =>
    ({
      production: "/season3.jpg",
      about: "/story0.jpg",
      partnership: "/story0.jpg",
      land: "/story1.jpg",
      livestock: "/story2.jpg",
      technology: "/story3.jpg",
      investments: "/story1.jpg",
      ecology: "/scene1.jpg",
      career: "/story0.jpg",
      news: "/story3.jpg",
    })[k] || (photos[k] === 4 ? "/hero0.jpg" : `/scene${photos[k] ?? 1}.jpg`);
const brand = link(
  "home",
  '<img src="/mark.svg" alt=""><b>AGRO<small>INTELLIGENCE</small></b>',
  "brand",
);
const minLabel = t("Партия от", "Ең аз көлем", "Minimum lot");
const cartLabel = t("В корзину", "Себетке", "Add to basket");
const shots = [
  t("Уборка урожая", "Егін жинау", "Harvest"),
  t("Созревание", "Пісу", "Ripening"),
  t("Поля с высоты", "Егістік көрінісі", "Fields from above"),
  t("Пастбища", "Жайылымдар", "Pastures"),
];
const wheat = `<svg viewBox="0 0 90 92" class="ear" aria-hidden="true"><path d="M6 87Q43 39 79 9M32 54 37 23M48 36 54 10M52 39 81 31M35 57 70 48M19 69 23 42M21 73 49 67"/><path fill="currentColor" stroke="none" d="M33 54Q24 41 37 25Q41 41 33 54 M48 37Q41 23 54 13Q57 26 48 37 M54 34Q64 13 77 11Q73 25 54 34 M51 39Q62 27 79 32Q64 45 51 39 M35 57Q50 43 67 49Q50 62 35 57 M20 72Q34 59 48 67Q34 77 20 72 M19 70Q9 58 23 44Q25 59 19 70"/></svg>`;
const nav = `<header>${brand}<nav>${link("market")}${link("investments")}${link("spread", "AGRO Spread")}${link("analytics")}${btn(t("Разделы", "Бөлімдер", "Explore") + icon("down"), "menu", "")}
</nav><aside>${link("cart", icon("cart") + `<span class="sr">${title("cart")}</span><b id="bag">${basket.length || ""}</b>`, "bag")}${btn(icon("globe") + ["RU", "KZ", "EN"][L] + icon("down"), "lang", "language")}${link("account", icon("user") + `<span class="sr">${title("account")}</span>`, "round")}${btn(icon("menu") + '<span class="sr">Menu</span>', "menu", "mobile")}</aside></header><div id="languages" hidden>${["ru", "kk", "en"].map((x, i) => `<a href="/${x}/${page === "home" ? "" : page}">${["Русский", "Қазақша", "English"][i]}</a>`).join("")}</div><div hidden id="menu">${Object.keys(
  pages,
)
  .filter((k) => !["admin", "privacy"].includes(k))
  .map((k) => link(k))
  .join("")}</div>`;
const footer = `<footer>${brand}<div>${["about", "directions", "catalog", "contacts", "calculators", "account", "privacy"].map((k) => link(k)).join("")}</div><small>© AGRO Intelligence · ${t("Изображения созданы ИИ и не отражают реальные активы компании", "Суреттерді ЖИ жасаған, олар компанияның нақты активтері емес", "AI illustrations do not depict actual company assets")}</small></footer>`;
const hero = `<div id="film"><div class="hero"><div class="visual"><img src="/seed.jpg" class="active" alt="" fetchpriority="high"></div><div id="world"></div><div class="copy"><div class="eyebrow">${t("Казахстан", "Қазақстан", "Kazakhstan")} <i></i> ${region}</div><h1>${t("Интеллект земли.", "Жер зердесі.", "Land intelligence.")}<br><em>${t("Капитал будущего.", "Болашақ капиталы.", "Future capital.")}</em></h1><p>${t("Объединяем агробизнес, технологии и инвестиции на одной цифровой платформе", "Агробизнес, технология және инвестиция бір цифрлық платформада", "Agribusiness, technology and investment on one digital platform")}</p><div class="row">${link("market", t("Открыть маркетплейс", "Маркетплейсті ашу", "Open marketplace") + icon("arrow"), "btn")}${link("investments", t("Стать инвестором", "Инвестор болу", "Become an investor") + icon("up"), "btn glass")}</div>${link("trade", t("Заявки на закуп", "Өнім сату", "Sell products") + icon("up"), "under")}</div>
<div class="filmbar"><button id="pause" class="round" aria-label="Pause">${icon("pause")}</button><b id="num">01</b><div class="bars">${[1, 2, 3, 4, 5].map((i) => `<button aria-label="${i}"><i></i></button>`).join("")}</div><span id="caption"></span><a href="#intro" class="skip">${t("Пропустить", "Өткізу", "Skip")}${icon("scroll")}</a><select id="quality" aria-label="Graphics"><option value="auto">AUTO</option><option>ULTRA</option><option>STANDARD</option><option>LITE</option></select></div></div></div>`;
const atlas = () =>
  `<div class="atlas">${dirs.map((k, i) => link(k, `<img src="${pic(k)}" alt=""><span>0${i + 1}</span><strong>${title(k)}</strong>${icon("up")}`)).join("")}</div>`;
const gallery = () =>
  `<div class="gallery">${dirs
    .slice(0, 5)
    .map((k, i) =>
      link(
        k,
        `<img loading="lazy" ${page === "home" ? "data-later" : "src"}="${pic(k)}" alt=""><small>0${i + 1}</small><strong>${title(k)}</strong><span>${more} ${icon("up")}</span>`,
      ),
    )
    .join("")}</div>`;
const lead=(msg="",order=false)=>`<div id="lead"><small>${t('Открытая демоверсия. Отправка заявок отключена. Сохраните черновик на устройстве.','Демо нұсқа. Өтінім жіберілмейді. Жобаны құрылғыға сақтаңыз.','Public demo. Requests are not sent. Save a draft on this device.')}</small><textarea style="margin:1em 0" aria-label="Draft">${esc(msg)}</textarea><button type="button" class="btn" data-draft="${order}">${t('Скачать черновик','Жобаны жүктеу','Download draft')}</button></div>`
document.addEventListener("click",e=>{const el=e.target.closest("[data-draft]");if(!el)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([(el.dataset.draft==="true"?orderText+"\n":"")+el.parentNode.querySelector('textarea').value],{type:"text/plain"}));a.download="AGRO.txt";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)})
const contact = (msg = "") =>
  `<section class="split dark" id="contact"><div><small>${region} · ${t("Узункольский район", "Ұзынкөл ауданы", "Uzunkol District")}</small><h2>${t("Обсудим сотрудничество", "Серіктестікті талқылайық", "Work with us")}</h2><p>${esc(site.contacts || t("Контакты компании пока не опубликованы.", "Байланыс деректері жарияланбаған. Өтінімді толтырыңыз.", "Direct contacts are unpublished. Use the form to get in touch."))}</p></div>${lead(msg)}</section>`;
const price = (p) => (p.price ? money(p.price) + " / " + p.unit : ask);
const cards = (items) =>
  `<div class="grid">${items.map((p) => `<article><button data-do="details:${p.i}"><img loading="lazy" ${page === "home" ? "data-later" : "src"}="/${p.img}.jpg" alt=""><strong>${p.name}</strong><span class="price">${price(p)}</span><small>${minLabel} ${fmt(p.min)} ${p.unit}</small></button><div class="row">${btn(icon("heart"), "fav:" + p.i, "round " + (fav.includes(p.i) ? "on" : ""))}${btn(t("Сравнить", "Салыстыру", "Compare") + (compare.includes(p.i) ? " ✓" : ""), "compare:" + p.i, "")}${btn(icon("cart") + (basket.some((a) => a.i === p.i) ? " ✓" : " " + cartLabel), "add:" + p.i, "add")}</div></article>`).join("") || t("Ничего не найдено", "Табылмады", "No results")}</div>`;
const preview = (k) =>
  `<div class="line">${link(k, title(k) + icon("up"))}</div>`;
const intro = t(
  "Земля. Технологии. Результат.",
  "Жер. Технологиялар. Нәтиже.",
  "Land. Technology. Results.",
);
const about = t(
  "AGRO Intelligence (АгроИнтеллигенс) объединяет участников аграрного рынка Казахстана. Приоритетный регион — Костанайская область. Здесь можно подобрать продукцию, рассчитать затраты и согласовать условия оптовой поставки.",
  "AGRO Intelligence — Қостанай облысының аграрлық компаниясы. Өнімді таңдаңыз, шығындарды есептеңіз және көтерме жеткізу шарттарын келісіңіз.",
  "AGRO Intelligence is an agricultural company in the Kostanay Region. Explore products, estimate costs and negotiate wholesale deliveries.",
);
const metricNames = [
  "Площадь, га|Ауданы, га|Land, ha",
  "Продукция, т|Өнім, т|Output, t",
  "Поголовье|Мал саны|Livestock",
  "Сотрудники|Қызметкерлер|Employees",
  "Единицы техники|Техника саны|Machines",
  "Регионов поставок|Өңірлер|Regions served",
  "Партнёры|Серіктестер|Partners",
  "Лет работы|Жыл|Years active",
].map(tr);
const metrics = () =>
  site.metrics?.some((x) => x !== null)
    ? `<section class="stats">${site.metrics.map((v, i) => (v === null ? "" : `<div><h2 data-metric="${v}">${fmt(v)}</h2>${metricNames[i]}</div>`)).join("")}</section>`
    : "";
const sectionLabel = (n, k) =>
  `<div class="index"><b>0${n}</b>${title(k)}</div>`;
const mapBlock = `<section class="mapstory"><div>${sectionLabel(4, "land")}<h2>${region}</h2><p>${t("Узункольский район. Выберите слой карты, чтобы увидеть расположение полей, пастбищ и маршрутов.", "Ұзынкөл ауданы. Егістік, жайылым және маршруттарды көру үшін қабатты таңдаңыз.", "Select a layer to explore fields, pastures and routes in Uzunkol District.")}</p><small>${demo}</small></div><div id="map"></div></section>`;

function home() {
  return (
    hero +
    `<section id="intro">${sectionLabel(1, "about")}<div class="introgrid"><div><h2>${intro.replaceAll(". ", ".<br>")}</h2><p>${esc(site.about || about)}</p>${link("about", title("about") + icon("up"), "under")}</div><figure><img loading="lazy" src="/story0.jpg" alt="${t("Зерно в ладонях", "Алақандағы дән", "Grain in hands")}"><figcaption>${region} · ${t("Иллюстрация ИИ", "ЖИ иллюстрациясы", "AI illustration")}</figcaption></figure></div></section>${metrics()}
    <section class="dark fields">${sectionLabel(2, "directions")}<div class="chapter"><h2>${t("От поля до склада", "Егістіктен қоймаға", "From field to storage")}</h2>${link("directions", t("Все направления", "Барлық бағыттар", "All activities") + icon("arrow"), "under")}</div>${gallery()}</section>
    <section class="selection">${sectionLabel(3, "catalog")}<div class="chapter"><h2>${t("Зерно оптом", "Көтерме астық", "Wholesale grain")}</h2>${link("catalog", t("Весь каталог", "Барлық өнім", "Full catalog") + icon("arrow"), "btn")}</div><small>${demo}</small>${cards(products.slice(0, 3))}</section>
    ${mapBlock}${hub.marketStats()}${hub.front()}<section class="journal"><div><img loading="lazy" data-later="/story3.jpg" alt=""><h2>${title("technology")}</h2>${link("technology", more + icon("arrow"), "btn glass")}</div><div>${sectionLabel(5, "analytics")}${["analytics", "calculators", "investments", "ecology", "news", "partnership"].map(preview).join("")}</div></section>` +
    contact()
  );
}

const statuses =
  "Новая|Жаңа|New;Принята|Қабылданды|Accepted;Связались|Байланысты|Contacted;Предложение|Ұсыныс|Proposal;Согласование|Келісу|Negotiation;Договор|Шарт|Contract;Ожидание оплаты|Төлем күтілуде|Awaiting payment;Подготовка|Дайындау|Preparation;Доставка|Жеткізу|Delivery;Завершена|Аяқталды|Completed;Отказ|Бас тарту|Declined"
    .split(";")
    .map(tr);
const options = (list, n = 0) =>
  list
    .map(
      (x, i) =>
        `<option value="${i}" ${i == n ? "selected" : ""}>${x}</option>`,
    )
    .join("");
const detail = (p) =>
  `<h2>${p.name}</h2><p>${demo} · ${region}, ${t("Казахстан", "Қазақстан", "Kazakhstan")}</p><img class="thumb" src="/${p.img}.jpg" alt=""><h3>${price(p)}</h3><p>${groups[p.group]} · ${t("Партия от", "Ең аз көлем", "Minimum")} ${p.min} ${p.unit} · ${t("Остаток", "Қалдық", "Stock")} ${p.stock ? p.stock + " " + p.unit : ask}</p><p>${esc(p.description || t("Сорт, класс, наличие, документы качества и сроки отгрузки уточняются для каждой партии. Укажите требования и пункт доставки в заявке.", "Сапа, құжаттар және жеткізу мерзімі әр партия үшін келісіледі. Өтінімде талаптар мен жеткізу орнын көрсетіңіз.", "Grade, availability, documents and shipping dates are confirmed per lot. Specify requirements and destination in the request."))}</p>${btn(title("cart") + icon("cart"), "add:" + p.i)} ${btn(send, "request:" + p.i, "btn outline")}`;
const viewNames = [t("Плитка", "Тор", "Grid"), t("Список", "Тізім", "List")];
const catalog = () =>
  `<section class="market"><div class="row filters"><input type="search" id="query" aria-label="Search" placeholder="${t("Поиск продукции", "Өнімді іздеу", "Search products")}"><select id="group" aria-label="Group">${options([t("Все категории", "Барлығы", "All categories"), ...groups])}</select><select id="sort" aria-label="Sort">${options([t("По умолчанию", "Әдепкі", "Default"), t("Сначала дешевле", "Арзанырақ", "Lowest price"), t("Сначала дороже", "Қымбатырақ", "Highest price")])}</select>${btn(icon("heart") + t("Избранное", "Таңдаулы", "Favorites"), "favorites", "btn outline")}${btn(t("Сравнение", "Салыстыру", "Compare"), "comparison", "btn outline")}${link("cart", icon("cart") + `<span id="count">${basket.length}</span>`, "btn")}</div><div class="marketbar"><span><b id="results" aria-live="polite"></b> · ${demo}</span>${btn(t("Сбросить", "Тазалау", "Reset"), "clear", "reset")}<div>${viewNames.map((n, i) => btn(n, "layout:" + i, "layout")).join("")}</div></div><div id="listing"></div></section>`;
let only = false;
const match = (q, n) =>
  n
    .toLowerCase()
    .replaceAll("ё", "е")
    .includes(q.trim().toLowerCase().replaceAll("ё", "е"));
function filter() {
  if (!$("#listing")) return;
  let items = products.filter(
    (p) =>
      (!only || fav.includes(p.i)) &&
      (!+$("#group").value || p.group + 1 == $("#group").value) &&
      match($("#query").value, names[p.i]),
  );
  if (+$("#sort").value)
    items.sort(
      (a, b) =>
        !a.price -
        !b.price +
        (a.price - b.price) * ($("#sort").value == 1 ? 1 : -1),
    );
  $("#listing").innerHTML = cards(items);
  $("#results").textContent = items.length + " / " + products.length;
  $(".reset").hidden =
    !only && !$("#query").value && !+$("#group").value && !+$("#sort").value;
  $('[data-do="favorites"]').setAttribute("aria-pressed", String(only));
  $('[data-do="comparison"]').textContent =
    t("Сравнение", "Салыстыру", "Compare") +
    (compare.length ? " · " + compare.length : "");
  $$('[data-do^="fav:"],[data-do^="compare:"]').forEach((x) => {
    let [k, id] = x.dataset.do.split(":");
    x.setAttribute(
      "aria-pressed",
      String((k === "fav" ? fav : compare).includes(+id)),
    );
  });
  $("#count").textContent = basket.length;
}
const numeric = (label, n, v, min = 0, max = 1e9) =>
  field(label, n, v, "number", `required min="${min}" max="${max}" step="any"`);
function cart() {
  return `<section><p>${demo}</p>${
    basket.length
      ? `<div id="items">${basket
          .map(({ i, q }) => {
            let p = products[i];
            return `<div class="line row"><strong>${p.name}</strong>${price(p)}${numeric(p.unit, "q" + i, q, p.min, p.stock || 1e8)}${btn("×", "remove:" + i, "round")}</div>`;
          })
          .join(
            "",
          )}<div class="row">${numeric(t("Расстояние, км", "Қашықтық, км", "Distance, km"), "km", 0)}${numeric(t("За всю партию, ₸/км", "Бүкіл жүк, ₸/км", "Entire load, ₸/km"), "rate", 0)}</div></div><div id="sum" aria-live="polite"></div>${btn("PDF", "print", "btn outline")}${lead("", true)}`
      : link("catalog", title("catalog") + icon("arrow"), "btn")
  }</section>`;
}
let orderText = "";
function totals() {
  let total = 0,
    unknown = false,
    valid = true;
  const lines = basket.map((a) => {
    const p = products[a.i],
      el = $("[name=q" + a.i + "]");
    if (!el.checkValidity()) valid = false;
    a.q = +el.value;
    total += a.q * p.price;
    if (!p.price) unknown = true;
    return p.name + " × " + a.q + " " + p.unit + " · " + price(p);
  });
  if (!valid || $$("#items :invalid").length) {
    $("#sum").textContent = t(
      "Проверьте объём и тариф",
      "Көлем мен тарифті тексеріңіз",
      "Check quantity and rate",
    );
    $("#lead button").disabled = true;
    return;
  }
  $("#lead button").disabled = false;
  save("basket", basket);
  const delivery = $("[name=km]").value * $("[name=rate]").value;

  const unknownCost = unknown || !delivery;
  const rows = [
    [title("catalog"), money(total) + (unknown ? " + " + ask : "")],
    [title("logistics"), delivery ? money(delivery) : ask],
    [
      unknownCost
        ? t("Известная сумма", "Белгілі сома", "Known subtotal")
        : t("Итого", "Барлығы", "Total"),
      money(total + delivery),
    ],
  ];
  $("#sum").innerHTML = rows
    .map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`)
    .join("");
  orderText =
    lines.join("\n") + "\n" + rows.map((row) => row.join(" — ")).join("\n");
  if (delivery)
    orderText +=
      "\n" + $("[name=km]").value + " km × " + $("[name=rate]").value + " ₸/km";
}
const login = t("Войти", "Кіру", "Login"),
  register = t("Регистрация", "Тіркелу", "Register"),
  saveLabel = t("Сохранить", "Сақтау", "Save");
function account(){return `<section><h2>AGRO Intelligence · Demo</h2><p>${t("Публичный просмотр без регистрации. Личные кабинеты и переписка доступны только в закрытой версии.","Тіркелусіз ашық қарау. Жеке кабинет пен хат алмасу жабық нұсқада.","Public preview. Accounts and messages are available in the private version only.")}</p>${link("market",title("market"),"btn")}</section>`}
const descriptions = {
  about,
  land: t(
    "На карте показаны условные объекты в Узункольском районе. Границы хозяйств и телеметрия не публикуются.",
    "Картада Ұзынкөл ауданындағы шартты нысандар көрсетілген.",
    "The map shows illustrative sites in Uzunkol District. Private boundaries and telemetry are excluded.",
  ),
  crops: t(
    "Пшеница, ячмень и овёс для оптовых поставок. Укажите класс зерна, влажность, объём и желаемый месяц отгрузки.",
    "Бидай, арпа және сұлы. Астық класын, ылғалдылығын, көлемін және жеткізу айын көрсетіңіз.",
    "Wheat, barley and oats for wholesale. Specify grade, moisture, quantity and dispatch month.",
  ),
  livestock: t(
    "Для подбора скота укажите породу, возраст, живой вес и число голов. Ветеринарные документы согласуются отдельно.",
    "Тұқымды, жасты, салмақты және мал санын көрсетіңіз. Ветеринарлық құжаттар бөлек келісіледі.",
    "Specify breed, age, live weight and number of animals. Veterinary documentation is agreed separately.",
  ),
  machinery: t(
    "Для обсуждения полевых работ укажите операцию, площадь, район и сроки. Доступность техники требует подтверждения.",
    "Жұмыс түрін, аумақты, ауданды және мерзімді көрсетіңіз. Техниканың қолжетімділігі расталуы тиіс.",
    "For field work, specify task, area, district and dates. Machinery availability requires confirmation.",
  ),
  production: t(
    "Очистка, сушка и хранение зерна зависят от исходной влажности и засорённости. Приложите показатели партии в тексте заявки.",
    "Тазалау, кептіру және сақтау ылғал мен қоспаларға байланысты. Партия көрсеткіштерін жазыңыз.",
    "Cleaning, drying and storage depend on moisture and impurities. Include batch specifications in your request.",
  ),
  investments: t(
    "Предложите проект, укажите объём финансирования и горизонт планирования. Проверьте сценарии в калькуляторе. Доходность не гарантируется.",
    "Жобаны, қаржыландыру көлемін және мерзімін көрсетіңіз. Кіріске кепілдік берілмейді.",
    "Describe your project, funding and time horizon. Returns are not guaranteed.",
  ),
  partnership: t(
    "Обсудим закупку продукции, поставку ресурсов или совместный проект. Расскажите о компании, объёмах и географии работы.",
    "Өнім сатып алу, жеткізу немесе бірлескен жобаны талқылайық. Компанияңыз, көлем және өңір туралы жазыңыз.",
    "Discuss procurement, supply or a joint venture. Tell us about your company, volumes and regions.",
  ),
  logistics: t(
    "Сравните самовывоз и доставку. Для расчёта ставки укажите маршрут, массу груза, упаковку и дату погрузки.",
    "Маршрутты, салмақты, қаптаманы және тиеу күнін көрсетіңіз.",
    "Compare collection and delivery. Provide route, weight, packaging and loading date.",
  ),
  export: t(
    "Для международного запроса нужны страна назначения, базис поставки, требования к качеству и перечень документов.",
    "Межелі елді, жеткізу шарттарын, сапа талаптарын және құжаттарды көрсетіңіз.",
    "Include destination country, trade terms, quality requirements and documentation.",
  ),
  technology: t(
    "От подготовки почвы до отгрузки зерна. Изучите этапы производственного цикла.",
    "Топырақты дайындаудан астық жөнелтуге дейінгі кезеңдер.",
    "Explore the stages from soil preparation to grain dispatch.",
  ),
  ecology: t(
    "Предложения по севообороту, сохранению влаги и снижению эрозии можно направить через форму. Подтверждённые показатели пока не опубликованы.",
    "Ауыспалы егіс, ылғал сақтау және эрозияны азайту туралы ұсыныстарды жіберіңіз.",
    "Submit ideas for crop rotation, moisture retention and erosion control. Verified metrics are unpublished.",
  ),
  news:
    site.news ||
    t(
      "Публикаций пока нет. Запросите информацию о ближайших отгрузках через форму.",
      "Әзірге жаңалық жоқ. Жеткізу жайлы сұраңыз.",
      "No announcements yet. Ask about upcoming shipments.",
    ),
  career: t(
    "Открытые вакансии пока не опубликованы. Укажите специальность, опыт и удобный способ связи.",
    "Бос орындар жарияланбаған. Мамандығыңызды, тәжірибеңізді және байланыс жолын көрсетіңіз.",
    "No vacancies posted. Send your specialty, experience and contact method.",
  ),
  privacy: t("Демонстрационный сайт. Заявки не передаются. Избранное и расчёты сохраняются в вашем браузере. Не вводите персональные данные.","Өтінімдер жіберілмейді. Жеке деректерді енгізбеңіз.","Requests are not sent. Do not enter personal data. Favorites and calculations are saved in your browser."),

};
function body() {
  if (page === "home") return home();
  if (hub.pages[page]) return hub.pages[page]();
  const heading = `<section class="heading">${link("home", "AGRO Intelligence")} / ${title(page)}<h1>${title(page)}</h1></section>`;
  const special = {
    catalog,
    cart,
    account: () => hub.dash() + account(),
    admin: () => hub.dash() + account(),
    contacts: contact,
    directions: () =>
      `<section class="directory">${atlas()}${["export", "technology", "ecology", "partnership", "investments"].map(preview).join("")}</section>`,
    calculators: () => '<section id="calc"></section>',
    analytics: () =>
      '<section id="analytics"></section>' +
      hub.marketStats() +
      preview("calculators"),
  };
  if (special[page]) return heading + special[page]();
  const crumb = link("home", "AGRO Intelligence") + " / " + title(page);
  const desc = esc((page === "about" && site.about) || descriptions[page]);
  const action = ["investments", "logistics", "machinery"].includes(page)
    ? "calculators"
    : "catalog";
  if (
    [
      "crops",
      "livestock",
      "production",
      "technology",
      "about",
      "land",
      "machinery",
      "ecology",
    ].includes(page)
  )
    return (
      `<section class="cover" style="--image:url('${pic(page)}')"><small>${crumb}</small><h1>${title(page)}</h1></section><section class="brief"><p>${desc}</p><div class="row">${link(action, title(action) + icon("arrow"), "btn")}<a class="under" href="#contact">${send}${icon("scroll")}</a></div></section>` +
      (page === "land" ? mapBlock : "") +
      (page === "technology" ? '<section id="cycle"></section>' : "") +
      contact(title(page) + " — ")
    );
  if (
    ["partnership", "investments", "logistics", "export", "career"].includes(
      page,
    )
  )
    return (
      `<section class="business"><div><small>${crumb}</small><h1>${title(page)}</h1><p>${desc}</p><div class="row"><a class="btn" href="#contact">${send}${icon("scroll")}</a>${link(action, title(action) + icon("up"), "under")}</div></div><img src="${pic(page)}" alt=""></section>` +
      contact(title(page) + " — ")
    );
  return (
    heading +
    `<section class="split"><img src="${pic(page)}" alt=""><div><p>${esc((page === "about" && site.about) || descriptions[page])}</p>${link(["investments", "logistics", "machinery"].includes(page) ? "calculators" : "catalog", (["investments", "logistics", "machinery"].includes(page) ? title("calculators") : title("catalog")) + icon("arrow"), "btn")}</div></section>` +
    (page === "land" ? mapBlock : "") +
    (page === "technology" ? '<section id="cycle"></section>' : "") +
    contact(title(page) + " — ")
  );
}
const hub = await platform({
  page,
  l: lang,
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
  dialog: () => dialog,
  modal: (html) => modal(html),
});
document.body.dataset.page = page;
document.body.innerHTML =
  nav +
  `<main>${body()}</main>` +
  footer +
  `<button id="chat" data-do="chat" aria-label="AGRO AI">${icon("chat")}</button><dialog><button class="round close" data-do="close" aria-label="Close">${icon("close")}</button><div id="modal"></div></dialog><div class="dock">${["market", "sell", "account"].map((k) => link(k)).join("")}</div>`;

const dialog = $("dialog"),
  modal = (html) => {
    $("#modal").innerHTML = html;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
const watch = new IntersectionObserver(
  (entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.src = target.dataset.later;
        watch.unobserve(target);
      }
    }),
  { rootMargin: "400px" },
);
const deferImages = () =>
  $$("img[data-later]:not([src])").forEach((x) => watch.observe(x));
deferImages();
function refresh() {
  filter();
  if (page === "home") $(".grid").outerHTML = cards(products.slice(0, 3));
  deferImages();
}
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-do]"),
    [a, v] = el?.dataset.do.split(":") || [],
    i = +v;
  if (a !== "lang") $("#languages").hidden = true;
  if (a !== "menu") $("#menu").hidden = true;
  if (!el) return;
  if (a === "layout") layout(i);
  if (a === "clear") {
    $("#query").value = "";
    $("#group").value = $("#sort").value = "0";
    only = false;
    $('[data-do="favorites"]').classList.remove("on");
    filter();
    $("#query").focus();
  }
  if (a === "menu") $("#menu").hidden = !$("#menu").hidden;
  if (a === "lang") $("#languages").hidden = !$("#languages").hidden;
  if (a === "close") dialog.close();
  if (a === "print") window.print();
  if (a === "details") modal(detail(products[i]));
  if (a === "request")
    modal(
      "<h2>" +
        products[i].name +
        "</h2><small>" +
        demo +
        "</small>" +
        lead(products[i].name + " — "),
    );
  if (a === "repeat")
    modal(
      lead(JSON.parse(state.leads.find((l) => l.id === i).payload).message),
    );
  if (a === "add") {
    if (!basket.some((b) => b.i === i)) basket.push({ i, q: products[i].min });
    save("basket", basket);
    refresh();
    $("#bag").textContent = basket.length;
    modal(
      `<h2>${title("cart")}</h2>${basket.map((b) => `<p>${products[b.i].name} · ${b.q} ${products[b.i].unit}</p>`).join("")}${link("cart", send + icon("arrow"), "btn")}${btn(title("catalog"), "close", "btn outline")}`,
    );
  }
  if (a === "remove") {
    save(
      "basket",
      basket.filter((b) => b.i !== i),
    );
    location.reload();
  }
  if (a === "fav" || a === "compare") {
    let list = a === "fav" ? fav : compare;
    list.includes(i) ? list.splice(list.indexOf(i), 1) : list.push(i);
    save(a, list);
    refresh();
  }
  if (a === "favorites") {
    only = !only;
    el.classList.toggle("on", only);
    filter();
  }
  if (a === "comparison")
    modal(
      (compare.length
        ? `<h2>${t("Сравнение", "Салыстыру", "Compare")}</h2><small>${demo}</small>`
        : "") +
        compare
          .map((i) => {
            let p = products[i];
            return `<div class="line"><b>${p.name}</b> · ${price(p)}<p>Min ${p.min} ${p.unit} · Max ${p.stock || ask} ${p.unit}</p>${esc(p.description)}</div>`;
          })
          .join("") ||
        t(
          "Выберите товары для сравнения",
          "Өнімдерді таңдаңыз",
          "Select products to compare",
        ),
    );
  if (a === "auth") $("#auth").innerHTML = auth(i);
  if (a === "logout") {
    await post("logout", {});
    location.reload();
  }
  if (a === "chat") {
    return hub.assist();
  }
});
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (e.target.hasAttribute("data-hub")) return;
  const f = e.target,
    b = Object.fromEntries(new FormData(f)),
    out = f.querySelector("output");
  if (!out) return;
  const submit = f.querySelector("button");
  submit.disabled = true;
  try {
    if (f.id === "lead" || f.id === "investLead") {
      if (f.dataset.order === "true") b.message = orderText + "\n" + b.message;
      const r = await post("lead", b);
      if (f.dataset.order === "true") {
        save("basket", []);
        $("#bag").textContent = "";
        $("#items").inert = true;
        $("#items").oninput = null;
      }
      f.innerHTML = `<h3>${t("Заявка сохранена", "Өтінім сақталды", "Request saved")} № ${r.id}</h3><p>${state.crm ? t("В очереди CRM", "CRM кезегінде", "Queued for CRM") : t("Только на этом сервере. CRM не подключена.", "Тек осы серверде. CRM қосылмаған.", "On this server only. CRM disconnected.")}</p>${link("catalog", title("catalog"), "btn")}`;
      return;
    }
    if (f.id === "settings")
      await post("site", {
        contacts: b.contacts,
        news: b.news,
        about: b.about,
        metrics: metricNames.map((_, i) =>
          b["metric" + i] === "" ? null : +b["metric" + i],
        ),
        products: products.map(({ i }) => ({
          price: +b["price" + i],
          min: +b["min" + i],
          stock: +b["stock" + i],
          description: b["desc" + i],
        })),
      });
    else if (f.dataset.id)
      await post("status", {
        id: +f.dataset.id,
        status: +b.status,
        note: b.note,
      });
    else await post(f.id, b);
    location.reload();
  } catch (err) {
    out.textContent = err.message;
    submit.disabled = false;
  }
});
function scroll() {
  $("header").classList.toggle("solid", scrollY > 40 || page !== "home");
}
scroll();
addEventListener("scroll", scroll, { passive: true });
hub.start();
if (page === "home")
  import("./film.js").then((m) => m.start({ t, $, $$, icon }));
function layout(i) {
  $("#listing").classList.toggle("compact", !!i);
  $$(".layout").forEach((x, j) =>
    x.setAttribute("aria-pressed", String(i === j)),
  );
  save("view", i);
}
if (page === "catalog") {
  layout(+read("view") || 0);
  $$(".filters input,.filters select").forEach((x) => (x.oninput = filter));
  filter();
}
if (page === "cart" && basket.length) {
  $("#items").oninput = totals;
  totals();
}
if ($("#map") || $("#calc") || $("#analytics") || $("#cycle"))
  import("./tools.js").then((m) =>
    m.start({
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
    }),
  );


if (state.offline)
  document
    .querySelector("main")
    .insertAdjacentHTML(
      "afterbegin",
      '<div class="offline">' +
        t(
          "Нет связи с сервером · показаны примеры. Отправка заявок недоступна.",
          "Сервермен байланыс жоқ · мысалдар көрсетілген.",
          "Offline · showing sample data. Requests unavailable.",
        ) +
        "</div>",
    );
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observe = new IntersectionObserver((rows) =>
    rows.forEach((r) => {
      if (!r.isIntersecting) return;
      observe.unobserve(r.target);
      const start = performance.now();
      function frame(now) {
        const f = Math.min(1, Math.max(0, (now - start) / 950));
        r.target.textContent = fmt(
          +r.target.dataset.metric * (1 - (1 - f) ** 3),
        );
        if (f < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }),
  );
  $$("[data-metric]").forEach((x) => observe.observe(x));
}

const current = $$("nav a, .dock a, #menu a").filter(
  (a) => a.pathname === url(page),
);
current.forEach((a) => a.setAttribute("aria-current", "page"));
for (const id of ["menu", "lang"]) {
  const panel = $(id === "menu" ? "#menu" : "#languages");
  const toggles = $$('[data-do="' + id + '"]');
  const update = () =>
    toggles.forEach((x) => {
      x.setAttribute("aria-expanded", String(!panel.hidden));
      x.setAttribute("aria-controls", panel.id);
    });
  update();
  new MutationObserver(update).observe(panel, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      toggles.find((x) => x.offsetWidth)?.focus();
    }
  });
}
