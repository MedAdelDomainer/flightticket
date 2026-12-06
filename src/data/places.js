// UK departure cities (city IATA codes as used by Aviasales)
export const ORIGINS = [
  {
    slug: 'london', code: 'LON', name: 'London', lat: 51.47, lon: -0.45,
    airports: [
      ['Heathrow', 'LHR'], ['Gatwick', 'LGW'], ['Stansted', 'STN'],
      ['Luton', 'LTN'], ['London City', 'LCY'], ['Southend', 'SEN'],
    ],
    intro: 'London is served by six airports, which is why fares from the capital vary so much. Heathrow is the long-haul hub of British Airways and Virgin Atlantic, Gatwick mixes holiday flights with long-haul routes, Stansted is the largest base of Ryanair, Luton is a key airport for easyJet and Wizz Air, and London City is built for short business hops close to Canary Wharf.',
    tip: 'Searching "London (all airports)" instead of a single airport is the easiest way to save money: the cheapest seat is often from Stansted, Luton or Gatwick rather than Heathrow, but remember to add the cost and time of getting to the airport.',
  },
  {
    slug: 'manchester', code: 'MAN', name: 'Manchester', lat: 53.35, lon: -2.27,
    airports: [['Manchester Airport', 'MAN']],
    intro: 'Manchester Airport is the busiest UK airport outside London and the main gateway for the North West. Its three terminals handle low-cost and holiday airlines such as Jet2, easyJet, Ryanair and TUI, as well as long-haul carriers flying to the Middle East, Asia and North America.',
    tip: 'Holiday routes from Manchester are often cheapest outside school holidays and on midweek departures. If you live between Manchester and Liverpool, compare both airports before you book.',
  },
  {
    slug: 'birmingham', code: 'BHX', name: 'Birmingham', lat: 52.45, lon: -1.75,
    airports: [['Birmingham Airport', 'BHX']],
    intro: 'Birmingham Airport serves the Midlands with a single terminal and a direct rail link at Birmingham International station. Most of its flights are to sun destinations in Spain, Portugal, Greece and Turkey, with long-haul connections available through the Gulf.',
    tip: 'Birmingham is a good alternative to the London airports for travellers from the Midlands: fares are often similar, and you avoid the trip into the capital.',
  },
  {
    slug: 'edinburgh', code: 'EDI', name: 'Edinburgh', lat: 55.95, lon: -3.36,
    airports: [['Edinburgh Airport', 'EDI']],
    intro: 'Edinburgh Airport is the busiest airport in Scotland, linked to the city centre by tram and express bus. It has a wide range of European routes on budget airlines and seasonal transatlantic flights, which makes it the first choice for many travellers in eastern and central Scotland.',
    tip: 'From Edinburgh, compare direct flights with one-stop itineraries through London, Amsterdam or Dublin: for long-haul trips a connection can be much cheaper.',
  },
  {
    slug: 'glasgow', code: 'GLA', name: 'Glasgow', lat: 55.87, lon: -4.43,
    airports: [['Glasgow Airport', 'GLA'], ['Glasgow Prestwick', 'PIK']],
    intro: 'Glasgow Airport, west of the city near Paisley, is a major holiday airport for the west of Scotland, with sun routes from Jet2, easyJet and TUI and a long-haul connection to Dubai. Glasgow Prestwick, on the Ayrshire coast, is mainly used by Ryanair.',
    tip: 'Check both Glasgow and Prestwick: on some routes to Spain and the Canary Islands the cheapest fare departs from Prestwick.',
  },
  {
    slug: 'bristol', code: 'BRS', name: 'Bristol', lat: 51.38, lon: -2.72,
    airports: [['Bristol Airport', 'BRS']],
    intro: 'Bristol Airport is the main airport for the South West of England and South Wales. easyJet has a large base there, alongside Ryanair and TUI, so most routes are to European city-break and beach destinations.',
    tip: 'Parking at Bristol can add a lot to a cheap fare: book it in advance or use the Airport Flyer bus from Bristol city centre.',
  },
  {
    slug: 'newcastle', code: 'NCL', name: 'Newcastle', lat: 55.04, lon: -1.69,
    airports: [['Newcastle International', 'NCL']],
    intro: 'Newcastle International Airport serves the North East and is connected to the city by the Tyne and Wear Metro. Its flights are mostly holiday routes to Spain, the Canary Islands, Greece and Turkey, plus a long-haul link to Dubai.',
    tip: 'Many sun routes from Newcastle are seasonal, so search early for summer dates and compare with Edinburgh or Manchester if your dates are fixed.',
  },
  {
    slug: 'liverpool', code: 'LPL', name: 'Liverpool', lat: 53.33, lon: -2.85,
    airports: [['Liverpool John Lennon', 'LPL']],
    intro: 'Liverpool John Lennon Airport is a compact, low-cost focused airport south-east of the city. easyJet, Ryanair and Wizz Air operate most of its routes, which makes it a strong option for cheap short-haul flights from Merseyside, Cheshire and North Wales.',
    tip: 'Liverpool often undercuts Manchester on budget routes; check both airports for the same dates before booking.',
  },
];

