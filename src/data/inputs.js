// ВСІ ВХІДНІ ЧИСЛА ПРОЄКТУ ЖИВУТЬ ТУТ.
// Змініть значення, і KPI в hero, окупність, фінмодель та приклади в моделях співпраці перерахуються самі.
export const inputs = {
  posts: 3,          // кількість постів (підйомників)
  schedule: { weekdayHours: 10, saturdayHours: 6 }, // графік: пн–пт 8:00–18:00, сб 8:00–14:00
  launchDays: 60,    // тривалість запуску, днів (помісячний план у pitchData.roadmap: тижні 1–8)

  finance: {
    laborRate: 200,        // ціна нормо-години для клієнта, zł нетто: нижня межа діапазону 200–350 для незалежних сервісів у Гданську (2026); потребує вашого підтвердження
    mechanicHourly: 35,    // оплата механіка, zł нетто за годину, umowa zlecenie, більше нічого (відсоткова модель скасована)
    partsToLabor: 0.667,   // виручка від запчастин на 1 zł виручки від робіт (запчастини ≈ 40% загальної виручки; припущення)
    partsMargin: 0.30,     // середня маржа на запчастинах, проданих клієнтам: 30% від ціни продажу (за вашими словами; закупівля в постачальників зі знижкою)
    consumablesShare: 0.03,// витратники в роботах (рідини, ганчір'я, дрібне), частка від загальної виручки (оцінка)
    utilities: 2000,       // комунальні (опалення, вода, електроенергія): ≈ 10 zł/м² × 200 м² (орієнтир: експлуатаційні платежі ≈ 10 zł/м² в оголошеннях про оренду залів у Гданську)
    equipmentValue: 0,     // вартість обладнання й інструменту, що зношується (для готового СТО в оренду)
    wear: 500,             // знос, злам і втрата інструменту, zł/міс (за вашим рішенням, в обох варіантах)
    citRate: 0.09,         // податок на прибуток компанії (CIT): 9% для нової компанії й малого платника (дохід до 2 млн євро на рік); стандартна ставка 19%
    warrantyShare: 0.015,  // гарантійні переробки й претензії, частка виручки (оцінка)
    cardShare: 0.01,       // комісії за картки й онлайн-касу, частка виручки (оцінка)
    extraFixed: 2700,      // службове авто (пальне, OC, ремонт), відходи й BDO, страхування, ПЗ і каталоги, огляди й BHP, zł/міс (оцінка)
    sensLoads: [60, 70, 85, 95], // для таблиці чутливості
    sensRates: [150, 200, 250],  // ціна нормогодини в таблиці чутливості, zł
    otherFixed: 4000,      // інші постійні витрати без оренди, комунальних і зарплат: бухгалтер, ПЗ, інтернет, страхування, дрібне (оцінка)
    basePlateau: 85,       // базовий сценарій: завантаження на плато, % (погоджено)
    safePlateau: 70,       // консервативний сценарій: завантаження на плато, %
  },

  oil: { barrels: 2 }, // стартовий запас: бочки моторної оливи 60 л (решту запчастин замовляємо щодня під конкретні замовлення)
  staff: { lockers: 2, managerNet: 8000, partsNet: 6000, employerRate: 0.2048 }, // шафки; зарплати нетто керуючого й прийомщика-запчастиста; внески роботодавця
  storage: { racks: 8, bins: 2, benches: 2 }, // склад: кількість стелажів, наборів лотків і верстаків-стелажів

  premises: {
    rent: 10400,        // оренда, PLN/міс: погоджено. Зал 200 м², опалюваний, з побутовими приміщеннями й паркінгом, Ясень, Картуська 377 (Otodom, 05.12.2026)
    area: 200,          // площа залу, м²
    depositMonths: 2,   // застава, кількість місяців оренди
    prepMonths: 2,      // місяці підготовки (ремонт, монтаж, найм) до відкриття: оренда вже платиться, виручки ще немає
    minArea: 150,       // мінімальна площа, м² (оцінка: 3 пости + кабінет, роздягальня, місце для їжі, санвузол)
    ceiling: '4,2',     // мінімальна висота стелі, м
  },

  price: {
    ventilation: 3848, // загальна вентиляція: Soler&Palau Helix HCFB 4 920 м³/год, RS, 3 848,33 zł з ПДВ (3 128,72 без ПДВ)
    exhaustUnit: 2500, // витяжка вихлопних газів: комплект на 1 пост, OLX, нове, з ПДВ
    // монтаж 2-стійкового підйомника, за 1 шт: середнє з 4 пропозицій: 950 (OLX, Краків), 1 100 (Wollers, нетто), 1 400 (Techwar, нетто), 1 700 (Elkur, брутто)
    liftUnit: 6890, liftInstallUnit: 1288, udtLift: 1137, udtVessel: 676, pneumatics: 4300, // Bestlift 240 EXPERT 230V APS (Otomoto); UDT: на підйомник 400 (документи, Wollers) + 737 (огляд), на ресивер 400 + 276
    scanner: 2000,   // Launch X431 PRO ELITE, 1 999,99 zł (Otomoto, Interface24.pl)
    tyreSet: 16500,  // Kupczyk KM-24A Runflat + KW-900LHB, комплект (Sprzedajemy.pl)
    oilDrain: 2557,  // Bahco 90 л, гравітаційний + вакуумний, 2 556,61 zł (Wasserman)
    acStation: 13900, // Kupczyk AC-DUAL, R134a + R1234yf (Sprzedajemy.pl)
    car: 9999, // службове авто: VW Caddy 1.4 бензин+LPG 2005, ≈223 тис. км, Otomoto, 9 999 zł (трохи вище мінімуму ринку)
    extraTools: 12000, // додатковий інструмент і обладнання (орієнтовно): зварювання, динамометричні ключі, знімачі, спецінструмент BMW, домкрати й кран, мийка деталей, зарядні, пневмоінструмент; опорна ціна зварювального апарата Lincoln Electric Bester MIG 200-S 1 971 zł
    toolsUnit: 6305, compressor: 3000, // візок KS Tools ECOline 897.7598 (598 предметів), 6 304,77 zł за пост (Kaufland); компресор Czemar NuAir 100 л
    rackUnit: 283, binUnit: 419, benchUnit: 256, // стелаж 200×100×60 (Kaufland), набір із 30 лотків, стелаж-верстак Humberg HR-855
    fridge: 270, kettle: 50, dispenser: 270, sofa: 999, tv: 610, coffeeTable: 200, // холодильник Amica (вжив.), 2 чайники (вжив.), диспенсер води (новий, Kaufland), шкіряний диван (вжив.), TV Philips 43" 4K 550 + кронштейн ≈60 (оцінка), журнальний столик (вжив.)
    diningSet: 500, lockerUnit: 300, microwave: 150, coffee: 356, // побут: стіл+6 стільців (OLX), BHP-шафка двосекційна, мікрохвильовка, Krups Quattro Force (Allegro Lokalnie, Гданськ)
    oilBarrel: 3137, // бочка оливи 60 л Liqui Moly Top Tec 4600 5W-30 (BMW LL-04), від 3 137 zł (e-katalog)
    laptop: 1312, router: 100, deskChair: 400, // кабінет: ThinkPad L480 відновлений (refurbed.pl, 1 311,92 zł), вживаний мобільний роутер (ліміт 200), вживані стіл 300 + крісло 100
    banner: 1000, // банер 5×1 м: друк ≈200 (оцінка) + монтаж ≈800 (оцінка); реклама й соцмережі поза бюджетом
    legal: 5000, // запуск; оборотний резерв більше не стаття кошторису: пікова потреба в коштах рахується з дефіциту перших місяців
  },

  models: {
    sweat: { before: 85, after: 50 },                          // частка власника до та після окупності, %
    earnin: { stake: 30, bonusPct: 20 },                         // викуп частки, %; бонус керуючого, % від чистого прибутку
    commission: { bonus: 30 },                                 // бонус керуючого від чистого прибутку, %
    hired: { kpi: 10 }, // KPI %; ставка нетто береться з staff.managerNet (брутто й вартість роботодавця рахуються автоматично)
  },
}

