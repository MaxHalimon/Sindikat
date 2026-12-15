// ВАРІАНТ «ГОТОВЕ СТО В ОРЕНДУ»: ті самі припущення, що в основному варіанті (виручка, зарплати, маржа, завантаження),
// але обладнання вже є в орендованому СТО: платимо оренду, комунальні й знос інструменту.
import { inputs, capexTabs } from './inputs.js'

const tk = structuredClone(inputs)
tk.premises = { ...tk.premises, rent: 15000, prepMonths: 0.5 } // ПРИПУЩЕННЯ: готове СТО в оренду за 15 000 zł на місяць разом із комунальними, вивозом сміття тощо; передача й підготовка ≈ 2 тижні
tk.finance.utilities = 0 // комунальні вже входять у ціну оренди (15 000 zł все разом)

const p = inputs.price
const n = inputs.posts
// Вартість обладнання й інструменту, який зношується в орендованому СТО (за цінами власного кошторису)
const equipmentValue = n * p.liftUnit + p.scanner + p.tyreSet + p.oilDrain + p.acStation + n * p.toolsUnit + p.extraTools + p.compressor + n * p.exhaustUnit + p.ventilation
tk.finance.equipmentValue = equipmentValue
tk.finance.wear = 500 // знос, злам і втрата інструменту, zł/міс (за вашим рішенням)
export const turnkeyInputs = tk

const search = 'https://www.otodom.pl/pl/wyniki/wynajem/haleimagazyny/pomorskie/gdansk' // загальний пошук залів і майстерень в оренду в Гданську
const office = capexTabs.find((t) => t.id === 'office')
const launchItems = capexTabs.find((t) => t.id === 'launch').items
const pick = (text) => launchItems.find((i) => i.name.includes(text))

// Кошторис готового СТО: застава, оренда на передачу, допуск UDT, юридичне, авто, банер, запас оливи, кабінет і побут
export const turnkeyTabs = [
  { id: 'premises', label: 'Оренда та застава', image: { src: '/images/work-sprinter.jpg', pos: '50% 10%' }, items: [
    { name: 'Застава за оренду: {{depositMonths}} міс. × {{rent}} (готове СТО, оренда разом із комунальними)', price: tk.premises.rent * tk.premises.depositMonths, linkText: 'Шукати готові СТО в оренду на Otodom', url: search },
    { name: 'Оренда за період передачі й підготовки до відкриття: {{prepMonths}} міс. × {{rent}}', price: tk.premises.rent * tk.premises.prepMonths, linkText: 'Шукати готові СТО в оренду на Otodom', url: search },
  ]},
  { id: 'docs', label: 'Допуск та юридичне', image: { src: '/images/work-yellow.jpg', pos: '30% 45%' }, items: [
    { name: 'Допуск UDT: переоформлення {{liftsText}} і ресивера компресора на нового користувача (документи й огляд)', price: n * p.udtLift + p.udtVessel, linkText: 'Таблиця оплат UDT', url: 'https://www.udt.gov.pl/baza-wiedzy/tabela-oplat' },
    pick('Реєстрація Sp. z o.o.'),
  ]},
  { id: 'launch', label: 'Запуск', image: { src: '/images/hero.jpg', pos: '42% 35%' }, items: [
    pick('Службове авто'),
    pick('Вивіска-банер'),
    pick('Стартовий запас'),
  ]},
  office,
]
