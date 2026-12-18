// Усі похідні цифри рахуються тут з inputs.js. Нічого не вписуйте вручну.
import { inputs, capexTabs } from './inputs.js'

const NB = '\u00A0' // нерозривний пробіл, щоб числа не переносились
export const fmt = (n) => (n < 0 ? '−' : '') + String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, NB)
export const round100 = (n) => Math.round(n / 100) * 100

// Українська множина: plural(7, 'місяць', 'місяці', 'місяців')
export const plural = (n, one, few, many) => {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return many
  if (b === 1) return one
  if (b >= 2 && b <= 4) return few
  return many
}

// Найглибший накопичений дефіцит операційного прибутку (zł), який треба профінансувати до виходу в плюс
export const peakDeficit = (rows) => Math.max(0, -Math.min(0, ...rows.map((r) => r.cum)))

export const tabTotal = (tab) => tab.items.reduce((s, i) => s + i.price, 0)

// Орієнтовний розрахунок брутто з нетто за польськими правилами 2025 (ZUS працівника 13,71%, здоров'я 9%, PIT 12% із відліком 300 zł, без другого порогу PIT)
export function grossFromNet(net) {
  const netOf = (g) => {
    const social = g * 0.1371
    const health = (g - social) * 0.09
    const tax = Math.max(0, Math.round(Math.round(g - social - 250) * 0.12 - 300))
    return g - social - health - tax
  }
  let lo = net, hi = net * 2
  for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (netOf(mid) < net) lo = mid; else hi = mid }
  return (lo + hi) / 2
}
// Механіки: umowa zlecenie, нетто за годину × години за графіком (оплата за присутність, не залежить від завантаження).
// Орієнтовно: ZUS працівника без хворобового 11,26%, здоров'я 9%, витрати 20%, PIT 12% із відліком 300 zł; внески роботодавця 20,48%
export function grossFromNetZlecenie(net) {
  const netOf = (g) => {
    const social = g * 0.1126
    const health = (g - social) * 0.09
    const tax = Math.max(0, Math.round(0.8 * (g - social) * 0.12 - 300))
    return g - social - health - tax
  }
  let lo = net, hi = net * 2
  for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (netOf(mid) < net) lo = mid; else hi = mid }
  return (lo + hi) / 2
}