// Destinations (city IATA codes as used by Aviasales)
export const DESTINATIONS = [
  {
    slug: 'alicante', code: 'ALC', name: 'Alicante', country: 'Spain', region: 'Costa Blanca', lat: 38.28, lon: -0.56,
    airports: [['Alicante-Elche', 'ALC']], currency: 'Euro (EUR)', tz: 'Spain is one hour ahead of the UK all year round.',
    best: 'May, June, September and October for warm weather without the peak-summer crowds and prices.',
    intro: 'Alicante is the gateway to the Costa Blanca, one of the most popular sun destinations for British travellers. From the airport you can reach Benidorm, Torrevieja, Jávea and Calpe, while Alicante itself has a long seafront, an old quarter beneath Santa Bárbara Castle and an easy-going café culture. Mild winters also make it a favourite for longer stays.',
    holiday: true, carHire: true,
  },
  {
    slug: 'malaga', code: 'AGP', name: 'Malaga', country: 'Spain', region: 'Costa del Sol', lat: 36.67, lon: -4.50,
    airports: [['Malaga-Costa del Sol', 'AGP']], currency: 'Euro (EUR)', tz: 'Spain is one hour ahead of the UK all year round.',
    best: 'April to June and September to October; winter is mild and quiet.',
    intro: 'Malaga is the main airport for the Costa del Sol, with Torremolinos, Benalmádena, Fuengirola and Marbella all within easy reach. The city has become a destination in its own right, with the Picasso Museum, the Alcazaba fortress and lively tapas bars, and it is a good base for day trips to Granada, Ronda and Nerja.',
    holiday: true, carHire: true,
  },
  {
    slug: 'palma', code: 'PMI', name: 'Palma de Mallorca', country: 'Spain', region: 'Majorca', lat: 39.55, lon: 2.74,
    airports: [['Palma de Mallorca', 'PMI']], currency: 'Euro (EUR)', tz: 'Spain is one hour ahead of the UK all year round.',
    best: 'May, June and September; many routes are seasonal, with fewer flights in winter.',
    intro: 'Palma de Mallorca is the gateway to Majorca, the largest of the Balearic Islands. Resorts such as Alcúdia, Magaluf, Cala d’Or and Puerto Pollensa are popular with families, while Palma offers a Gothic cathedral, a historic old town and a busy marina. Inland, the Serra de Tramuntana mountains are ideal for walking and cycling.',
    holiday: true, carHire: true,
  },
  {
    slug: 'tenerife', code: 'TCI', name: 'Tenerife', country: 'Spain', region: 'Canary Islands', lat: 28.04, lon: -16.57,
    airports: [['Tenerife South', 'TFS'], ['Tenerife North', 'TFN']], currency: 'Euro (EUR)', tz: 'The Canary Islands are on the same time as the UK all year round.',
    best: 'All year round: winter sun from November to March is the main draw.',
    intro: 'Tenerife is the largest of the Canary Islands and one of the most reliable winter-sun destinations from the UK, with warm weather all year. Most holiday flights land at Tenerife South, close to Playa de las Américas, Los Cristianos and Costa Adeje. Mount Teide, Spain’s highest peak, and its national park are a must for a day out.',
    holiday: true, carHire: true,
  },
  {
    slug: 'faro', code: 'FAO', name: 'Faro', country: 'Portugal', region: 'Algarve', lat: 37.01, lon: -7.97,
    airports: [['Faro', 'FAO']], currency: 'Euro (EUR)', tz: 'Portugal is on the same time as the UK all year round.',
    best: 'May to October for beach holidays; spring and autumn for golf and walking.',
    intro: 'Faro is the airport for the Algarve, Portugal’s southern coast of golden beaches, cliffs and golf courses. Albufeira, Vilamoura, Lagos and Tavira are all reachable by road from the airport, and Faro’s own walled old town is worth a stop. The Algarve is popular with families, golfers and couples looking for a short flight to reliable sunshine.',
    holiday: true, carHire: true,
  },
  {
    slug: 'lisbon', code: 'LIS', name: 'Lisbon', country: 'Portugal', region: 'Lisbon coast', lat: 38.77, lon: -9.13,
    airports: [['Humberto Delgado (Lisbon)', 'LIS']], currency: 'Euro (EUR)', tz: 'Portugal is on the same time as the UK all year round.',
    best: 'March to June and September to October for pleasant temperatures and city walking.',
    intro: 'Lisbon is one of Europe’s favourite city breaks: a hilly capital of trams, viewpoints and tiled façades on the Tagus estuary. The airport is close to the centre and linked by metro. Belém, Alfama and the Bairro Alto are the classic areas to explore, and Sintra and the Cascais coast make easy day trips.',
    holiday: false, carHire: false,
  },
  {
    slug: 'barcelona', code: 'BCN', name: 'Barcelona', country: 'Spain', region: 'Catalonia', lat: 41.30, lon: 2.08,
    airports: [['Barcelona-El Prat', 'BCN']], currency: 'Euro (EUR)', tz: 'Spain is one hour ahead of the UK all year round.',
    best: 'April to June and September to October; July and August are hot and busy.',
    intro: 'Barcelona combines a city break with a beach holiday. Gaudí’s Sagrada Família and Park Güell, the Gothic Quarter and the Boqueria market are the highlights, and the city beaches are a short walk from the old town. El Prat airport is connected to the centre by train, metro and the Aerobús.',
    holiday: false, carHire: false,
  },
  {
    slug: 'rome', code: 'ROM', name: 'Rome', country: 'Italy', region: 'Lazio', lat: 41.80, lon: 12.25,
    airports: [['Fiumicino', 'FCO'], ['Ciampino', 'CIA']], currency: 'Euro (EUR)', tz: 'Italy is one hour ahead of the UK all year round.',
    best: 'April to June and September to October; avoid the August heat if you can.',
    intro: 'Rome is served by two airports: Fiumicino for most full-service and many low-cost flights, and Ciampino, closer to the city and used mainly by Ryanair. The Colosseum, the Roman Forum, the Vatican Museums and the Trevi Fountain make it one of the richest city breaks in Europe.',
    holiday: false, carHire: false,
  },
  {
    slug: 'paris', code: 'PAR', name: 'Paris', country: 'France', region: 'Île-de-France', lat: 49.01, lon: 2.55,
    airports: [['Charles de Gaulle', 'CDG'], ['Orly', 'ORY'], ['Beauvais', 'BVA']], currency: 'Euro (EUR)', tz: 'France is one hour ahead of the UK all year round.',
    best: 'April to June and September to October; December is popular for Christmas markets.',
    intro: 'Paris is one of the shortest international flights from the UK, with flights to Charles de Gaulle and Orly and low-cost services to Beauvais, which is around 85 km from the city. The Eiffel Tower, the Louvre, Montmartre and the Seine are the classic sights. From London, compare flight prices with the train before you book.',
    holiday: false, carHire: false,
  },
  {
    slug: 'amsterdam', code: 'AMS', name: 'Amsterdam', country: 'Netherlands', region: 'North Holland', lat: 52.31, lon: 4.76,
    airports: [['Schiphol', 'AMS']], currency: 'Euro (EUR)', tz: 'The Netherlands is one hour ahead of the UK all year round.',
    best: 'April and May for the tulip season, or June to September for long days.',
    intro: 'Amsterdam is a quick hop from almost every UK airport, and Schiphol has a train station inside the terminal with fast connections to Amsterdam Centraal. Canals, the Rijksmuseum, the Van Gogh Museum and the Anne Frank House draw visitors all year. Schiphol is also a major hub for onward connections with KLM.',
    holiday: false, carHire: false,
  },
  {
    slug: 'dublin', code: 'DUB', name: 'Dublin', country: 'Ireland', region: 'Leinster', lat: 53.42, lon: -6.27,
    airports: [['Dublin Airport', 'DUB']], currency: 'Euro (EUR)', tz: 'Ireland is on the same time as the UK all year round.',
    best: 'May to September for the best weather; March for St Patrick’s Day.',
    intro: 'Dublin is one of the busiest air routes from Britain, with frequent flights from Ryanair, Aer Lingus and others. The city is compact and easy to explore on foot, from Trinity College and Temple Bar to the Guinness Storehouse. Airlines still ask for photo ID on flights between the UK and Ireland, so check which documents your airline accepts.',
    holiday: false, carHire: false,
  },
  {
    slug: 'dubai', code: 'DXB', name: 'Dubai', country: 'United Arab Emirates', region: 'UAE', lat: 25.25, lon: 55.36,
    airports: [['Dubai International', 'DXB'], ['Al Maktoum (Dubai World Central)', 'DWC']], currency: 'UAE dirham (AED)', tz: 'Dubai is four hours ahead of the UK in winter and three hours ahead during British Summer Time.',
    best: 'November to March; summer is extremely hot.',
    intro: 'Dubai is a popular winter-sun and stopover destination, with direct flights from London and several regional UK airports. Beaches, desert safaris, the Burj Khalifa and huge shopping malls are the main attractions. Dubai International is also one of the world’s biggest transfer hubs, so it is a common stop on the way to Asia, Australia and Africa.',
    holiday: true, carHire: false, longHaul: true,
  },
  {
    slug: 'new-york', code: 'NYC', name: 'New York', country: 'United States', region: 'New York', lat: 40.64, lon: -73.78,
    airports: [['John F. Kennedy', 'JFK'], ['Newark Liberty', 'EWR'], ['LaGuardia', 'LGA']], currency: 'US dollar (USD)', tz: 'New York is five hours behind the UK for most of the year.',
    best: 'April to June and September to early December; January and February are cold but often cheaper.',
    intro: 'New York is the most popular long-haul city break from the UK. Most transatlantic flights land at JFK or Newark. Manhattan’s skyline, Central Park, Broadway, the museums and the neighbourhoods of Brooklyn are the highlights. UK passport holders usually travel under the Visa Waiver Program, which requires an approved ESTA before departure.',
    holiday: false, carHire: false, longHaul: true,
  },
  {
    slug: 'istanbul', code: 'IST', name: 'Istanbul', country: 'Türkiye', region: 'Marmara', lat: 41.26, lon: 28.74,
    airports: [['Istanbul Airport', 'IST'], ['Sabiha Gökçen', 'SAW']], currency: 'Turkish lira (TRY)', tz: 'Türkiye is three hours ahead of the UK in winter and two hours ahead during British Summer Time.',
    best: 'April to June and September to November.',
    intro: 'Istanbul straddles Europe and Asia across the Bosphorus and is served by two airports: Istanbul Airport on the European side and Sabiha Gökçen on the Asian side. Hagia Sophia, the Blue Mosque, Topkapı Palace and the Grand Bazaar make it one of the world’s great city breaks, and it is a major hub for onward flights.',
    holiday: false, carHire: false, longHaul: false,
  },
  {
    slug: 'antalya', code: 'AYT', name: 'Antalya', country: 'Türkiye', region: 'Turkish Riviera', lat: 36.90, lon: 30.80,
    airports: [['Antalya', 'AYT']], currency: 'Turkish lira (TRY)', tz: 'Türkiye is three hours ahead of the UK in winter and two hours ahead during British Summer Time.',
    best: 'May to October; the sea is warmest from July to September.',
    intro: 'Antalya is the gateway to the Turkish Riviera, a coast of all-inclusive resorts, long beaches and ancient sites. Belek, Side, Lara and Kemer are all close to the airport. The old town of Kaleiçi, with its Roman harbour, is worth a visit, and the region is known for good-value family holidays.',
    holiday: true, carHire: true,
  },
  {
    slug: 'marrakech', code: 'RAK', name: 'Marrakech', country: 'Morocco', region: 'Marrakech-Safi', lat: 31.61, lon: -8.04,
    airports: [['Marrakech Menara', 'RAK']], currency: 'Moroccan dirham (MAD)', tz: 'Morocco is usually one hour ahead of the UK in winter and on the same time in summer; clocks change during Ramadan.',
    best: 'March to May and October to November; summer is very hot.',
    intro: 'Marrakech is a short flight from the UK to a completely different world: the souks and the Jemaa el-Fnaa square of the medina, riads with quiet courtyards, the Majorelle Garden and the Atlas Mountains on the horizon. The airport is only a few kilometres from the medina, making it ideal for a long weekend.',
    holiday: true, carHire: false,
  },
  {
    slug: 'bangkok', code: 'BKK', name: 'Bangkok', country: 'Thailand', region: 'Central Thailand', lat: 13.69, lon: 100.75,
    airports: [['Suvarnabhumi', 'BKK'], ['Don Mueang', 'DMK']], currency: 'Thai baht (THB)', tz: 'Thailand is seven hours ahead of the UK in winter and six hours ahead during British Summer Time.',
    best: 'November to February, the cool and dry season.',
    intro: 'Bangkok is the main entry point to Thailand and a hub for South-East Asia. Long-haul flights land at Suvarnabhumi, while Don Mueang handles many low-cost regional flights to the islands and neighbouring countries. Temples, street food, river boats and rooftop bars make the city worth a few days before heading to the beaches.',
    holiday: true, carHire: false, longHaul: true,
  },
  {
    slug: 'orlando', code: 'ORL', name: 'Orlando', country: 'United States', region: 'Florida', lat: 28.43, lon: -81.31,
    airports: [['Orlando International', 'MCO'], ['Orlando Sanford', 'SFB']], currency: 'US dollar (USD)', tz: 'Orlando is five hours behind the UK for most of the year.',
    best: 'March to May and October to November; school holidays are the most expensive.',
    intro: 'Orlando is the home of Florida’s theme parks: Walt Disney World, Universal Orlando and SeaWorld are all within a short drive of Orlando International. It is one of the most popular long-haul family holidays from the UK, and a car is almost essential to get around. UK passport holders usually need an approved ESTA before flying.',
    holiday: true, carHire: true, longHaul: true,
  },
  {
    slug: 'larnaca', code: 'LCA', name: 'Larnaca', country: 'Cyprus', region: 'Larnaca District', lat: 34.88, lon: 33.63,
    airports: [['Larnaca', 'LCA']], currency: 'Euro (EUR)', tz: 'Cyprus is two hours ahead of the UK all year round.',
    best: 'April to June and September to November; summers are long and hot.',
    intro: 'Larnaca is the main airport of Cyprus, an island with a long season of sunshine and many English speakers. Ayia Napa and Protaras are close by for beaches and nightlife, Limassol and Nicosia are within an hour or so by road, and Larnaca itself has a palm-lined seafront and a salt lake visited by flamingos in winter.',
    holiday: true, carHire: true,
  },
  {
    slug: 'athens', code: 'ATH', name: 'Athens', country: 'Greece', region: 'Attica', lat: 37.94, lon: 23.94,
    airports: [['Athens International', 'ATH']], currency: 'Euro (EUR)', tz: 'Greece is two hours ahead of the UK all year round.',
    best: 'April to June and September to October.',
    intro: 'Athens combines ancient history with a lively modern capital: the Acropolis and the Parthenon, the Plaka district and the Acropolis Museum are the essentials. The airport is linked to the centre by metro and suburban rail, and the port of Piraeus is the starting point for ferries to the Greek islands.',
    holiday: true, carHire: false,
  },
];

