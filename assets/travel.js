/* Travel atlas: a world plate that zooms into one plate per country.
   To change places, edit PLATES below. x/y are map coordinates; ix/iy place the
   landmark icon; k picks the icon. Optional per place: year ("2019") and note. */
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
  philly: `<path d="M20 4v3"/><path d="M14 7h12"/><path d="M15 9q-1 14-6 21h22q-5-7-6-21z" fill="${OCHRE}"/><path d="M8 30h24v3H8z" fill="${W}"/><path d="M19 12l2 5-1.5 3 2 5" stroke-width=".9"/><circle cx="20" cy="35.5" r="1.8" fill="#3e2f1c"/>`,
  sanjuan: `<path d="M10 22q0-10 10-10t10 10z" fill="${PEACH}"/><path d="M20 8v4"/><circle cx="20" cy="7" r="1.2" fill="#3e2f1c"/><path d="M11 22h18v12H11z" fill="${W}"/><path d="M17 26h6v8h-6z" fill="${SLATE}" stroke-width=".9"/><path d="M2 34h36v4H2z" fill="#a99a80"/><path d="M2 38q4-2 8 0t8 0 8 0 8 0 4 0" stroke="${SLATE}" stroke-width=".9"/>`,
  boston: `<path d="M14 9 5 6M14 11l-9 3M26 9l9-3M26 11l9 3" stroke-width=".8" stroke="${OCHRE}"/><path d="M8 37q3-4 6-2 3-3 6-1 4-2 8 0 3-1 5 3z" fill="#a99a80"/><path d="M16 36l1.5-24h5L24 36z" fill="${W}"/><path d="M17 12h6V8h-6z" fill="${OCHRE}"/><path d="M16.5 8 20 5l3.5 3z" fill="#3e2f1c"/><path d="M19 36v-4h2v4"/>`,
  school: `<path d="M6 36V19h28v17" fill="${W}"/><path d="M3 19 20 8l17 11z" fill="${OCHRE}"/><path d="M20 8V2.5"/><path d="M20 2.5l5 1.4-5 1.4z" fill="${RED}" stroke-width=".7"/><circle cx="20" cy="14.5" r="2.2" fill="${W}"/><path d="M10 36v-9h5v9M25 36v-9h5v9M18 36v-6h4v6"/><path d="M2 36h36"/>`,
  college: `<path d="M20 9 2 17l18 8 18-8z" fill="${SLATE}"/><path d="M9 20.5v8q11 6 22 0v-8" fill="${W}"/><path d="M36 17v9"/><path d="M34.6 26h2.8l-.6 4h-1.6z" fill="${OCHRE}"/>`,
  mumbai: `<path d="M5 36V16h30v20" fill="${OCHRE}"/><path d="M15 36V25q5-8 10 0v11" fill="${W}"/><path d="M5 16V11h6v5M29 16v-5h6v5" fill="${OCHRE}"/><path d="M5 11q3-5 6 0M29 11q3-5 6 0"/><path d="M14 16v-3h12v3"/><path d="M16.5 13q3.5-5 7 0"/><path d="M8 22h3M29 22h3M8 29h3M29 29h3" stroke-width=".9"/><path d="M2 36h36"/>`,
  delhi: `<path d="M10 37V13h20v24" fill="${W}"/><path d="M15 37V23q5-7 10 0v14" fill="#efe4c9"/><path d="M8 13h24V9H8z" fill="${OCHRE}"/><path d="M12 9V6h16v3"/><path d="M16.5 6q3.5-3.5 7 0"/><path d="M2 37h36"/>`,
  agra: `<path d="M11 36V23h18v13" fill="${W}"/><path d="M13 23q0-10 7-12 7 2 7 12z" fill="${W}"/><path d="M20 11V6"/><circle cx="20" cy="5.2" r=".9"/><path d="M17 36v-7q3-4 6 0v7"/><path d="M5 36V17M35 36V17" stroke-width="1.7"/><path d="M3.8 17q1.2-3.5 2.4 0M33.8 17q1.2-3.5 2.4 0"/><path d="M4 24h2M34 24h2M4 30h2M34 30h2" stroke-width=".8"/><path d="M2 36h36"/>`,
  hyderabad: `<path d="M9 36V15h22v21" fill="${W}"/><path d="M15 36V25q5-8 10 0v11"/><path d="M9 15h22v-3.5H9z" fill="${PEACH}"/><path d="M6 36V8M34 36V8" stroke-width="2.2"/><path d="M4.8 8q1.2-4.5 2.4 0M32.8 8q1.2-4.5 2.4 0"/><path d="M4.5 18h3M32.5 18h3M4.5 27h3M32.5 27h3"/><path d="M2 36h36"/>`,
  bengaluru: `<path d="M4 36V23h32v13" fill="${W}"/><path d="M14 23v-4h12v4" fill="${W}"/><path d="M15 19q0-8 5-9 5 1 5 9z" fill="${SAGE}"/><path d="M20 10V6"/><path d="M8 36V27M12 36V27M16 36V27M24 36V27M28 36V27M32 36V27" stroke-width=".9"/><path d="M5 23q2-4 4 0M31 23q2-4 4 0"/><path d="M2 36h36"/>`,
  chennai: `<path d="M8 36 12 11h16l4 25z" fill="${PEACH}"/><path d="M12 11q8-6 16 0"/><path d="M10.7 18.5h18.6M9.7 25h20.6M8.9 31h22.2" stroke-width=".9"/><path d="M17 36v-5h6v5" fill="${W}"/><path d="M16 8V6M20 7V3.5M24 8V6"/><path d="M2 36h36"/>`,
  indore: `<path d="M7 36V10h26v26z" fill="${PEACH}"/><path d="M7 16h26M7 22h26M7 28h26" stroke-width=".8"/><path d="M11 14.5v-2.5M15.5 14.5v-2.5M20 14.5v-2.5M24.5 14.5v-2.5M29 14.5v-2.5M11 20.5V18M15.5 20.5V18M24.5 20.5V18M29 20.5V18M11 26.5V24M29 26.5V24" stroke-width=".9"/><path d="M15.5 36v-6q4.5-6 9 0v6" fill="${W}"/><path d="M5.5 10h29"/><path d="M9 10V7h4v3M18 10V6h4v4M27 10V7h4v3" fill="${OCHRE}"/><path d="M2 36h36"/>`,
  mysore: `<path d="M5 36V22h30v14z" fill="${W}"/><path d="M14 22v-7h12v7" fill="${W}"/><path d="M14.5 15q5.5-9 11 0z" fill="${RED}"/><path d="M20 8.2V5"/><path d="M5 22q2.5-5 5 0M30 22q2.5-5 5 0" fill="${RED}"/><path d="M7.5 17v-2M32.5 17v-2"/><path d="M9 36v-5q2-3 4 0v5M17.5 36v-6q2.5-3.5 5 0v6M27 36v-5q2-3 4 0v5" fill="${OCHRE}"/><path d="M5 27h30" stroke-width=".7"/><path d="M2 36h36"/>`,
  goa: `<path d="M8 36V17h24v19z" fill="${RED}"/><path d="M12 17v-5h16v5z" fill="${RED}"/><path d="M15 12l5-4.2 5 4.2z" fill="${RED}"/><path d="M20 7.8V3M18.3 4.6h3.4"/><path d="M8 24h24" stroke-width=".7"/><path d="M11.5 22v-3M28.5 22v-3M11.5 31v-3.5M28.5 31v-3.5M20 15.5v-2" stroke-width=".9"/><path d="M17 36v-6.5q3-3.6 6 0V36" fill="${W}"/><path d="M2 36h36"/>`,
  singapore: `<path d="M7.6 13.6q-5 3.6-5.2 14" stroke="${SLATE}" stroke-dasharray="1.6 1.8"/><path d="M14 18q1.6 9 6.6 13.6h7.6q3.4-3.4 2.2-8.4-.8-3.6 1.8-5.8l3.4-3.2-5.4.6q-3.6 1.8-4.4 6.4-.6 3.2-2.6 4.2-3-1.4-4-5.6l-.4-2.6z" fill="${W}"/><path d="M19 23.6q2 1 4 0M20.4 27.6q2 1 4 0" stroke-width=".7"/><path d="M22.0 11.0L20.0 13.1L19.9 15.9L17.1 16.0L15.0 18.0L12.9 16.0L10.1 15.9L10.0 13.1L8.0 11.0L10.0 8.9L10.1 6.1L12.9 6.0L15.0 4.0L17.1 6.0L19.9 6.1L20.0 8.9z" fill="${OCHRE}" stroke-width=".8"/><circle cx="14" cy="11.6" r="4.2" fill="${W}"/><path d="M10 12.4h-2.2M10 13.6l-1.8 1.4" stroke-width="1"/><circle cx="13" cy="10.2" r=".8" fill="currentColor" stroke="none"/><path d="M11 36v-4.4h20V36" fill="${W}"/><path d="M3 36h34"/>`,
  bali: `<path d="M5 36v-6h2.4v-5h2.4v-5.5h2.4v-6h2.4V8h2.4v28z" fill="${PEACH}"/><path d="M35 36v-6h-2.4v-5h-2.4v-5.5h-2.4v-6h-2.4V8h-2.4v28z" fill="${PEACH}"/><path d="M17 36h6"/><path d="M2 36h36"/><path d="M19 30q1-3 2 0" stroke-width=".8"/>`,
};
const G = '#2f5d46', FOREST = '#5f8f6a', ICE = '#e8f0ee', WATER = '#7fa9b8';
const PARK_ICONS = {
  cascades: `<path d="M1 34 9 18l4 5 7-15 6 10 3-4 10 20z" fill="${ICE}"/><path d="M14 22l6-14 6 10M9 18l4 5" stroke-width="1"/><path d="M6 36l3-7 3 7zM30 36l3-8 3 8zM24 37l2.5-6 2.5 6z" fill="${FOREST}"/><path d="M1 37h38"/>`,
  rainier: `<path d="M1 34q8-4 13-14 3-6 6-6t6 6q5 10 13 14z" fill="${ICE}"/><path d="M11 25q3-2 4 1 2-3 5-1 2-3 4 0 3-2 5 1" stroke-width="1"/><path d="M4 37l3-8 3 8zM32 37l3-9 3 9z" fill="${FOREST}"/><path d="M1 37h38"/>`,
  yellowstone: `<path d="M20 30q-3-8-1-14t-3-10q6 3 5 10t2 14" fill="${ICE}"/><path d="M14 14q-4-2-5 1M26 11q4-3 6 0M12 20q-3 0-3 3M28 18q3-1 4 2" stroke-width=".9"/><path d="M8 33q12-6 24 0z" fill="${WATER}"/><path d="M3 37h34M5 36l2-6 2 6zM31 36l2-6 2 6z" fill="${FOREST}"/>`,
  yunque: `<path d="M24 6v24" stroke="${WATER}" stroke-width="3"/><path d="M22 8v20M26 10v18" stroke="${WATER}" stroke-width=".8"/><path d="M12 36q0-10-1-18" /><path d="M11 18q-7-2-10 2M11 18q-6 3-7 9M11 18q6-5 11-3M11 18q7 1 9 6M11 18q0-6 3-9" stroke-width="1"/><path d="M18 34q6-4 14 0q-6 3-14 0z" fill="${WATER}"/><path d="M28 36l3-7 3 7zM2 37h36" fill="${FOREST}"/>`
};
const SAFFRON = '#9a4317';
const SACRED_ICONS = {
  tirupati: `<path d="M9 36v-8h22v8" fill="${OCHRE}"/><path d="M12 28v-6h16v6" fill="${OCHRE}"/><path d="M15 22v-5h10v5" fill="${OCHRE}"/><path d="M14.5 17q5.5-9 11 0z" fill="${OCHRE}"/><path d="M20 8.6V4.5"/><path d="M18.2 6.2 20 4.5l1.8 1.7"/><path d="M12 31.5h4M24 31.5h4" stroke-width=".8"/><path d="M18 36v-4.5q2-2.6 4 0V36" fill="${W}"/><path d="M2 36h36"/>`,
  akshardham: `<path d="M20 2.5v4"/><path d="M20 2.5l4.5 1.3L20 5.1z" fill="${RED}" stroke-width=".7"/><path d="M14.5 17Q16 8 20 6.5Q24 8 25.5 17z" fill="${OCHRE}"/><path d="M17 11.5h6M15.8 14.5h8.4" stroke-width=".7"/><path d="M6.5 27v-5.5q0-4.5 4.5-6 4.5 1.5 4.5 6V27M24.5 27v-5.5q0-4.5 4.5-6 4.5 1.5 4.5 6V27" fill="${PEACH}"/><path d="M11 15.5v-2M29 15.5v-2"/><path d="M14.5 17h11v10h-11z" fill="${W}"/><path d="M18 27v-4.5q2-2.5 4 0V27M9.5 27v-2.5q1.5-1.6 3 0V27M27.5 27v-2.5q1.5-1.6 3 0V27" stroke-width=".8"/><path d="M5 27h30v3.5H5zM3 30.5h34V34H3z" fill="${W}"/>`
};
const PARKS = [
  {n: 'North Cascades', st: 'WA', x: 120.9, y: 27.3, ix: 128, iy: 22, k: 'cascades', lm: 'North Cascades National Park', f: 'More than 300 glaciers, the most of any park in the lower 48.'},
  {n: 'Mount Rainier', st: 'WA', x: 101.5, y: 65.1, ix: 120, iy: 80, k: 'rainier', lm: 'Mount Rainier National Park', f: 'At 14,410 feet, the most glaciated peak in the contiguous United States.'},
  {n: 'Yellowstone', st: 'WY', x: 263.2, y: 156, ix: 263, iy: 156, k: 'yellowstone', lm: 'Yellowstone National Park', f: 'The world\u2019s first national park, set aside in 1872. Old Faithful erupts roughly every 90 minutes.'},
  {n: 'El Yunque', st: 'PR', x: 924.6, y: 541.5, ix: 958, iy: 494, k: 'yunque', lm: 'El Yunque National Forest', f: 'The only tropical rainforest in the U.S. National Forest System.'}
];
const V = '?v=20261218b';
const STATES = { WA: 'Washington', OR: 'Oregon', CA: 'California', NV: 'Nevada', AZ: 'Arizona', UT: 'Utah', CO: 'Colorado', TX: 'Texas', LA: 'Louisiana', FL: 'Florida', GA: 'Georgia', TN: 'Tennessee', IL: 'Illinois', AK: 'Alaska', MN: 'Minnesota', PA: 'Pennsylvania', NJ: 'New Jersey', PR: 'Puerto Rico', DC: 'District of Columbia', NY: 'New York', MA: 'Massachusetts' };