// Стартовий запас оливи й витратників = змінні витрати першого місяця за базовим сценарієм
// Завантаження по місяцях (36 міс.): розгін до плато за незмінною формою, далі плато. Змінюйте лише basePlateau/safePlateau
const ramp = (plateau, shape) => [...shape.map((x) => Math.round(plateau * x)), ...Array(36 - shape.length).fill(plateau)]
inputs.finance.base = ramp(inputs.finance.basePlateau, [7 / 15, 2 / 3, 4 / 5, 14 / 15, 1])
inputs.finance.safe = ramp(inputs.finance.safePlateau, [5 / 12, 7 / 12, 3 / 4, 5 / 6, 11 / 12, 1])

// Виручка при 100% завантаженні: роботи (механіки × години × ставка) + запчастини
// Години роботи кожного підйомника на місяць за графіком (5 буднів + субота, 52 тижні / 12 місяців)
export const hoursPerMonth = Math.round((5 * inputs.schedule.weekdayHours + inputs.schedule.saturdayHours) * 52 / 12)
export const laborRate = inputs.finance.laborRate
export const laborAt100 = inputs.posts * hoursPerMonth * laborRate
export const revenueAt100 = laborAt100 * (1 + inputs.finance.partsToLabor)
const p = inputs.price
const n = inputs.posts

