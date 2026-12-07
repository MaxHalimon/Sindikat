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

  premises: {
    rent: 10400,        // оренда, PLN/міс: погоджено. Зал 200 м², опалюваний, з побутовими приміщеннями й паркінгом, Ясень, Картуська 377 (Otodom, 05.12.2026)
    depositMonths: 2,   // застава, кількість місяців оренди
    minArea: 150,       // мінімальна площа, м² (оцінка: 3 пости + кабінет, роздягальня, місце для їжі, санвузол)
    ceiling: '4,2',     // мінімальна висота стелі, м
  },

  price: {
    ventilation: 8000, electrics: 8000, // приміщення (застава рахується з premises.rent)
    liftUnit: 11000, liftInstall: 3000, udtUnit: 2000, pneumatics: 3000,               // підйомники та UDT
    scanner: 12000, alignment: 14000, tyreEquip: 9000,                                 // діагностика
    tools: 18000, compressor: 3000, racks: 7000, stock: 20000, marketing: 9000, legal: 5000, reserve: 10000, // запуск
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
    { name: 'Застава за оренду: {{depositMonths}} міс. × {{rent}}', price: inputs.premises.rent * inputs.premises.depositMonths, linkText: 'Пошук приміщень 150–400 м² на Otodom', url: 'https://www.otodom.pl/pl/wyniki/wynajem/haleimagazyny/pomorskie/gdansk?areaMin=150&areaMax=400&by=PRICE&direction=DESC' },
    { name: 'Вентиляція та витяжка', price: p.ventilation, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-wentylacja-warsztat/' },
    { name: 'Електрика 3-фазна, освітлення', price: p.electrics, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-instalacja-elektryczna-warsztat/' },
  ]},
  { id: 'lifts', label: 'Підйомники та UDT', image: { src: '/images/work-yellow.jpg', pos: '30% 45%' }, items: [
    { name: 'Двостійкові підйомники 4 т: {{posts}} × {{liftUnit}}', price: n * p.liftUnit, linkText: 'Переглянути модель підйомника', url: 'https://www.olx.pl/oferty/q-podnosnik-2-kolumnowy-4t/' },
    { name: 'Монтаж та анкерування', price: p.liftInstall, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-montaz-podnosnikow/' },
    { name: 'Допуск UDT: {{liftsText}} і компресор ({{udtCount}} × {{udtUnit}})', price: (n + 1) * p.udtUnit, linkText: 'Сайт UDT', url: 'https://www.udt.gov.pl/' },
    { name: 'Пневмолінія до постів', price: p.pneumatics, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-instalacja-pneumatyczna/' },
  ]},
  { id: 'diag', label: 'Діагностика та обладнання', image: { src: '/images/work-sprinter.jpg', pos: '92% 75%' }, items: [
    { name: 'Мультимарковий діагностичний сканер', price: p.scanner, linkText: 'Переглянути модель', url: 'https://www.olx.pl/oferty/q-skaner-diagnostyczny-multimarkowy/' },
    { name: 'Стенд 3D-сходження', price: p.alignment, linkText: 'Переглянути модель', url: 'https://www.olx.pl/oferty/q-geometria-kol-3d/' },
    { name: 'Шиномонтажний станок і балансир', price: p.tyreEquip, linkText: 'Переглянути модель', url: 'https://www.olx.pl/oferty/q-wywazarka-montazownica/' },
  ]},
  { id: 'launch', label: 'Інструмент, склад та запуск', image: { src: '/images/hero.jpg', pos: '42% 35%' }, items: [
    { name: 'Інструмент для {{posts}} постів', price: p.tools, linkText: 'Переглянути комплекти', url: 'https://www.olx.pl/oferty/q-narzedzia-warsztatowe-zestaw/' },
    { name: 'Компресор з ресивером від 100 л (400 В, 10 бар)', price: p.compressor, linkText: 'Переглянути компресор на Czemar', url: 'https://sklep.czemar.pl/en/products/kompresor-olejowy-100l-10bar-2-2kw-400v-330l-min-nuair' },
    { name: 'Стелажі та складське обладнання', price: p.racks, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-regaly-magazynowe/' },
    { name: 'Стартовий запас запчастин і витратників', price: p.stock, linkText: 'Inter Cars', url: 'https://intercars.pl/' },
    { name: 'Вивіска та маркетинг', price: p.marketing, linkText: 'Переглянути пропозиції', url: 'https://www.olx.pl/oferty/q-reklama-szyld/' },
    { name: 'Реєстрація Sp. z o.o. та юристи', price: p.legal, linkText: 'Реєстр KRS', url: 'https://ekrs.ms.gov.pl/' },
    { name: 'Оборотний резерв на 1 місяць', price: p.reserve },
  ]},
]