const PLATES = {
  usa: { name: 'The United States', icon: 'seattle', short: 'United States', stamp: 'USA', from: 'from Seattle', map: 'assets/travel-map-night.svg', W: 975, H: 610, hover: 'assets/us-states.json',
    cities: [{"n": "Seattle", "st": "WA", "x": 97.6, "y": 46.3, "k": "seattle", "ix": 172, "iy": 52, "lm": "Space Needle", "f": "Built for the 1962 World’s Fair, it stands 605 feet over the city.", "home": true},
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
    {"n": "New York", "st": "NY", "x": 869.7, "y": 215.7, "k": "ny", "ix": 925, "iy": 212, "lm": "Statue of Liberty", "f": "A gift from France, dedicated in New York Harbor in 1886."},
    {"n": "Boston", "st": "MA", "x": 908.7, "y": 167.1, "k": "boston", "ix": 950, "iy": 140, "lm": "Boston Light", "f": "First lit in 1716, the oldest lighthouse station in America."},
    {"n": "Anchorage", "st": "AK", "x": 112.3, "y": 544.3, "k": "anchorage", "ix": 168, "iy": 525, "lm": "Northern lights", "f": "Alaska’s largest city; on clear days Denali, North America’s tallest peak, is visible from town.", "inset": true},
    {"n": "San Juan", "st": "PR", "x": 912.4, "y": 534.7, "k": "sanjuan", "ix": 925, "iy": 480, "lm": "El Morro", "f": "The Spanish fortress has guarded the entrance to San Juan Bay since the 1500s.", "inset": true}],
    parks: PARKS,
    sacred: [{"n": "Akshardham", "st": "NJ", "x": 862.6, "y": 229.1, "k": "akshardham", "ix": 953, "iy": 254, "lm": "BAPS Swaminarayan Akshardham, Robbinsville", "f": "Dedicated in 2023 and hand-carved from stone, it is one of the largest Hindu temples in the world.", "sn": "New Jersey"}] },
  india: { name: 'India', icon: 'agra', short: 'India', stamp: 'INDIA', from: 'home', map: 'assets/india-map.svg', W: 975, H: 780, hover: 'assets/india-states.json',
    cities: [{"n": "Ahmedabad", "st": "GJ", "sn": "Gujarat", "x": 274, "y": 386.9, "k": "school", "ix": 214, "iy": 440, "lm": "SGVP International School", "f": "Where I went to school: first rank in ISC, 2012, and school captain.", "home": true},
    {"n": "Gandhinagar", "st": "GJ", "sn": "Gujarat", "x": 275.3, "y": 382.6, "k": "college", "ix": 222, "iy": 330, "lm": "DA-IICT", "f": "Where I studied for my B.Tech in Information & Communication Technology, 2012–2016."},
    {"n": "Delhi", "st": "DL", "sn": "Delhi", "x": 369.4, "y": 259.1, "k": "delhi", "ix": 318, "iy": 232, "lm": "India Gate", "f": "A 42-metre war memorial arch on Kartavya Path, completed in 1931."},
    {"n": "Agra", "st": "UP", "sn": "Uttar Pradesh", "x": 385.8, "y": 292.6, "k": "agra", "ix": 446, "iy": 318, "lm": "Taj Mahal", "f": "Built in white marble by Shah Jahan in the 1600s; a UNESCO World Heritage Site."},
    {"n": "Indore", "st": "MP", "sn": "Madhya Pradesh", "x": 341.6, "y": 393.7, "k": "indore", "ix": 341.6, "iy": 393.7, "lm": "Rajwada", "f": "The seven-storey palace gateway of the Holkar rulers, at the heart of the old city."},
    {"n": "Hyderabad", "st": "TS", "sn": "Telangana", "x": 395.6, "y": 510.6, "k": "hyderabad", "ix": 462, "iy": 482, "lm": "Charminar", "f": "The four-minaret monument at the heart of the old city, built in 1591."},
    {"n": "Chennai", "st": "TN", "sn": "Tamil Nadu", "x": 432.3, "y": 602.3, "k": "chennai", "ix": 498, "iy": 588, "lm": "Kapaleeshwarar Temple", "f": "Its towering, sculpted gopuram rises over Mylapore, one of the city’s oldest neighbourhoods."},
    {"n": "Bengaluru", "st": "KA", "sn": "Karnataka", "x": 377.3, "y": 604.7, "k": "bengaluru", "ix": 318, "iy": 640, "lm": "Vidhana Soudha", "f": "The granite seat of Karnataka’s legislature, completed in 1956."},
    {"n": "Mysore", "st": "KA", "sn": "Karnataka", "x": 357.6, "y": 618.9, "k": "mysore", "ix": 357.6, "iy": 618.9, "lm": "Mysore Palace", "f": "The Wodeyar kings' Indo-Saracenic palace, lit by nearly 100,000 bulbs on Sunday evenings and during Dasara."},
    {"n": "Goa", "st": "GA", "sn": "Goa", "x": 299.8, "y": 551.2, "k": "goa", "ix": 299.8, "iy": 551.2, "lm": "Basilica of Bom Jesus", "f": "A UNESCO World Heritage church in Old Goa, consecrated in 1605, that holds the relics of St. Francis Xavier."},
    {"n": "Mumbai", "st": "MH", "sn": "Maharashtra", "x": 280.3, "y": 473.9, "k": "mumbai", "ix": 212, "iy": 500, "lm": "Gateway of India", "f": "Built in 1924 on the waterfront at Apollo Bunder, overlooking the Arabian Sea."}],
    parks: [],
    sacred: [{"n": "Tirupati", "st": "AP", "sn": "Andhra Pradesh", "x": 413.3, "y": 589.6, "k": "tirupati", "ix": 413.3, "iy": 589.6, "lm": "Sri Venkateswara Temple, Tirumala", "f": "Set on the Tirumala hills, it is one of the most visited pilgrimage sites in the world."}, {"n": "Akshardham", "st": "DL", "sn": "Delhi", "x": 377.8, "y": 259.1, "k": "akshardham", "ix": 428, "iy": 238, "lm": "Swaminarayan Akshardham, Delhi", "f": "Opened in 2005 on the banks of the Yamuna, carved from pink sandstone and white marble."}] },
  sea: { name: 'Singapore & Bali', icon: 'singapore', route: false, short: 'Singapore & Bali', stamp: 'ASIA', from: 'Southeast Asia', map: 'assets/sea-map.svg', W: 975, H: 610,
    cities: [{"n": "Singapore", "st": "SG", "sn": "Singapore", "x": 342.8, "y": 209.2, "k": "singapore", "ix": 418, "iy": 262, "lm": "The Merlion", "f": "Half lion, half fish, the 8.6-metre Merlion has spouted water into Marina Bay since 1972.", "co": "SINGAPORE"},
    {"n": "Bali", "st": "BA", "sn": "Bali, Indonesia", "x": 736.5, "y": 553.2, "k": "bali", "ix": 812, "iy": 488, "lm": "Candi bentar", "f": "Bali’s split gates mark the entrance to temples and palaces across the island.", "co": "INDONESIA"}],
    parks: [], sacred: [] }
};
const WORLD_BOX = {"usa": [[180, 88], [336, 196]], "india": [[658.5, 139.6], [728, 230]], "sea": [[731.8, 229.5], [848.9, 280.4]]};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sym = (set, stroke) => Object.entries(set).map(([k, v]) =>
  `<symbol id="i-${k}" viewBox="0 0 40 40"><g fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`).join('');