// Фабрика розрахунку: один і той самий код рахує основний варіант і варіант «готове СТО в оренду»
export function createCalc(inputs, capexTabs) {
  const F = inputs.finance
  const S = inputs.staff
  const capexTotal = capexTabs.reduce((s, t) => s + tabTotal(t), 0)
  // Години роботи кожного підйомника на місяць за графіком (5 буднів + субота, 52 тижні / 12 місяців)
  const hoursPerMonth = Math.round((5 * inputs.schedule.weekdayHours + inputs.schedule.saturdayHours) * 52 / 12)
  const laborAt100 = inputs.posts * hoursPerMonth * F.laborRate // виручка від робіт при 100% завантаженні
  const employerCost = (net) => grossFromNet(net) * (1 + S.employerRate)
  const salariesCost = employerCost(S.managerNet) + employerCost(S.partsNet) // вартість для роботодавця, zł/міс
  const mechanicsCost = grossFromNetZlecenie(F.mechanicHourly * hoursPerMonth) * (1 + S.employerRate) * inputs.posts
  // Постійні витрати: оренда, комунальні, знос інструменту (для орендованого готового СТО), інші, зарплати й механіки
  const fixedCosts = inputs.premises.rent + F.utilities + (F.wear || 0) + F.otherFixed + F.extraFixed + salariesCost + mechanicsCost

  function simulate(loads) {
    let cum = 0
    let lossPool = 0 // податковий збиток, який зменшує базу оподаткування в наступних місяцях (спрощено, без обмежень на частку)
    const rows = loads.map((load, i) => {
      const labor = (load / 100) * laborAt100        // виручка від робіт
      const parts = labor * F.partsToLabor           // виручка від запчастин
      const gross = labor + parts
      const costs = fixedCosts + parts * (1 - F.partsMargin) + gross * (F.consumablesShare + F.warrantyShare + F.cardShare)
      const pretax = gross - costs
      let tax = 0
      if (pretax < 0) lossPool += -pretax
      else {
        tax = Math.max(0, pretax - lossPool) * F.citRate
        lossPool = Math.max(0, lossPool - pretax)
      }
      const net = pretax - tax // чистий прибуток компанії після податку на прибуток
      cum += net
      return { month: i + 1, load, gross, costs, pretax, tax, net, cum, balance: cum - capexTotal }
    })
    const be = rows.find((r) => r.balance >= 0)
    return { rows, breakEven: be ? be.month : null }
  }

  const base = simulate(F.base)
  const safe = simulate(F.safe)
  const I = capexTotal
  const netR = round100(base.rows[base.rows.length - 1].net) // чистий прибуток на плато, округлений до 100
  const M = inputs.models
  const managerCost = employerCost(S.managerNet) // вартість зарплати керуючого для компанії
  const afterTax = (x) => (x > 0 ? x * (1 - F.citRate) : x)
  const poolR = round100(afterTax(base.rows[base.rows.length - 1].pretax + managerCost)) // прибуток до зарплати керуючого (для Sweat Equity, де зарплати немає)
  const month = (m) => (m == null ? '>36' : String(m))

  // Sweat Equity: зарплати керуючого немає, тому ділиться прибуток до його зарплати. Повертає {місяць окупності проєкту, місяць повернення вкладу власника}
  function sweatMonths() {
    let cum = 0, owner = 0, be = null, ownerMonth = null
    for (const r of base.rows) {
      const net = afterTax(r.pretax + managerCost)
      const pre = Math.max(0, Math.min(net, I - cum))
      owner += (pre * M.sweat.before) / 100 + ((net - pre) * M.sweat.after) / 100
      cum += net
      if (be == null && cum >= I) be = r.month
      if (ownerMonth == null && owner >= I) ownerMonth = r.month
    }
    return { be, ownerMonth }
  }
  const sw = sweatMonths()
  // Місяць, коли власник повертає гроші в комісійній моделі (отримує 100% - bonus від чистого прибутку)
  function commissionOwnerMonth() {
    let owner = 0
    for (const r of base.rows) {
      owner += (r.net * (100 - M.commission.bonus)) / 100
      if (owner >= I) return r.month
    }
    return null
  }

  // Earn-in: вартість викупу фіксується від вкладеної суми; бонус = bonusPct% від чистого прибутку кожного місяця (якщо він додатний)
  const earnPrice = Math.round((I * M.earnin.stake) / 100)
  const netPlateau = base.rows[base.rows.length - 1].net
  const earnBonusMonthly = Math.round((netPlateau * M.earnin.bonusPct) / 100)
  const earnMonthNum = (() => {
    let acc = 0
    for (const r of base.rows) {
      acc += r.net > 0 ? (r.net * M.earnin.bonusPct) / 100 : 0
      if (acc >= earnPrice) return r.month
    }
    return null
  })()
  const comBonus = (netR * M.commission.bonus) / 100
  const hired = M.hired

  const v = {
    // загальні
    investment: fmt(I), posts: inputs.posts,
    postsText: `${inputs.posts} ${plural(inputs.posts, 'пост', 'пости', 'постів')}`,
    mechanicsText: `${inputs.posts} ${plural(inputs.posts, 'механік', 'механіки', 'механіків')}`,
    liftsText: `${inputs.posts} ${plural(inputs.posts, 'підйомник', 'підйомники', 'підйомників')}`,
    launchDaysText: `${inputs.launchDays} ${plural(inputs.launchDays, 'день', 'дні', 'днів')}`,
    liftUnit: fmt(inputs.price.liftUnit), udtLift: fmt(inputs.price.udtLift), udtVessel: fmt(inputs.price.udtVessel), exhaustUnit: fmt(inputs.price.exhaustUnit), oilBarrels: inputs.oil.barrels, oilBarrel: fmt(inputs.price.oilBarrel), liftInstallUnit: fmt(inputs.price.liftInstallUnit), toolsUnit: fmt(inputs.price.toolsUnit),
    lockers: inputs.staff.lockers, lockerUnit: fmt(inputs.price.lockerUnit), racks: inputs.storage.racks, bins: inputs.storage.bins, benches: inputs.storage.benches, rackUnit: fmt(inputs.price.rackUnit), binUnit: fmt(inputs.price.binUnit), benchUnit: fmt(inputs.price.benchUnit),
    rent: fmt(inputs.premises.rent), prepMonths: String(inputs.premises.prepMonths).replace('.', ','), depositMonths: inputs.premises.depositMonths, minArea: inputs.premises.minArea, area: inputs.premises.area, utilities: fmt(F.utilities), wear: fmt(F.wear || 0), wearBase: fmt(F.equipmentValue || 0), ceiling: inputs.premises.ceiling,
    // фінмодель
    baseBE: month(base.breakEven), safeBE: month(safe.breakEven),
    baseBEText: base.breakEven ? `${base.breakEven} ${plural(base.breakEven, 'місяць', 'місяці', 'місяців')}` : 'понад 36 місяців',
    basePlateau: F.base[F.base.length - 1], safePlateau: F.safe[F.safe.length - 1],
    netR: fmt(netR), peakBase: fmt(peakDeficit(base.rows)), peakSafe: fmt(peakDeficit(safe.rows)),
    // Sweat Equity
    swPre: M.sweat.before, swPreMgr: 100 - M.sweat.before, swPost: M.sweat.after, swPostMgr: 100 - M.sweat.after,
    swOwnerFirst: fmt((I * M.sweat.before) / 100), swMgrFirst: fmt((I * (100 - M.sweat.before)) / 100),
    swPostOwnerMonthly: fmt((poolR * M.sweat.after) / 100), swPostMgrMonthly: fmt((poolR * (100 - M.sweat.after)) / 100),
    swOwnerMonth: month(sw.ownerMonth), swBE: month(sw.be), poolR: fmt(poolR),
    // Earn-in
    earnStake: M.earnin.stake, earnOwnerStake: 100 - M.earnin.stake,
    earnMonths: month(earnMonthNum), earnBonusPct: M.earnin.bonusPct, earnBonusMonthly: fmt(earnBonusMonthly),
    earnPrice: fmt(earnPrice),
    earnMgrMonthly: fmt((netR * M.earnin.stake) / 100), earnOwnerMonthly: fmt((netR * (100 - M.earnin.stake)) / 100),
    // Комісійний партнер
    comPct: M.commission.bonus, comOwnerPct: 100 - M.commission.bonus,
    comBonus: fmt(comBonus), comOwner: fmt(netR - comBonus), comRate: fmt(S.managerNet), comTotalMgr: fmt(S.managerNet + comBonus),
    comOwnerMonth: month(commissionOwnerMonth()),
    // Найманий керуючий
    hiredNet: fmt(S.managerNet), hiredGross: fmt(Math.round(grossFromNet(S.managerNet) / 50) * 50), hiredCost: fmt(round100(employerCost(S.managerNet))),
    mechHourly: F.mechanicHourly, laborRate: fmt(F.laborRate), partsMarginPct: Math.round(F.partsMargin * 100), citPct: Math.round(F.citRate * 100), managerNet: fmt(S.managerNet), partsNet: fmt(S.partsNet),
    kpiPct: hired.kpi, kpiA: fmt((S.managerNet * hired.kpi) / 100), kpiB: fmt((netR * hired.kpi) / 100),
  }

  // Підставляє {{токени}} в усіх рядках об'єкта
  function fill(x) {
    if (typeof x === 'string') {
      return x.replace(/\{\{(\w+)\}\}/g, (_, k) => {
        if (!(k in v)) { console.warn('Невідомий токен:', k); return `⚠${k}` }
        return v[k]
      })
    }
    if (Array.isArray(x)) return x.map(fill)
    if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, val]) => [k, fill(val)]))
    return x
  }

  // Чистий прибуток на плато (після податку) для заданого завантаження й ціни нормогодини: для таблиці чутливості
  function plateauNet(load, rate) {
    const labor = (load / 100) * inputs.posts * hoursPerMonth * rate
    const parts = labor * F.partsToLabor
    const gross = labor + parts
    const pre = gross - (fixedCosts + parts * (1 - F.partsMargin) + gross * (F.consumablesShare + F.warrantyShare + F.cardShare))
    return pre > 0 ? pre * (1 - F.citRate) : pre
  }

  const summary = {
    capex: capexTotal, fixedMonthly: fixedCosts, hours: hoursPerMonth,
    netBase: base.rows[base.rows.length - 1].net, netSafe: safe.rows[safe.rows.length - 1].net,
    beBase: base.breakEven, beSafe: safe.breakEven,
    peakBase: peakDeficit(base.rows), peakSafe: peakDeficit(safe.rows),
  }
  return { capexTotal, simulate, plateauNet, v, fill, summary }
}

// Основний варіант (власне СТО з нуля)
const main = createCalc(inputs, capexTabs)
export const { capexTotal, simulate, plateauNet, v, fill, summary } = main