// Кошторис: назви можуть містити токени {{...}}, що підставляються в calc.js
export const capexTabs = [
  { id: 'premises', label: 'Приміщення та адаптація', image: { src: '/images/work-sprinter.jpg', pos: '50% 10%' }, items: [
    { name: 'Застава за оренду: {{depositMonths}} міс. × {{rent}} (зал 200 м², Ясень, Картуська 377)', price: inputs.premises.rent * inputs.premises.depositMonths, linkText: 'Переглянути оголошення на Otodom', url: 'https://www.otodom.pl/pl/oferta/hala-200-m-gdansk-jasien-ogrzewana-z-socjalem-i-parkingiem-ID4E4sh' },
    { name: 'Оренда за період підготовки до відкриття: {{prepMonths}} міс. × {{rent}}', price: inputs.premises.rent * inputs.premises.prepMonths, linkText: 'Переглянути оголошення на Otodom', url: 'https://www.otodom.pl/pl/oferta/hala-200-m-gdansk-jasien-ogrzewana-z-socjalem-i-parkingiem-ID4E4sh' },
    { name: 'Витяжка вихлопних газів: {{posts}} × {{exhaustUnit}} (комплект на пост: вентилятор, шланг 5 м, наконечник)', price: n * p.exhaustUnit, linkText: 'Переглянути оголошення на OLX', url: 'https://www.olx.pl/d/oferta/odciag-spalin-samochodowych-odsysacz-z-wezem-5m-CID628-ID12bUBM.html' },
    { name: 'Загальна вентиляція залу: вентилятор Soler&Palau Helix HCFB, 4 920 м³/год', price: p.ventilation, linkText: 'Переглянути товар у RS', url: 'https://pl.rs-online.com/web/p/wentylatory-wyciagowe/9232701' },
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
    { name: 'Додатковий інструмент і обладнання (орієнтовно): зварювання, динамометричні ключі, знімачі, спецінструмент BMW, домкрати й кран, мийка деталей, зарядні, пневмоінструмент', price: p.extraTools },
    { name: 'Компресор з ресивером від 100 л (400 В, 10 бар)', price: p.compressor, linkText: 'Переглянути компресор на Czemar', url: 'https://sklep.czemar.pl/en/products/kompresor-olejowy-100l-10bar-2-2kw-400v-330l-min-nuair' },
    { name: 'Службове авто для запчастин: VW Caddy 1.4 (бензин + LPG) 2005 року, ≈223 тис. км, вживаний', price: p.car, linkText: 'Переглянути оголошення на Otomoto', url: 'https://www.otomoto.pl/osobowe/oferta/volkswagen-caddy-ID6Ik3Sy.html' },
    { name: 'Склад: {{racks}} стелажів × {{rackUnit}}, {{bins}} набори лотків × {{binUnit}}, {{benches}} верстаки-стелажі × {{benchUnit}}', price: inputs.storage.racks * p.rackUnit + inputs.storage.bins * p.binUnit + inputs.storage.benches * p.benchUnit, linkText: 'Переглянути стелаж на Kaufland', url: 'https://www.kaufland.pl/product/549507243/' },
    { name: 'Стартовий запас: {{oilBarrels}} бочки моторної оливи 60 л × {{oilBarrel}} (решту запчастин замовляємо щодня під конкретні замовлення)', price: inputs.oil.barrels * p.oilBarrel, linkText: 'Порівняти ціни на оливу в бочках', url: 'https://e-katalog.pl/list/723/pr-11667/' },
    { name: 'Вивіска-банер 5 × 1 м (друк 450 г/м² із люверсами, монтаж на фасаді)', price: p.banner, linkText: 'Порахувати друк у конфігураторі Chroma', url: 'https://www.chroma.pl/en/banners' },
    { name: 'Реєстрація Sp. z o.o. у нотаріуса (≈1 000) та юристи на договір учасників і перевірку оренди (≈4 000, оцінка)', price: p.legal, linkText: 'Витрати на реєстрацію спілки (2026)', url: 'https://vivid.money/pl-pl/blog/zalozenie-spolki-z-oo/' },
  ]},
  { id: 'office', label: 'Офіс, побут і зона клієнтів', image: { src: '/images/work-yellow.jpg', pos: '70% 60%' }, items: [
    { name: 'Ноутбук Lenovo ThinkPad L480 (i5-8250U, 16 ГБ, SSD 256 ГБ), відновлений', price: p.laptop, linkText: 'Переглянути на Refurbed', url: 'https://www.refurbed.pl/en-pl/p/lenovo-thinkpad-l480-8250u-14/253611b/' },
    { name: 'Мобільний 4G-роутер із SIM, вживаний', price: p.router, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/elektronika/komputery-i-akcesoria/internet-i-komunikacja/temat/router+wifi+t+mobile' },
    { name: 'Стіл (300) і крісло (100) для прийомщика, вживані', price: p.deskChair, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/dom-i-ogrod/meble/biurka/temat/krzes%C5%82o+do+biurka' },
    { name: 'Стіл і 6 стільців для обіду, вживані', price: p.diningSet, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/temat/sto%C5%82y+i+krzes%C5%82a+do+jadalni+u%C5%BCywane' },
    { name: 'Шафки для переодягання: {{lockers}} двосекційні металеві BHP × {{lockerUnit}}, вживані', price: inputs.staff.lockers * p.lockerUnit, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/biznes-i-przemysl/temat/szafki+z+materia%C5%82u' },
    { name: 'Мікрохвильовка, вживана', price: p.microwave, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/dom-i-ogrod/agd/kuchenki-mikrofalowe/temat/sprzedam+u%C5%BCywane' },
    { name: 'Кавомашина автоматична з кавомолкою (Krups Quattro Force), вживана', price: p.coffee, linkText: 'Переглянути оголошення', url: 'https://allegrolokalnie.pl/oferty/agd-drobne/do-kuchni-67415/gdansk' },
    { name: 'Холодильник Amica FM104.4AA, вживаний', price: p.fridge, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/dom-i-ogrod/agd/lodowki-i-zamrazarki/temat/u%C5%BCywane+o' },
    { name: 'Чайники електричні (2 шт.), вживані', price: p.kettle, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/dom-i-ogrod/agd/lodowki-i-zamrazarki/temat/jak+przes%C5%82a%C4%87' },
    { name: 'Диспенсер води гарячої й холодної для бутлі 19 л, новий', price: p.dispenser, linkText: 'Переглянути у магазині', url: 'https://www.kaufland.pl/product/376278405/' },
    { name: 'Зона клієнтів: шкіряний диван 3-місний, вживаний', price: p.sofa, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/dom-i-ogrod/meble/sofy-i-kanapy/temat/sk%C3%B3ra+naturalna' },
    { name: 'Зона клієнтів: телевізор 43" 4K Smart (Philips, вживаний, 550) і настінний кронштейн (≈60, оцінка)', price: p.tv, linkText: 'Переглянути оголошення', url: 'https://sprzedajemy.pl/elektronika/tv-i-video/telewizory/temat/towar+u%C5%BCywany' },
    { name: 'Зона клієнтів: журнальний столик, вживаний', price: p.coffeeTable, linkText: 'Переглянути оголошення', url: 'https://www.olx.pl/dom-ogrod/meble/stoliki-kawowe-i-lawy/dzierzazno_23645/' },
  ]},
]