$('#icon-defs').innerHTML = sym(ICONS, '#3e2f1c') + sym(PARK_ICONS, G) + sym(SACRED_ICONS, SAFFRON);

// every place on a plate, in postcard order: cities, then special mentions, then parks
for (const [id, p] of Object.entries(PLATES)) {
  p.id = id;
  p.all = [...p.cities, ...p.sacred.map(s => ({ ...s, sacred: true })), ...p.parks.map(s => ({ ...s, park: true }))];
}

// ---------- drawing a plate ----------
const S = 34, PS = 30;
// Icons sit right on their place. Where places crowd together (Ahmedabad and
// Gandhinagar, Philadelphia and New York), they are nudged apart just enough not to overlap.
function placeIcons(p) {
  // each mark is a box: the icon, plus its always-visible name for parks
  const pts = p.all.map(c => {
    const s = c.park || c.sacred ? PS : S;
    const w = c.park ? Math.max(s, c.n.length * 6.4) : s, h = c.park ? s + 18 : s;
    return { x: c.x, y: c.y, ox: c.x, oy: c.y, w: w + 4, h: h + 4, dy: c.park ? 9 : 0 };
  });
  for (let it = 0; it < 300; it++) {
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j];
      const dx = b.x - a.x, dy = (b.y + b.dy) - (a.y + a.dy);
      const ox = (a.w + b.w) / 2 - Math.abs(dx), oy = (a.h + b.h) / 2 - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      if (ox < oy) { const m = (ox / 2) * (dx < 0 ? -1 : 1) || ox / 2; a.x -= m; b.x += m; }
      else { const m = (oy / 2) * (dy < 0 ? -1 : 1) || oy / 2; a.y -= m; b.y += m; }
    }
    pts.forEach(q => { q.x += (q.ox - q.x) * .02; q.y += (q.oy - q.y) * .02;
      q.x = Math.min(p.W - q.w / 2, Math.max(q.w / 2, q.x)); q.y = Math.min(p.H - q.h / 2, Math.max(q.h / 2 - q.dy, q.y)); });
  }
  return pts;
}
function drawPlate(p) {
  const el = $(`[data-plate="${p.id}"]`);
  const marks = $('.marks', el);
  const pos = placeIcons(p);
  const at = c => pos[p.all.indexOf(c)];
  const route = 'M' + p.cities.filter(c => !c.inset).map(c => `${at(c).x.toFixed(1)} ${at(c).y.toFixed(1)}`).join('L');
  marks.innerHTML =
    (p.cities.length > 1 && p.route !== false ? `<path class="route" d="${route}"/>` : '') +
    p.all.map((c, i) => {
      const s = c.park || c.sacred ? PS : S, kind = c.park ? ' spot--park' : c.sacred ? ' spot--sacred' : '';
      const x = +pos[i].x.toFixed(1), y = +pos[i].y.toFixed(1);
      const edge = x > p.W - 50;
      return `<g class="spot${kind}${c.home ? ' spot--home' : ''}" data-p="${p.id}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(c.n)}, ${esc(c.lm)}">
      <circle class="spot__glow" cx="${x}" cy="${y}" r="${s * .72}"/>
      <g transform="translate(${x} ${y})"><g class="spot__ic"><use href="#i-${c.k}" x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}"/></g></g>
      <text class="spot__name" x="${edge ? x + s / 2 : x}" y="${y + s / 2 + (c.park || c.sacred ? 9 : 12)}"${edge ? ' text-anchor="end"' : ''}>${esc(c.n)}</text></g>`;
    }).join('');
  // region names on hover
  if (p.hover) fetch(p.hover + V).then(r => r.json()).then(list => {
    const g = $('.regions', el), tip = $('.region-tip', el), t = $('text', tip);
    g.innerHTML = list.map(s => `<path d="${s.d}" data-n="${esc(s.n)}" data-x="${s.x}" data-y="${s.y}"/>`).join('');
    g.addEventListener('pointerover', e => {
      const q = e.target.closest('path'); if (!q) return;
      t.textContent = q.dataset.n; t.setAttribute('x', q.dataset.x); t.setAttribute('y', q.dataset.y);
      tip.classList.add('is-on');
    });
    g.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
  }).catch(() => {});
  // the tally under the map
  const n = (k, one, many) => k ? `<span><b>${k}</b> ${k === 1 ? one : many}</span>` : '';
  const regions = new Set(p.all.map(c => c.sn || c.st));
  let mid = '';
  if (p.id === 'usa') {
    const extra = ['DC', 'PR'], st = new Set(p.all.map(c => c.st).filter(s => !extra.includes(s)));
    mid = `<span><b>${st.size}</b> <i>states, with DC &amp; Puerto Rico</i></span>`;
  } else if (p.id === 'india') {
    const st = new Set(p.all.map(c => c.st).filter(s => s !== 'DL'));
    mid = `<span><b>${st.size}</b> <i>states, with Delhi</i></span>`;
  } else mid = `<span><b>${new Set(p.all.map(c => c.co)).size}</b> countries</span>`;
  $('.tally', el).innerHTML = n(p.cities.length, p.id === 'sea' ? 'place' : 'city', p.id === 'sea' ? 'places' : 'cities') + mid +
    n(p.sacred.length, 'special mention', 'special mentions') + n(p.parks.length, 'park or forest', 'parks &amp; forests');
}
Object.values(PLATES).forEach(drawPlate);
$$('.plate__back').forEach(a => {
  const [[x0, y0], [x1, y1]] = WORLD_BOX[a.closest('[data-plate]').dataset.plate];
  $('.locator__mark', a).innerHTML = `<rect x="${x0 - 6}" y="${y0 - 6}" width="${x1 - x0 + 12}" height="${y1 - y0 + 12}" rx="6"/>`;
});