// The 60 routes of version 1: [origin slug, destination slug]
const R = {
  london: ['alicante', 'malaga', 'palma', 'tenerife', 'faro', 'lisbon', 'barcelona', 'rome', 'paris', 'amsterdam', 'dublin', 'dubai', 'new-york', 'istanbul', 'antalya', 'marrakech', 'bangkok', 'orlando', 'larnaca', 'athens'],
  manchester: ['alicante', 'malaga', 'palma', 'tenerife', 'faro', 'dubai', 'new-york', 'orlando', 'antalya', 'dublin'],
  birmingham: ['alicante', 'malaga', 'palma', 'tenerife', 'faro', 'dubai', 'dublin'],
  edinburgh: ['alicante', 'malaga', 'palma', 'tenerife', 'amsterdam', 'dublin', 'new-york'],
  glasgow: ['alicante', 'malaga', 'palma', 'tenerife', 'dubai'],
  bristol: ['alicante', 'malaga', 'palma', 'faro', 'tenerife'],
  newcastle: ['alicante', 'palma', 'tenerife'],
  liverpool: ['alicante', 'malaga', 'palma'],
};

export const originBySlug = Object.fromEntries(ORIGINS.map((o) => [o.slug, o]));
export const destBySlug = Object.fromEntries(DESTINATIONS.map((d) => [d.slug, d]));

function distanceKm(a, b) {
  const rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
}

export const ROUTES = Object.entries(R).flatMap(([o, ds]) =>
  ds.map((d) => {
    const origin = originBySlug[o], dest = destBySlug[d];
    const km = distanceKm(origin, dest);
    return { slug: `${o}-to-${d}`, origin, dest, km };
  })
);

// Approximate flight time (hours, decimal) from great-circle distance.
export function estHours(km) {
  return Math.round(((km / 800) + 0.5) * 4) / 4;
}
export function fmtHours(h) {
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h ${String(mm).padStart(2, '0')}m` : `${hh}h`;
}

// UK261 compensation band by distance (flights departing the UK).
export function uk261(km) {
  if (km <= 1500) return { band: 'up to 1,500 km', amount: '£220', note: 'for an arrival delay of three hours or more' };
  if (km <= 3500) return { band: '1,500 to 3,500 km', amount: '£350', note: 'for an arrival delay of three hours or more' };
  return { band: 'over 3,500 km', amount: '£520', note: 'for an arrival delay of four hours or more (£260 for a delay of three to four hours)' };
}
