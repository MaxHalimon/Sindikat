// ВСІ ВХІДНІ ЧИСЛА ПРОЄКТУ ЖИВУТЬ ТУТ.
// Змініть значення, і KPI в hero, окупність, фінмодель та приклади в моделях співпраці перерахуються самі.
export const inputs = {
  posts: 3,          // кількість постів (підйомників)
  launchDays: 60,    // тривалість запуску, днів (помісячний план у pitchData.roadmap: тижні 1–8)

  finance: {
    capacityRevenue: 150000, // валовий дохід при 100% завантаженні, PLN/міс
    otherFixed: 17500,       // інші постійні витрати без оренди: ZUS, комунальні, ПЗ, бухгалтер, страхування тощо, PLN/міс
    variableShare: 0.3185,   // частка змінних витрат у виручці (запчастини, витратники тощо)
    base: [35, 50, 60, 70, 75, 75, 75, 75, 75, 75, 75, 75], // завантаження по місяцях, %, базовий сценарій
    safe: [25, 35, 45, 50, 55, 60, 60, 60, 60, 60, 60, 60], // консервативний сценарій
  },

  storage: { racks: 8, bins: 2, benches: 2 }, // склад: кількість стелажів, наборів лотків і верстаків-стелажів

  premises: {
    rent: 10400,        // оренда, PLN/міс: погоджено. Зал 200 м², опалюваний, з побутовими приміщеннями й паркінгом, Ясень, Картуська 377 (Otodom, 05.12.2026)
    depositMonths: 2,   // застава, кількість місяців оренди
    minArea: 150,       // мінімальна площа, м² (оцінка: 3 пости + кабінет, роздягальня, місце для їжі, санвузол)
    ceiling: '4,2',     // мінімальна висота стелі, м
  },

  price: {
    exhaustUnit: 2500, // витяжка вихлопних газів: комплект на 1 пост, OLX, нове, з ПДВ
    // монтаж 2-стійкового підйомника, за 1 шт: середнє з 4 пропозицій: 950 (OLX, Краків), 1 100 (Wollers, нетто), 1 400 (Techwar, нетто), 1 700 (Elkur, брутто)
    liftUnit: 6890, liftInstallUnit: 1288, udtLift: 1137, udtVessel: 676, pneumatics: 4300, // Bestlift 240 EXPERT 230V APS (Otomoto); UDT: на підйомник 400 (документи, Wollers) + 737 (огляд), на ресивер 400 + 276
    scanner: 2000,   // Launch X431 PRO ELITE, 1 999,99 zł (Otomoto, Interface24.pl)
    tyreSet: 16500,  // Kupczyk KM-24A Runflat + KW-900LHB, комплект (Sprzedajemy.pl)
    oilDrain: 2557,  // Bahco 90 л, гравітаційний + вакуумний, 2 556,61 zł (Wasserman)
    acStation: 13900, // Kupczyk AC-DUAL, R134a + R1234yf (Sprzedajemy.pl)
    toolsUnit: 6305, compressor: 3000, // візок KS Tools ECOline 897.7598 (598 предметів), 6 304,77 zł за пост (Kaufland); компресор Czemar NuAir 100 л
    rackUnit: 283, binUnit: 419, benchUnit: 256, // стелаж 200×100×60 (Kaufland), набір із 30 лотків, стелаж-верстак Humberg HR-855
    stock: 20000, marketing: 9000, legal: 5000, reserve: 10000, // запуск
  },

  models: {
    sweat: { before: 85, after: 50 },                          // частка власника до та після окупності, %
    earnin: { stake: 40, monthsMin: 7, monthsMax: 8 },         // викуп частки, %, строк у місяцях
    commission: { bonus: 30 },                                 // бонус керуючого від чистого прибутку, %
    hired: { net: 9500, gross: 13450, employerRate: 0.2048, kpi: 10 }, // нетто, брутто (орієнтовно), внески роботодавця, KPI %
  },
}

const p = inputs.price
const n = inputs.posts