// ---------- the world plate ----------
{
  const tot = k => Object.values(PLATES).reduce((a, p) => a + p[k].length, 0);
  const el = $('[data-plate="world"]');
  $('.tally', el).innerHTML = `<span><b>4</b> countries</span><span><b>${tot('cities')}</b> cities &amp; places</span><span><b>${tot('sacred')}</b> special mentions</span><span><b>${tot('parks')}</b> parks &amp; forests</span>`;
  $$('.country-count', el).forEach(t => { const p = PLATES[t.dataset.count]; t.textContent = `${p.cities.length} ${p.id === 'sea' ? 'places' : 'cities'}${p.parks.length ? ` · ${p.parks.length} parks` : ''}`; });
}

// ---------- ledger: postcards of the plate on show, or the atlas index ----------
const row = (p, c, i) => `<li><button data-p="${p.id}" data-i="${i}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#i-${c.k}"/></svg><span><b>${esc(c.n)}</b><small>${esc(c.lm)}</small></span><em>${esc(c.st)}</em></button></li>`;
function drawLedger(id) {
  const box = $('#ledger-box');
  if (id === 'world') {
    box.innerHTML = `<h2>The atlas</h2><ol class="atlas-index">${Object.values(PLATES).map(p => `<li><a href="#${p.id}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#i-${p.icon}"/></svg><span><b>${esc(p.short)}</b><small>${p.cities.map(c => esc(c.n)).slice(0, 5).join(' · ')}${p.cities.length > 5 ? ' …' : ''}</small></span><em>${p.all.length}</em></a></li>`).join('')}</ol>`;
    return;
  }
  const p = PLATES[id], idx = c => p.all.indexOf(c);
  const group = (title, list, cls = '') => list.length ? `<h2 class="${cls}">${title}</h2><ol class="ledger ${cls}">${list.map(c => row(p, c, idx(c))).join('')}</ol>` : '';
  box.innerHTML = group(`The postcards <small>· ${esc(p.short)}</small>`, p.all.filter(c => !c.park && !c.sacred)) +
    group('Special mentions', p.all.filter(c => c.sacred), 'ledger--sacred') +
    group('Parks &amp; forests', p.all.filter(c => c.park), 'ledger--parks');
}

