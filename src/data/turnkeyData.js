// Дані сторінки «Готове СТО в оренду». Числа рахуються з turnkeyInputs.js тією самою формулою, що й в основному варіанті.
import { turnkeyInputs, turnkeyTabs } from './turnkeyInputs.js'
import { createCalc, tabTotal, fmt, peakDeficit } from './calc.js'
import { rawParts } from './pitchData.js'

const calc = createCalc(turnkeyInputs, turnkeyTabs)
const search = 'https://www.otodom.pl/pl/wyniki/wynajem/haleimagazyny/pomorskie/gdansk'

const raw = {
  author: rawParts.author,
  brand: rawParts.brand,
  nav: [
    { href: '#facility', label: 'Об’єкт' },
    { href: '#capex', label: 'Кошторис' },
    { href: '#compare', label: 'Порівняння' },
    { href: '#finance', label: 'Фінансова модель' },
    { href: '#models', label: 'Співпраця' },
    { href: '#roadmap', label: 'План запуску' },
  ],
  hero: {
    title: 'Готове СТО в оренду: старт за кілька тижнів і без закупівлі обладнання',
    text: 'Це той самий бізнес-план, але замість обладнання з нуля ми беремо в оренду діючий автосервіс у густонаселеному районі Гданська. Витрати: оренда з комунальними та природний знос інструменту. Розрахунок будується на припущенні про ціну оренди, а решта цін з відкритих джерел, і все перераховується автоматично.',
    kpis: [
      { value: '{{investment}} PLN', label: 'Стартові вкладення' },
      { value: '{{baseBEText}}', label: 'Повна окупність' },
      { value: '~{{netR}} PLN/міс', label: 'Чистий прибуток' },
      { value: '{{postsText}}', label: 'Формат старту' },
    ],
  },
  synergy: {
    title: 'Чому цей варіант варто розглянути',
    items: [
      { icon: 'timer', title: 'Старт за тижні', text: 'Підйомники, компресор, діагностика й приміщення вже готові, тому відкриття займає близько 4 тижнів замість 60 днів.' },
      { icon: 'percent', title: 'Вкладень значно менше', text: 'Ми не купуємо й не монтуємо обладнання, а платимо лише оренду, комунальні й природний знос інструменту.' },
      { icon: 'shield', title: 'Простіший вихід', text: 'Якщо щось піде не так, немає обладнання, яке треба продавати: договір оренди й повернення застави.' },
      { icon: 'megaphone', title: 'Без витрат на рекламу', text: 'Нова точка долучається до бренду SINDIKAT, у якого вже побудована сильна реклама в соціальних мережах. Бренд повідомляє про відкриття, додає контакти й адресу.' },
    ],
  },
  facility: {
    title: 'Готове СТО в оренду: ситуація на ринку',
    intro: 'Готових до роботи автосервісів в оренду в Гданську зараз практично не пропонують: на сайтах нерухомості знайти їх не вдалося. Імовірно, це свідчить про те, що такий формат користується попитом, а об’єкти швидко розходяться. Тож ринок варто моніторити, і коли з’явиться підходящий варіант, ми підставимо його ціну й умови в розрахунок.',
    basis: {
      label: 'Припущення розрахунку',
      title: 'Оренда 15 000 zł на місяць з усіма платежами',
      text: 'Поки конкретного об’єкта немає, розрахунок будується на припущенні, що готове СТО можна орендувати за 15 000 zł на місяць разом із комунальними, вивозом сміття й іншими платежами. Для орієнтиру: порожній зал 200 м² без обладнання в Ясені коштує 10 400 zł без комунальних. Фактичну ціну підставимо, щойно знайдемо об’єкт.',
      linkText: 'Шукати готові СТО в оренду на Otodom',
      url: search,
    },
    costsTitle: 'Щомісячні витрати на об’єкт',
    costs: [
      { label: 'Оренда разом із комунальними, вивозом сміття тощо', value: '{{rent}} zł' },
      { label: 'Знос, злам і втрата інструменту', value: '{{wear}} zł' },
    ],
    checklistTitle: 'Що перевіряємо, коли знайдемо об’єкт',
    checklist: [
      'Є щонайменше 3 робочі підйомники з чинними рішеннями UDT (або їх можна переоформити на нас)',
      'Є компресор із пневмолінією, вентиляція та витяжка вихлопних газів',
      'Діагностика, шиномонтаж і станція кондиціонерів перелічені в акті приймання обладнання',
      'Висота стелі від {{ceiling}} м, 3 фази, освітлення, кабінет і побутові приміщення',
      'Договір оренди від {{depositMonths}} місяців застави, умови розірвання, хто відповідає за ремонт обладнання',
    ],
    note: 'Ціна оренди це припущення, а не конкретне оголошення. На знос, злам і втрату інструменту закладено {{wear}} zł на місяць.',
  },
  capex: {
    total: calc.capexTotal,
    note: rawParts.capexNote,
    tabs: turnkeyTabs.map((t) => ({ ...t, total: tabTotal(t) })),
  },
  finance: {
    investment: calc.capexTotal,
    how: rawParts.financeHow,
    sens: { loads: turnkeyInputs.finance.sensLoads, rates: turnkeyInputs.finance.sensRates, baseLoad: turnkeyInputs.finance.basePlateau, safeLoad: turnkeyInputs.finance.safePlateau, rate: turnkeyInputs.finance.laborRate },
    scenarios: [
      { id: 'base', label: 'Базовий ({{basePlateau}}% завантаження — окупність {{baseBE}} міс.)', load: turnkeyInputs.finance.base },
      { id: 'safe', label: 'Консервативний ({{safePlateau}}% завантаження — окупність {{safeBE}} міс.)', load: turnkeyInputs.finance.safe },
    ],
  },
  models: rawParts.models,
  team: rawParts.team,
  roadmapTitle: 'План запуску: близько 4 тижнів до відкриття',
  roadmap: [
    { weeks: 'Тиждень 1', title: 'Пошук і погодження об’єкта', text: 'Моніторинг оголошень, огляд готових СТО, перевірка обладнання за списком, домовленість про умови оренди.' },
    { weeks: 'Тиждень 2', title: 'Документи', text: 'Реєстрація Sp. z o.o., договір оренди, акт приймання обладнання, переоформлення UDT.' },
    { weeks: 'Тиждень 3', title: 'Команда й запас', text: 'Найм механіків і прийомщика-запчастиста, стартовий запас оливи, банер, кабінет і зона клієнтів.' },
    { weeks: 'Тиждень 4', title: 'Відкриття', text: 'Пробні замовлення, оголошення від бренду SINDIKAT про відкриття точки, перші клієнти.' },
  ],
  next: rawParts.next,
  contacts: rawParts.contacts,
}

export const turnkeyData = { ...calc.fill(raw), calc: { simulate: calc.simulate, plateauNet: calc.plateauNet, fmt, peakDeficit }, summary: calc.summary }
