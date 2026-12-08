// Усі похідні цифри рахуються тут з inputs.js. Нічого не вписуйте вручну.
import { inputs, capexTabs } from './inputs.js'

const NB = '\u00A0' // нерозривний пробіл, щоб числа не переносились
export const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB)
const round100 = (n) => Math.round(n / 100) * 100

// Українська множина: plural(7, 'місяць', 'місяці', 'місяців')
export const plural = (n, one, few, many) => {
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return many
  if (b === 1) return one
  if (b >= 2 && b <= 4) return few
  return many
}

export const tabTotal = (tab) => tab.items.reduce((s, i) => s + i.price, 0)
export const capexTotal = capexTabs.reduce((s, t) => s + tabTotal(t), 0)

const F = inputs.finance
const fixedCosts = inputs.premises.rent + F.otherFixed // оренда + інші постійні витрати
export function simulate(loads) {
  let cum = 0
  const rows = loads.map((load, i) => {
    const gross = (load / 100) * F.capacityRevenue
    const costs = fixedCosts + gross * F.variableShare
    const net = gross - costs
    cum += net
    return { month: i + 1, load, gross, costs, net, cum, balance: cum - capexTotal }
  })
  const be = rows.find((r) => r.balance >= 0)
  return { rows, breakEven: be ? be.month : null }
}

const base = simulate(F.base)
const safe = simulate(F.safe)
const I = capexTotal
const netR = round100(base.rows[base.rows.length - 1].net) // чистий прибуток на плато, округлений до 100
const M = inputs.models
const month = (m) => (m == null ? '>12' : String(m))

// Місяць, коли власник у Sweat Equity повертає свої гроші (прибуток до окупності ділиться за "before", далі за "after")
function sweatOwnerMonth() {
  let cum = 0, owner = 0
  for (const r of base.rows) {
    const pre = Math.max(0, Math.min(r.net, I - cum))
    owner += (pre * M.sweat.before) / 100 + ((r.net - pre) * M.sweat.after) / 100
    cum += r.net
    if (owner >= I) return r.month
  }
  return null
}
// Місяць, коли власник повертає гроші в комісійній моделі (отримує 100% - bonus від чистого прибутку)
function commissionOwnerMonth() {
  let owner = 0
  for (const r of base.rows) {
    owner += (r.net * (100 - M.commission.bonus)) / 100
    if (owner >= I) return r.month
  }
  return null
}

const earnPrice = (I * M.earnin.stake) / 100
const comBonus = (netR * M.commission.bonus) / 100
const hired = M.hired

export const v = {
  // загальні
  investment: fmt(I), posts: inputs.posts,
  postsText: `${inputs.posts} ${plural(inputs.posts, 'пост', 'пости', 'постів')}`,
  liftsText: `${inputs.posts} ${plural(inputs.posts, 'підйомник', 'підйомники', 'підйомників')}`,
  launchDaysText: `${inputs.launchDays} ${plural(inputs.launchDays, 'день', 'дні', 'днів')}`,
  liftUnit: fmt(inputs.price.liftUnit), udtLift: fmt(inputs.price.udtLift), udtVessel: fmt(inputs.price.udtVessel), exhaustUnit: fmt(inputs.price.exhaustUnit), liftInstallUnit: fmt(inputs.price.liftInstallUnit), toolsUnit: fmt(inputs.price.toolsUnit),
  racks: inputs.storage.racks, bins: inputs.storage.bins, benches: inputs.storage.benches, rackUnit: fmt(inputs.price.rackUnit), binUnit: fmt(inputs.price.binUnit), benchUnit: fmt(inputs.price.benchUnit),
  rent: fmt(inputs.premises.rent), depositMonths: inputs.premises.depositMonths, minArea: inputs.premises.minArea, ceiling: inputs.premises.ceiling,
  // фінмодель
  baseBE: month(base.breakEven), safeBE: month(safe.breakEven),
  baseBEText: base.breakEven ? `${base.breakEven} ${plural(base.breakEven, 'місяць', 'місяці', 'місяців')}` : 'понад 12 місяців',
  basePlateau: F.base[F.base.length - 1], safePlateau: F.safe[F.safe.length - 1],
  netR: fmt(netR),
  // Sweat Equity
  swPre: M.sweat.before, swPreMgr: 100 - M.sweat.before, swPost: M.sweat.after, swPostMgr: 100 - M.sweat.after,
  swOwnerFirst: fmt((I * M.sweat.before) / 100), swMgrFirst: fmt((I * (100 - M.sweat.before)) / 100),
  swPostOwnerMonthly: fmt((netR * M.sweat.after) / 100), swPostMgrMonthly: fmt((netR * (100 - M.sweat.after)) / 100),
  swOwnerMonth: month(sweatOwnerMonth()),
  // Earn-in
  earnStake: M.earnin.stake, earnOwnerStake: 100 - M.earnin.stake,
  earnMonths: M.earnin.monthsMin === M.earnin.monthsMax ? `${M.earnin.monthsMin}` : `${M.earnin.monthsMin}–${M.earnin.monthsMax}`,
  earnPrice: fmt(earnPrice),
  earnBonusLow: fmt(round100(earnPrice / M.earnin.monthsMax)), earnBonusHigh: fmt(round100(earnPrice / M.earnin.monthsMin)),
  earnMgrMonthly: fmt((netR * M.earnin.stake) / 100), earnOwnerMonthly: fmt((netR * (100 - M.earnin.stake)) / 100),
  // Комісійний партнер
  comPct: M.commission.bonus, comOwnerPct: 100 - M.commission.bonus,
  comBonus: fmt(comBonus), comOwner: fmt(netR - comBonus), comRate: fmt(hired.net), comTotalMgr: fmt(hired.net + comBonus),
  comOwnerMonth: month(commissionOwnerMonth()),
  // Найманий керуючий
  hiredNet: fmt(hired.net), hiredGross: fmt(hired.gross), hiredCost: fmt(round100(hired.gross * (1 + hired.employerRate))),
  kpiPct: hired.kpi, kpiA: fmt((hired.net * hired.kpi) / 100), kpiB: fmt((netR * hired.kpi) / 100),
}

// Підставляє {{токени}} в усіх рядках об'єкта
export function fill(x) {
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