// ---------- moving between plates ----------
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const plateEl = id => $(`[data-plate="${id}"]`);
let current = 'world', busy = Promise.resolve();
function zoomTransform(chart, id) {
  const k = chart.clientWidth / 975, [[x0, y0], [x1, y1]] = WORLD_BOX[id];
  const s = Math.min(975 / (x1 - x0), 500 / (y1 - y0)) * .82, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return `translate(${(487.5 - cx * s) * k}px, ${(250 - cy * s) * k}px) scale(${s})`;
}
function markTabs(id) {
  $$('.atlas-tabs a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
  drawLedger(id);
  document.title = (id === 'world' ? 'Travel atlas' : PLATES[id].short + ' · Travel atlas') + ' — Shubham Patel';
}
async function go(to, animate = true) {
  if (!plateEl(to)) to = 'world';
  if (to === current) return;
  const from = current, a = plateEl(from), b = plateEl(to);
  current = to; markTabs(to);
  if (dlg.open) dlg.close();
  const top = $('.wall').getBoundingClientRect().top;
  if (top < -40) scrollTo({ top: scrollY + top - 70, behavior: reduce ? 'auto' : 'smooth' });
  if (!animate || reduce) { a.hidden = true; b.hidden = false; return; }
  if (from === 'world') {                          // fly into a country
    const chart = $('.chart', a);
    a.classList.add('is-zooming');
    chart.style.transition = 'transform .85s cubic-bezier(.55,.05,.25,1), opacity .3s ease .6s';
    chart.style.transform = zoomTransform(chart, to); chart.style.opacity = '0';
    await wait(880);
    a.hidden = true; a.classList.remove('is-zooming'); chart.style.transition = 'none'; chart.style.transform = ''; chart.style.opacity = '';
    b.classList.add('is-entering'); b.hidden = false; b.offsetWidth; b.classList.remove('is-entering');
  } else if (to === 'world') {                     // pull back out to the world
    a.classList.add('is-leaving'); await wait(220); a.hidden = true; a.classList.remove('is-leaving');
    const chart = $('.chart', b);
    b.hidden = false; b.classList.add('is-zooming');
    chart.style.transition = 'none'; chart.style.transform = zoomTransform(chart, from); chart.style.opacity = '0';
    chart.offsetWidth;
    chart.style.transition = 'transform .8s cubic-bezier(.55,.05,.25,1), opacity .35s ease';
    chart.style.transform = ''; chart.style.opacity = '';
    await wait(820); b.classList.remove('is-zooming'); chart.style.transition = '';
  } else {                                         // country to country
    a.classList.add('is-leaving'); await wait(220); a.hidden = true; a.classList.remove('is-leaving');
    b.classList.add('is-entering'); b.hidden = false; b.offsetWidth; b.classList.remove('is-entering');
  }
}
const route = () => { const id = location.hash.slice(1); busy = busy.then(() => go(PLATES[id] ? id : 'world')); };
addEventListener('hashchange', route);
{ // first paint: open straight onto the plate in the address, no animation
  const id = location.hash.slice(1);
  if (PLATES[id]) { plateEl('world').hidden = true; plateEl(id).hidden = false; current = id; }
  markTabs(current);
}
// The plane flies Ahmedabad → Seattle, drawn by script so it behaves the same in every browser.
// On its first landing it opens the US map for visitors who haven't touched anything yet
// (many didn't realise the countries can be opened); after that it just keeps flying.
{
  const path = $('#flight'), plane = $('.plane');
  const FLIGHT = 12800;                       // ms per crossing
  let touched = false, landed = false;
  // Only a deliberate interaction with the atlas itself cancels the tour (not a stray click elsewhere).
  const stage = $('.chart--world');
  ['pointerdown', 'keydown'].forEach(t => stage && stage.addEventListener(t, () => { touched = true; }, { capture: true }));
  const land = () => {
    if (landed) return;
    if (document.hidden) return;              // wait until the tab is actually being looked at
    landed = true;
    const r = stage.getBoundingClientRect();
    const mapInView = r.top < innerHeight && r.bottom > 0;
    if (!touched && current === 'world' && mapInView) location.hash = 'usa';
  };
  if (path && plane) {
    const L = path.getTotalLength();
    let t = 0, last = null;
    const step = now => {
      if (last !== null && !document.hidden) t += Math.min(now - last, 100);
      last = now;
      if (t >= FLIGHT) land();
      if (current === 'world') {
        const d = ((t % FLIGHT) / FLIGHT) * L;
        const p = path.getPointAtLength(d), q = path.getPointAtLength(Math.min(L, d + 1));
        const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
        plane.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  } else setTimeout(land, FLIGHT);
}
$$('[data-plate="world"] [data-go]').forEach(g => {
  g.addEventListener('click', () => { location.hash = g.dataset.go; });
  g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.hash = g.dataset.go; } });
});