// Кошторис: назви можуть містити токени {{...}}, що підставляються в calc.js
export const capexTabs = [
  { id: 'premises', label: 'Приміщення та адаптація', image: { src: '/images/work-sprinter.jpg', pos: '50% 10%' }, items: [
    { name: 'Застава за оренду: {{depositMonths}} міс. × {{rent}} (зал 200 м², Ясень, Картуська 377)', price: inputs.premises.rent * inputs.premises.depositMonths, linkText: 'Переглянути оголошення на Otodom', url: 'https://www.otodom.pl/pl/oferta/hala-200-m-gdansk-jasien-ogrzewana-z-socjalem-i-parkingiem-ID4E4sh' },
    { name: 'Витяжка вихлопних газів: {{posts}} × {{exhaustUnit}} (комплект на пост: вентилятор, шланг 5 м, наконечник)', price: n * p.exhaustUnit, linkText: 'Переглянути оголошення на OLX', url: 'https://www.olx.pl/d/oferta/odciag-spalin-samochodowych-odsysacz-z-wezem-5m-CID628-ID12bUBM.html' },
  ]},
  { id: 'lifts', label: 'Підйомники та UDT', image: { src: '/images/work-yellow.jpg', pos: '30% 45%' }, items: [
    { name: 'Підйомники Bestlift 240 EXPERT 230 В, 4 т: {{posts}} × {{liftUnit}}', price: n * p.liftUnit, linkText: 'Переглянути модель підйомника', url: 'https://www.otomoto.pl/czesci/oferta/bestlift-240-expert-230v-aps-podnosnik-2-kolumnowy-elektrohydrauliczny-4t-ID6IdFg2.html' },
    { name: 'Монтаж та анкерування: {{posts}} × {{liftInstallUnit}} (середнє за 4 пропозиціями)', price: n * p.liftInstallUnit, linkText: 'Переглянути ціну на Techwar', url: 'https://techwar.pl/product-pol-439-Usluga-montazu-podnosnika-dwukolumnowego-TQM-01-Montaz-podnosnika-dwukolumnowego.html' },
    { name: 'Допуск UDT: {{liftsText}} × {{udtLift}} + ресивер компресора {{udtVessel}} (документи й огляд)', price: n * p.udtLift + p.udtVessel, linkText: 'Таблиця оплат UDT', url: 'https://www.udt.gov.pl/baza-wiedzy/tabela-oplat' },
    { name: 'Пневмолінія до постів (верх діапазону 1 800–4 300 zł для зали такого розміру)', price: p.pneumatics, linkText: 'Переглянути ціни комплектуючих (Airpress)', url: 'https://airpress.pl/instalacje-sprezonego-powietrza' },
  ]},
  { id: 'diag', label: 'Діагностика та обладнання', image: { src: '/images/work-sprinter.jpg', pos: '92% 75%' }, items: [
    { name: 'Діагностичний сканер Launch X431 PRO ELITE', price: p.scanner, linkText: 'Переглянути оголошення на Otomoto', url: 'https://www.otomoto.pl/czesci/oferta/launch-x431-pro-elite-interfejs-diagnostyczny-obd2-ID6GHk14.html' },
    { name: 'Шиномонтажний станок і балансир, комплект Kupczyk KM-24A Runflat + KW-900LHB', price: p.tyreSet, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/montazownica-km-24a-wywazarka-kw-900lhb-ramie-kr-a3-kupczyk-warka-4-6bea9f-nr71663297' },
    { name: 'Зливальник-відсмоктувач оливи 90 л, Bahco (гравітаційний + вакуумний)', price: p.oilDrain, linkText: 'Переглянути у магазині', url: 'https://www.wasserman.eu/pl/p/zlewarka-do-oleju-grawitacyjna-z-mechanizmem-ssacym-90-l-bahco-1647483' },
    { name: 'Станція обслуговування кондиціонерів Kupczyk AC-DUAL (R134a + R1234yf)', price: p.acStation, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/stacja-klimatyzacji-dual-gas-r134a-r1234yf-kupczyk-warka-4-6bea9f-nr71680478' },
  ]},
  { id: 'launch', label: 'Інструмент, склад та запуск', image: { src: '/images/hero.jpg', pos: '42% 35%' }, items: [
    { name: 'Візок з інструментом KS Tools ECOline, 598 предметів: {{posts}} × {{toolsUnit}}', price: n * p.toolsUnit, linkText: 'Переглянути на Kaufland (арт. 897.7598)', url: 'https://www.kaufland.pl/product/404428011/' },
    { name: 'Компресор з ресивером від 100 л (400 В, 10 бар)', price: p.compressor, linkText: 'Переглянути компресор на Czemar', url: 'https://sklep.czemar.pl/en/products/kompresor-olejowy-100l-10bar-2-2kw-400v-330l-min-nuair' },
    { name: 'Склад: {{racks}} стелажів × {{rackUnit}}, {{bins}} набори лотків × {{binUnit}}, {{benches}} верстаки-стелажі × {{benchUnit}}', price: inputs.storage.racks * p.rackUnit + inputs.storage.bins * p.binUnit + inputs.storage.benches * p.benchUnit, linkText: 'Переглянути стелаж на Kaufland', url: 'https://www.kaufland.pl/product/549507243/' },
    { name: 'Стартовий запас запчастин і витратників', price: p.stock, linkText: 'Inter Cars', url: 'https://intercars.pl/' },
    { name: 'Вивіска та маркетинг', price: p.marketing, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-reklama-szyld/' },
    { name: 'Реєстрація Sp. z o.o. та юристи', price: p.legal, linkText: 'Реєстр KRS', url: 'https://ekrs.ms.gov.pl/' },
    { name: 'Оборотний резерв на 1 місяць', price: p.reserve },
  ]},
]
