/* Travel board. To change the cities, edit CITIES below: x/y are map
   coordinates (0-975, 0-610), ix/iy place the landmark icon, k picks the icon.
   Optional per city: year (e.g. "2019") and note (a line of your own). */
{
const W = '#fbf6e9', RED = '#b5573f', OCHRE = '#d4a24c', SAGE = '#8fa77f', SLATE = '#6f8fa6', PEACH = '#e3936b', VERD = '#8fbcae';
const ICONS = {
  seattle: `<path d="M15 38 19 17M25 38 21 17M17 29h6M18 23h4M12 38h16M20 9.5V3"/><ellipse cx="20" cy="15" rx="10" ry="2.6" fill="${OCHRE}"/><path d="M16.5 12.5h7l-1-3h-5z" fill="${W}"/>`,
  portland: `<path d="M3 37 17 9l4 6 3-3 13 25z" fill="${SAGE}"/><path d="M12.5 18 17 9l4 6 3-3 4.5 7-3-1-3 2-3-3-3 3z" fill="${W}"/><path d="M1 37h38"/>`,
  sf: `<path d="M1 24Q6 12 9 8Q20 30 31 8Q34 12 39 24M0 27h40"/><path d="M14 18v9M20 21v6M26 18v9M2 33q3-2 6 0t6 0M24 35q3-2 6 0t6 0" stroke-width=".9"/><path d="M9 37V7M31 37V7" stroke="${RED}" stroke-width="2.6"/><path d="M7 13h4M7 20h4M29 13h4M29 20h4"/>`,
  la: `<path d="M0 38v-3q10-8 20-3t20-3v9z" fill="${OCHRE}"/><path d="M22 36q-1-12 2-24M24 12q-8-3-12 2M24 12q-6 1-8 7M24 12q7-4 12 0M24 12q6 1 7 7M24 12q0-6-4-8"/><path d="M12 35q0-8 2-14M14 21q-5-2-8 1M14 21q4-3 8-1M14 21q-2 3-4 6M14 21q3 2 4 5" stroke-width="1"/>`,
  sd: `<path d="M20 30V5l13 24z" fill="${W}"/><path d="M19 29 9 28 19 10z" fill="${SLATE}"/><path d="M7 31h27l-4 5H11z" fill="${RED}"/><path d="M1 38q4-2 8 0t8 0 8 0 8 0 7 0" stroke-width=".9"/>`,
  phoenix: `<path d="M17 24h-5a3 3 0 0 1-3-3v-6a2 2 0 0 1 4 0v5h4M23 20h5v-8a2 2 0 0 1 4 0v8a3 3 0 0 1-3 3h-6" fill="${SAGE}"/><path d="M17 38V9a3 3 0 0 1 6 0v29z" fill="${SAGE}"/><path d="M20 10v27" stroke-width=".7"/><path d="M6 38h28"/>`,
  lv: `<path d="M20 2l1.5 3 3 .4-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.4z" fill="${OCHRE}"/><path d="M6 16l14-4 14 4v11l-14 4-14-4z" fill="${W}"/><path d="M9.5 18.5 20 15.5l10.5 3v6.5L20 28 9.5 25z" fill="${RED}" stroke="none"/><path d="M18 31v7M22 31v7M14 38h12"/>`,
  slc: `<path d="M8 38V20q0-14 12-14t12 14v18h-5V22q0-8-7-8t-7 8v16z" fill="${RED}"/><path d="M2 38h36"/>`,
  denver: `<path d="M1 37 13 14l5 7 7-13 14 29z" fill="${SLATE}"/><path d="M10 20l3-6 3.5 5-2 1-1.5-2-1.5 2zM21.5 14.5 25 8l3.8 7.5-2.3-1-1.5 2-1.5-2.2z" fill="${W}"/><path d="M0 37h40"/>`,
  dallas: `<path d="M18 38V18M22 38V18M12 38h16M20 5V1"/><circle cx="20" cy="12" r="7" fill="${OCHRE}"/><path d="M13 12h14M14 8.5h12M14 15.5h12M20 5v14M16.5 5.9q-2.5 6 0 12.2M23.5 5.9q2.5 6 0 12.2" stroke-width=".7"/>`,
  austin: `<path d="M14 16q-6-1-12-8 4 10 13 12M26 16q6-1 12-8-4 10-13 12" fill="${W}"/><path d="M14 15h12l-2 15q-4 6-8 0z" fill="${OCHRE}"/><circle cx="17.5" cy="20" r=".9" fill="#3e2f1c"/><circle cx="22.5" cy="20" r=".9" fill="#3e2f1c"/><path d="M18 28h4"/>`,
  houston: `<path d="M14 20l-5 8h5M26 20l5 8h-5" fill="${RED}"/><path d="M16 25q4 8 4 13 0-5 4-13z" fill="${OCHRE}"/><path d="M20 2q7 7 6 23H14Q13 9 20 2z" fill="${W}"/><circle cx="20" cy="13" r="2.5" fill="${SLATE}"/>`,
  nola: `<path d="M8 22q6 7 14 0"/><path d="M4 18h20l10-7v18l-10-7H4z" fill="${OCHRE}"/><path d="M4 16v8M11 18v-5M15 18v-5M19 18v-5"/><path d="M31 3v7l4 1V4z" fill="none"/><circle cx="29.8" cy="10.3" r="1.5" fill="#3e2f1c"/>`,
  miami: `<circle cx="33" cy="7" r="3.5" fill="${OCHRE}"/><path d="M8 14l12-7 12 7z" fill="${PEACH}"/><path d="M11 14h18v10H11z" fill="${SLATE}"/><path d="M15 14v10M20 14v10M25 14v10" stroke-width=".7"/><path d="M13 24 11 36M27 24l2 12M12 30h16M29 26l8 10M2 37h36"/>`,
  atlanta: `<path d="M20 13c-9 0-13 7-12 14s7 10 12 10 11-3 12-10-3-14-12-14z" fill="${PEACH}"/><path d="M20 14q-2 10 0 22" stroke-width=".8"/><path d="M20 13q2-7 10-8-2 8-10 8z" fill="${SAGE}"/><path d="M20 13 19 8"/>`,
  nashville: `<circle cx="15" cy="30" r="7"/><circle cx="21" cy="24" r="5"/><g stroke="none" fill="${RED}"><circle cx="15" cy="30" r="6.35"/><circle cx="21" cy="24" r="4.35"/></g><path d="M23 22 34 5" stroke-width="2.6"/><path d="M33 3l4 1-2 4-3-1z" fill="#3e2f1c"/><circle cx="17.5" cy="27.5" r="2" fill="#3e2f1c"/><path d="M11 33l3 3" stroke-width="1.6"/>`,
  chicago: `<path d="M11 38V16h6v-6h6v6h6v22z" fill="${SLATE}"/><path d="M17 16h6M18 10V2M22 10V4M6 38h28"/><path d="M14 20v16M20 12v24M26 20v16" stroke-width=".5"/>`,
  dc: `<circle cx="8" cy="33" r="3" fill="${SAGE}"/><circle cx="32" cy="33" r="3" fill="${SAGE}"/><path d="M17 36l1.5-28L20 4l1.5 4L23 36z" fill="${W}"/><path d="M4 37h32"/><path d="M8 39h24" stroke="${SLATE}" stroke-width="1.4"/>`,
  ny: `<path d="M13 38l1-8h12l1 8z" fill="${W}"/><path d="M15 30q1-12 3-16h5q2 5 2 16z" fill="${VERD}"/><circle cx="20.5" cy="11" r="2.4" fill="${VERD}"/><path d="M17.5 9.5l-2-2M19 8.5l-1-2.6M21 8.2V5.5M22.5 8.6l1.2-2.5M23.6 9.8l2-1.6M15.5 17l-2 4 2 1" stroke-width=".9"/><path d="M23 15l4-9" stroke-width="2.2"/><path d="M26 6h3l-1.5 2z" fill="${OCHRE}"/><path d="M27.5 5q-2-2 0-4 2 2 0 4z" fill="${PEACH}"/>`,
  anchorage: `<path d="M2 14q9-8 18-2t18-4M4 20q8-6 16-1t16-3" stroke="${SAGE}" stroke-width="2.2"/><path d="M6 9q7-5 14-1" stroke="${VERD}" stroke-width="1.6"/><path d="M1 37l11-13 5 5 7-9 15 17z" fill="${SLATE}"/><path d="M20 23l4-3 3.5 4-2 .5-1.5-1.5-2 1.5z" fill="${W}"/>`,
  minneapolis: `<path d="M3 30 27 18" stroke-width="2.4"/><path d="M27 18q8-6 10 0t-9 3z" fill="${W}"/><path d="M33 13q-1-6 2-9" stroke="${SAGE}"/><circle cx="33" cy="15" r="4" fill="${RED}"/><path d="M1 37q5-3 10 0t10 0 10 0 9 0" stroke="${SLATE}" stroke-width="1.2"/>`,
  akshardham: `<path d="M20 2.5v4"/><path d="M20 2.5l4.5 1.3L20 5.1z" fill="${RED}" stroke-width=".7"/><path d="M14.5 17Q16 8 20 6.5Q24 8 25.5 17z" fill="${OCHRE}"/><path d="M17 11.5h6M15.8 14.5h8.4" stroke-width=".7"/><path d="M6.5 27v-5.5q0-4.5 4.5-6 4.5 1.5 4.5 6V27M24.5 27v-5.5q0-4.5 4.5-6 4.5 1.5 4.5 6V27" fill="${PEACH}"/><path d="M11 15.5v-2M29 15.5v-2"/><path d="M14.5 17h11v10h-11z" fill="${W}"/><path d="M18 27v-4.5q2-2.5 4 0V27M9.5 27v-2.5q1.5-1.6 3 0V27M27.5 27v-2.5q1.5-1.6 3 0V27" stroke-width=".8"/><path d="M5 27h30v3.5H5zM3 30.5h34V34H3z" fill="${W}"/>`,
  philly: `<path d="M20 4v3"/><path d="M14 7h12"/><path d="M15 9q-1 14-6 21h22q-5-7-6-21z" fill="${OCHRE}"/><path d="M8 30h24v3H8z" fill="${W}"/><path d="M19 12l2 5-1.5 3 2 5" stroke-width=".9"/><circle cx="20" cy="35.5" r="1.8" fill="#3e2f1c"/>`,
  sanjuan: `<path d="M10 22q0-10 10-10t10 10z" fill="${PEACH}"/><path d="M20 8v4"/><circle cx="20" cy="7" r="1.2" fill="#3e2f1c"/><path d="M11 22h18v12H11z" fill="${W}"/><path d="M17 26h6v8h-6z" fill="${SLATE}" stroke-width=".9"/><path d="M2 34h36v4H2z" fill="#a99a80"/><path d="M2 38q4-2 8 0t8 0 8 0 8 0 4 0" stroke="${SLATE}" stroke-width=".9"/>`,
  boston: `<path d="M14 9 5 6M14 11l-9 3M26 9l9-3M26 11l9 3" stroke-width=".8" stroke="${OCHRE}"/><path d="M8 37q3-4 6-2 3-3 6-1 4-2 8 0 3-1 5 3z" fill="#a99a80"/><path d="M16 36l1.5-24h5L24 36z" fill="${W}"/><path d="M17 12h6V8h-6z" fill="${OCHRE}"/><path d="M16.5 8 20 5l3.5 3z" fill="#3e2f1c"/><path d="M19 36v-4h2v4"/>`
};
const CITIES = [{"n": "Seattle", "st": "WA", "x": 97.6, "y": 46.3, "k": "seattle", "ix": 172, "iy": 52, "lm": "Space Needle", "f": "Built for the 1962 World’s Fair, it stands 605 feet over the city."},
  {"n": "Portland", "st": "OR", "x": 79.4, "y": 90.3, "k": "portland", "ix": 35, "iy": 100, "lm": "Mount Hood", "f": "Oregon’s highest peak at 11,249 feet, visible from downtown on a clear day."},
  {"n": "San Francisco", "st": "CA", "x": 34.8, "y": 261.4, "k": "sf", "ix": 25, "iy": 300, "lm": "Golden Gate Bridge", "f": "Opened in 1937 and painted International Orange to stand out in the fog."},
  {"n": "Los Angeles", "st": "CA", "x": 86.8, "y": 363.1, "k": "la", "ix": 52, "iy": 405, "lm": "Palm-lined streets", "f": "Many of the city’s famous palms were planted ahead of the 1932 Olympics."},
  {"n": "San Diego", "st": "CA", "x": 99.7, "y": 397.5, "k": "sd", "ix": 110, "iy": 448, "lm": "San Diego Bay", "f": "Host of the America’s Cup in 1988, 1992 and 1995."},
  {"n": "Las Vegas", "st": "NV", "x": 153, "y": 328.1, "k": "lv", "ix": 165, "iy": 282, "lm": "The Las Vegas sign", "f": "“Welcome to Fabulous Las Vegas” was designed by Betty Willis in 1959."},
  {"n": "Denver", "st": "CO", "x": 342.8, "y": 273.9, "k": "denver", "ix": 398, "iy": 248, "lm": "The Rockies", "f": "The Mile High City: one step of the State Capitol sits at exactly 5,280 feet."},
  {"n": "Austin", "st": "TX", "x": 463.9, "y": 497.4, "k": "austin", "ix": 415, "iy": 522, "lm": "Texas Longhorn", "f": "Mascot of the University of Texas at Austin, where the longhorn is called Bevo."},
  {"n": "Houston", "st": "TX", "x": 510.4, "y": 509.2, "k": "houston", "ix": 530, "iy": 562, "lm": "Space City", "f": "“Houston” was the first word spoken from the Moon, in July 1969."},
  {"n": "Dallas", "st": "TX", "x": 482.9, "y": 440.5, "k": "dallas", "ix": 540, "iy": 425, "lm": "Reunion Tower", "f": "The lit-up ball on the skyline, 561 feet tall, opened in 1978."},
  {"n": "Minneapolis", "st": "MN", "x": 541.9, "y": 161.0, "k": "minneapolis", "ix": 503, "iy": 122, "lm": "Spoonbridge and Cherry", "f": "The giant spoon by Claes Oldenburg and Coosje van Bruggen, in the Sculpture Garden since 1988."},
  {"n": "Chicago", "st": "IL", "x": 638.2, "y": 226.1, "k": "chicago", "ix": 592, "iy": 195, "lm": "Willis Tower", "f": "1,450 feet tall, and the world’s tallest building from 1973 to 1998."},
  {"n": "Nashville", "st": "TN", "x": 665.1, "y": 355.1, "k": "nashville", "ix": 618, "iy": 330, "lm": "Music City", "f": "Home of the Grand Ole Opry, on air since 1925."},
  {"n": "Washington", "st": "DC", "x": 827.4, "y": 267.3, "k": "dc", "ix": 885, "iy": 312, "lm": "Washington Monument", "f": "The 555-foot obelisk on the National Mall, finished in 1884."},
  {"n": "Philadelphia", "st": "PA", "x": 854.2, "y": 237.1, "k": "philly", "ix": 938, "iy": 300, "lm": "Liberty Bell", "f": "Silent since the 1840s, it hangs across the street from Independence Hall."},
  {"n": "Robbinsville", "st": "NJ", "x": 862.6, "y": 229.1, "k": "akshardham", "ix": 953, "iy": 254, "lm": "BAPS Swaminarayan Akshardham", "f": "Dedicated in 2023 and hand-carved from stone, it is one of the largest Hindu temples in the world."},
  {"n": "New York", "st": "NY", "x": 869.7, "y": 215.7, "k": "ny", "ix": 925, "iy": 212, "lm": "Statue of Liberty", "f": "A gift from France, dedicated in New York Harbor in 1886."},
  {"n": "Boston", "st": "MA", "x": 908.7, "y": 167.1, "k": "boston", "ix": 950, "iy": 140, "lm": "Boston Light", "f": "First lit in 1716, the oldest lighthouse station in America."},
  {"n": "Anchorage", "st": "AK", "x": 112.3, "y": 544.3, "k": "anchorage", "ix": 168, "iy": 525, "lm": "Northern lights", "f": "Alaska’s largest city; on clear days Denali, North America’s tallest peak, is visible from town.", "inset": true},
  {"n": "San Juan", "st": "PR", "x": 912.4, "y": 534.7, "k": "sanjuan", "ix": 925, "iy": 480, "lm": "El Morro", "f": "The Spanish fortress has guarded the entrance to San Juan Bay since the 1500s.", "inset": true}];

const G = '#2f5d46', FOREST = '#5f8f6a', ICE = '#e8f0ee', WATER = '#7fa9b8';
const PARK_ICONS = {
  cascades: `<path d="M1 34 9 18l4 5 7-15 6 10 3-4 10 20z" fill="${ICE}"/><path d="M14 22l6-14 6 10M9 18l4 5" stroke-width="1"/><path d="M6 36l3-7 3 7zM30 36l3-8 3 8zM24 37l2.5-6 2.5 6z" fill="${FOREST}"/><path d="M1 37h38"/>`,
  rainier: `<path d="M1 34q8-4 13-14 3-6 6-6t6 6q5 10 13 14z" fill="${ICE}"/><path d="M11 25q3-2 4 1 2-3 5-1 2-3 4 0 3-2 5 1" stroke-width="1"/><path d="M4 37l3-8 3 8zM32 37l3-9 3 9z" fill="${FOREST}"/><path d="M1 37h38"/>`,
  yellowstone: `<path d="M20 30q-3-8-1-14t-3-10q6 3 5 10t2 14" fill="${ICE}"/><path d="M14 14q-4-2-5 1M26 11q4-3 6 0M12 20q-3 0-3 3M28 18q3-1 4 2" stroke-width=".9"/><path d="M8 33q12-6 24 0z" fill="${WATER}"/><path d="M3 37h34M5 36l2-6 2 6zM31 36l2-6 2 6z" fill="${FOREST}"/>`,
  yunque: `<path d="M24 6v24" stroke="${WATER}" stroke-width="3"/><path d="M22 8v20M26 10v18" stroke="${WATER}" stroke-width=".8"/><path d="M12 36q0-10-1-18" /><path d="M11 18q-7-2-10 2M11 18q-6 3-7 9M11 18q6-5 11-3M11 18q7 1 9 6M11 18q0-6 3-9" stroke-width="1"/><path d="M18 34q6-4 14 0q-6 3-14 0z" fill="${WATER}"/><path d="M28 36l3-7 3 7zM2 37h36" fill="${FOREST}"/>`
};
const PARKS = [
  {n: 'North Cascades', st: 'WA', x: 120.9, y: 27.3, ix: 128, iy: 22, k: 'cascades', lm: 'North Cascades National Park', f: 'More than 300 glaciers, the most of any park in the lower 48.'},
  {n: 'Mount Rainier', st: 'WA', x: 101.5, y: 65.1, ix: 120, iy: 80, k: 'rainier', lm: 'Mount Rainier National Park', f: 'At 14,410 feet, the most glaciated peak in the contiguous United States.'},
  {n: 'Yellowstone', st: 'WY', x: 263.2, y: 156, ix: 263, iy: 156, k: 'yellowstone', lm: 'Yellowstone National Park', f: 'The world\u2019s first national park, set aside in 1872. Old Faithful erupts roughly every 90 minutes.'},
  {n: 'El Yunque', st: 'PR', x: 924.6, y: 541.5, ix: 958, iy: 494, k: 'yunque', lm: 'El Yunque National Forest', f: 'The only tropical rainforest in the U.S. National Forest System.'}
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STATES = { WA: 'Washington', OR: 'Oregon', CA: 'California', NV: 'Nevada', AZ: 'Arizona', UT: 'Utah', CO: 'Colorado', TX: 'Texas', LA: 'Louisiana', FL: 'Florida', GA: 'Georgia', TN: 'Tennessee', IL: 'Illinois', AK: 'Alaska', MN: 'Minnesota', PA: 'Pennsylvania', NJ: 'New Jersey', PR: 'Puerto Rico', DC: 'District of Columbia', NY: 'New York', MA: 'Massachusetts' };

// icon symbols, shared by the map, the ledger and the postcards
$('#icon-defs').innerHTML = Object.entries(ICONS).map(([k, v]) =>
  `<symbol id="i-${k}" viewBox="0 0 40 40"><g fill="none" stroke="#3e2f1c" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`).join('') +
  Object.entries(PARK_ICONS).map(([k, v]) =>
  `<symbol id="i-${k}" viewBox="0 0 40 40"><g fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`).join('');
const ALL = [...CITIES, ...PARKS.map(p => ({ ...p, park: true }))];

// the map overlay: route, leader lines, icons straight on the paper, tacks
const S = 34, PS = 30;
const route = 'M' + CITIES.filter(c => !c.inset).map(c => `${c.x} ${c.y}`).join('L');
$('#overlay-marks').innerHTML =
  `<path class="route" d="${route}"/>` +
  ALL.map(c => Math.hypot(c.ix - c.x, c.iy - c.y) > 12 ? `<path class="leader${c.park ? ' leader--park' : ''}" d="M${c.x} ${c.y}L${c.ix} ${c.iy}"/>` : '').join('') +
  ALL.map((c, i) => {
    const s = c.park ? PS : S;
    const mark = c.park
      ? `<circle class="park-dot" cx="${c.x}" cy="${c.y}" r="2.6"/>`
      : `<circle class="tack__shadow" cx="${c.x + 1.5}" cy="${c.y + 2.5}" r="${i ? 5 : 7}"/><circle class="tack" cx="${c.x}" cy="${c.y}" r="${i ? 5 : 7}"/>`;
    return `<g class="spot${c.park ? ' spot--park' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(c.n)}, ${esc(c.lm)}">
    <circle class="spot__glow" cx="${c.ix}" cy="${c.iy}" r="${s * .72}"/>
    <g transform="translate(${c.ix} ${c.iy})"><g class="spot__ic"><use href="#i-${c.k}" x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}"/></g></g>
    ${mark}
    <text class="spot__name" x="${c.ix > 925 ? c.ix + s / 2 : c.ix}" y="${c.iy + s / 2 + (c.park ? 9 : 12)}"${c.ix > 925 ? ' text-anchor="end"' : ''}>${esc(c.park ? c.n : c.n)}</text></g>`;
  }).join('');

// states: name appears on hover
fetch('assets/us-states.json?v=20261217b').then(r => r.json()).then(states => {
  const tip = $('#state-tip'), t = tip.querySelector('text');
  $('#states').innerHTML = states.map(s => `<path d="${s.d}" data-n="${esc(s.n)}" data-x="${s.x}" data-y="${s.y}"/>`).join('');
  $('#states').addEventListener('pointerover', e => {
    const p = e.target.closest('path'); if (!p) return;
    t.textContent = p.dataset.n; t.setAttribute('x', p.dataset.x); t.setAttribute('y', p.dataset.y);
    tip.classList.add('is-on');
  });
  $('#states').addEventListener('pointerleave', () => tip.classList.remove('is-on'));
}).catch(() => {});

// ledger
const row = (c, i) => `<li><button data-i="${i}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#i-${c.k}"/></svg><span><b>${esc(c.n)}</b><small>${esc(c.lm)}</small></span><em>${esc(c.st)}</em></button></li>`;
$('#ledger').innerHTML = CITIES.map(row).join('');
$('#ledger-parks').innerHTML = PARKS.map((p, j) => row(p, CITIES.length + j)).join('');
$('#n-parks').textContent = PARKS.length;
const extra = ['DC', 'PR'];
const states = new Set(ALL.map(c => c.st).filter(s => !extra.includes(s)));
const plus = extra.filter(e => ALL.some(c => c.st === e)).map(e => e === 'PR' ? 'Puerto Rico' : 'DC');
$('#n-plus').textContent = plus.length ? `states, with ${plus.join(' & ')}` : 'states';
$('#n-cities').textContent = CITIES.length;
$('#n-states').textContent = states.size;

// postcard
const dlg = $('#postcard');
let cur = 0;
const show = i => {
  cur = (i + ALL.length) % ALL.length;
  const c = ALL[cur];
  dlg.classList.toggle('pc--park', !!c.park);
  dlg.querySelector('.pc__art use').setAttribute('href', `#i-${c.k}`);
  dlg.querySelector('.pc__stamp use').setAttribute('href', `#i-${c.k}`);
  dlg.querySelector('.pc__city').textContent = c.n;
  dlg.querySelector('.pc__state').textContent = STATES[c.st] || c.st;
  dlg.querySelector('.pc__mark').textContent = `${c.n} · ${c.st}`;
  dlg.querySelector('.pc__lm').textContent = c.lm;
  dlg.querySelector('.pc__fact').textContent = c.f;
  const note = dlg.querySelector('.pc__note');
  note.textContent = c.note || '';
  note.hidden = !c.note;
  const yr = dlg.querySelector('.pc__year');
  yr.textContent = c.year ? `Visited ${c.year}` : '';
  yr.hidden = !c.year;
  dlg.querySelector('.pc__count').textContent = `${cur + 1} of ${ALL.length}`;
  document.querySelectorAll('.spot').forEach(s => s.classList.toggle('is-on', +s.dataset.i === cur));
  if (!dlg.open) dlg.showModal();
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-i]');
  if (t && !dlg.contains(t)) show(+t.dataset.i);
});
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('.spot');
  if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(+t.dataset.i); }
  if (dlg.open && e.key === 'ArrowRight') show(cur + 1);
  if (dlg.open && e.key === 'ArrowLeft') show(cur - 1);
});
$('#pc-prev').addEventListener('click', () => show(cur - 1));
$('#pc-next').addEventListener('click', () => show(cur + 1));
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => document.querySelectorAll('.spot').forEach(s => s.classList.remove('is-on')));
}
