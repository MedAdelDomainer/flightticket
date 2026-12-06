import prices from './prices.json';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const priceData = prices;
export const updated = prices.generatedAt
  ? new Date(prices.generatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' })
  : null;

export function routeData(slug) {
  return prices.routes?.[slug] || { months: [], deals: [], directAirlines: [], airlines: [], minPrice: null, directMinutes: null };
}
export const airlineName = (code) => (code && prices.airlines?.[code]) || code || '';
export const monthName = (ym) => { const [y, m] = ym.split('-'); return `${MONTHS[+m - 1]} ${y}`; };
export const shortMonth = (ym) => { const [y, m] = ym.split('-'); return `${MONTHS[+m - 1].slice(0, 3)} ${y.slice(2)}`; };
export const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const gbp = (n) => `£${Number(n).toLocaleString('en-GB')}`;
export const listJoin = (arr) => arr.length <= 1 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`;
export const minutesToText = (m) => { const h = Math.floor(m / 60), mm = m % 60; return mm ? `${h}h ${String(mm).padStart(2, '0')}m` : `${h}h`; };
