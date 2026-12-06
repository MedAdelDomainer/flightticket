// Global configuration for FlightTicket.co.uk
export const SITE = {
  name: 'FlightTicket.co.uk',
  url: 'https://www.flightticket.co.uk',
  email: 'contact@flightticket.co.uk',
  locale: 'en_GB',
  currency: 'GBP',
  marker: '278558',
  trs: '612304',
  web3formsKey: 'e530baef-d1c3-4b59-a82e-2ce59ea66851',
  cfBeaconToken: '9837cb804d6d4f3cbe8d99006ea361f1',
  // White Label (Aviasales) on search.flightticket.co.uk.
  // Set WL_LIVE to true once the White Label is created and its CNAME is active.
  WL_LIVE: false,
  wlBase: 'https://search.flightticket.co.uk',
};

// Partner links (Travelpayouts Drive turns these brand links into tracked affiliate links).
export const PARTNERS = {
  airhelp: { name: 'AirHelp', url: 'https://www.airhelp.com/en-gb/' },
  compensair: { name: 'Compensair', url: 'https://www.compensair.com/' },
  airalo: { name: 'Airalo', url: 'https://www.airalo.com/' },
  welcomepickups: { name: 'Welcome Pickups', url: 'https://www.welcomepickups.com/' },
  kiwitaxi: { name: 'Kiwitaxi', url: 'https://kiwitaxi.com/en' },
  autoeurope: { name: 'Auto Europe', url: 'https://www.autoeurope.eu/' },
  tiqets: { name: 'Tiqets', url: 'https://www.tiqets.com/en/' },
  klook: { name: 'Klook', url: 'https://www.klook.com/en-GB/' },
};

const pad = (n) => String(n).padStart(2, '0');
const ddmm = (iso) => {
  const d = new Date(iso + 'T00:00:00Z');
  return pad(d.getUTCDate()) + pad(d.getUTCMonth() + 1);
};

// Build a flight search link. Dates are ISO strings (YYYY-MM-DD); returnDate optional.
export function searchLink(origin, destination, departDate, returnDate, adults = 1) {
  const params = `${origin}${ddmm(departDate)}${destination}${returnDate ? ddmm(returnDate) : ''}${adults}`;
  if (SITE.WL_LIVE) return `${SITE.wlBase}/?flightSearch=${params}`;
  return `https://www.aviasales.com/search/${params}?marker=${SITE.marker}`;
}

// Default dates: ~6 weeks ahead, one-week trip.
export function defaultDates(buildDate = new Date()) {
  const d = new Date(Date.UTC(buildDate.getUTCFullYear(), buildDate.getUTCMonth(), buildDate.getUTCDate() + 42));
  const r = new Date(d.getTime() + 7 * 86400000);
  return [d.toISOString().slice(0, 10), r.toISOString().slice(0, 10)];
}