// ---------- postcard ----------
const dlg = $('#postcard');
let pc = { p: null, i: 0 };
const show = (pid, i) => {
  const p = PLATES[pid], all = p.all;
  i = (i + all.length) % all.length; pc = { p: pid, i };
  const c = all[i];
  dlg.classList.toggle('pc--park', !!c.park);
  dlg.classList.toggle('pc--sacred', !!c.sacred);
  $('.pc__art use', dlg).setAttribute('href', `#i-${c.k}`);
  $('.pc__stamp use', dlg).setAttribute('href', `#i-${c.k}`);
  const stamp = $('.pc__stamp span', dlg); stamp.textContent = c.co || p.stamp; stamp.classList.toggle('is-long', stamp.textContent.length > 6);
  $('.pc__city', dlg).textContent = c.n;
  $('.pc__state', dlg).textContent = c.sn || STATES[c.st] || c.st;
  $('.pc__mark', dlg).textContent = `${c.n} · ${c.st}`;
  $('.pc__lm', dlg).textContent = c.lm;
  $('.pc__fact', dlg).textContent = c.f;
  const note = $('.pc__note', dlg); note.textContent = c.note || ''; note.hidden = !c.note;
  const yr = $('.pc__year', dlg); yr.textContent = c.year ? `Visited ${c.year}` : ''; yr.hidden = !c.year;
  $('.pc__count', dlg).textContent = `${i + 1} of ${all.length}`;
  $$('.spot').forEach(s => s.classList.toggle('is-on', s.dataset.p === pid && +s.dataset.i === i));
  if (!dlg.open) dlg.showModal();
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-p][data-i]');
  if (t && !dlg.contains(t)) show(t.dataset.p, +t.dataset.i);
});
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('.spot');
  if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(t.dataset.p, +t.dataset.i); }
  if (dlg.open && e.key === 'ArrowRight') show(pc.p, pc.i + 1);
  if (dlg.open && e.key === 'ArrowLeft') show(pc.p, pc.i - 1);
});
$('#pc-prev').addEventListener('click', () => show(pc.p, pc.i - 1));
$('#pc-next').addEventListener('click', () => show(pc.p, pc.i + 1));
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => $$('.spot').forEach(s => s.classList.remove('is-on')));
}
