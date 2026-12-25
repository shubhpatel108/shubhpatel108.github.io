import { readFileSync, writeFileSync } from 'fs';
import { feature } from 'topojson-client';
import { geoAlbersUsa, geoContains } from 'd3-geo';
const us = JSON.parse(readFileSync('node_modules/us-atlas/states-10m.json'));
const nation = feature(us, us.objects.nation);
const proj = geoAlbersUsa().scale(1300).translate([487.5, 305]);
const onLand = (x, y) => { const g = proj.invert([x, y]); return g && geoContains(nation, g); };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
// [lon, lat, weight] major metros
const metros = [[-74,40.7,10],[-118.2,34.05,9],[-87.6,41.9,8],[-95.4,29.8,6.5],[-96.8,32.8,6.5],[-75.2,39.95,6],[-77,38.9,6],[-80.2,25.8,6],[-84.4,33.75,6],[-71.06,42.36,6],[-122.4,37.77,6.5],[-112.07,33.45,5],[-117.2,32.7,4.5],[-122.33,47.6,5.5],[-93.27,44.98,4.5],[-104.99,39.74,4.5],[-90.2,38.63,3.5],[-76.6,39.3,3.5],[-82.46,27.95,3.5],[-122.68,45.52,3.5],[-80.84,35.23,3.5],[-121.5,38.58,3],[-98.5,29.42,3.5],[-97.74,30.27,3.5],[-81.38,28.54,3.5],[-83.05,42.33,4.5],[-84.5,39.1,3],[-81.7,41.5,3],[-79.99,40.44,3],[-86.16,39.77,3],[-82.99,39.96,3],[-86.78,36.16,3],[-115.14,36.17,3.5],[-94.58,39.1,3],[-111.89,40.76,3],[-90.07,29.95,2.5],[-87.9,43.04,2.5],[-78.64,35.78,2.5],[-76.29,36.85,2.5],[-73.2,41.2,3],[-71.4,41.82,2],[-72.68,41.76,2],[-73.76,42.65,1.5],[-78.88,42.89,2],[-77.6,43.16,1.5],[-76.15,43.05,1.2],[-85.67,42.96,1.5],[-89.4,43.07,1.4],[-92.0,30.2,1],[-91.15,30.45,1.5],[-90.05,35.15,2.2],[-92.29,34.75,1.4],[-97.5,35.47,2],[-95.99,36.15,1.7],[-96.0,41.26,1.6],[-97.34,37.69,1.4],[-106.65,35.08,1.8],[-110.97,32.22,1.8],[-106.49,31.76,1.6],[-119.77,36.74,1.8],[-121.9,37.34,3.5],[-117.4,47.66,1.4],[-116.2,43.62,1.3],[-123.04,44.94,1.2],[-85.76,38.25,2],[-84.5,38.04,1.2],[-81.03,34.0,1.4],[-79.94,32.78,1.4],[-81.65,30.33,2],[-80.06,26.7,2.4],[-82.0,26.6,1.3],[-86.8,33.52,1.8],[-88.04,30.69,1.2],[-85.3,35.05,1.3],[-83.92,35.96,1.3],[-77.44,37.54,1.8],[-79.79,36.07,1.4],[-80.25,36.1,1.2],[-93.6,41.6,1.5],[-91.53,41.66,.8],[-100.78,46.8,.6],[-96.73,43.55,.8],[-108.5,45.78,.7],[-104.82,41.14,.6],[-105.27,40.01,1.2],[-104.82,38.83,1.8],[-149.9,61.22,1.4],[-157.86,21.31,2]];
let glow = '', dots = '';
for (const [lo, la, w] of metros) {
  const p = proj([lo, la]); if (!p) continue;
  const [x, y] = p;
  glow += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(6 + w * 2.4).toFixed(1)}" fill="url(#cityglow)" opacity="${Math.min(.9, .3 + w * .06).toFixed(2)}"/>`;
  const n = Math.round(w * 22), sig = 2.2 + w * .9;
  for (let i = 0; i < n; i++) {
    const dx = gauss() * sig * (i < n * .35 ? .45 : 1), dy = gauss() * sig * (i < n * .35 ? .45 : 1);
    const X = x + dx, Y = y + dy;
    if (!onLand(X, Y)) continue;
    const core = Math.hypot(dx, dy) < sig * .5;
    dots += `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${(core ? .7 + rnd() * .7 : .35 + rnd() * .5).toFixed(2)}" fill="${core ? '#fff1c9' : '#ffc874'}" opacity="${(core ? .75 + rnd() * .25 : .35 + rnd() * .45).toFixed(2)}"/>`;
  }
}
// scattered small towns
for (let i = 0; i < 900; i++) {
  const X = 30 + rnd() * 920, Y = 20 + rnd() * 560;
  if (!onLand(X, Y)) continue;
  // fewer lights in the empty west
  const lon = proj.invert([X, Y])[0];
  if (lon < -104 && rnd() < .72) continue;
  dots += `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${(.3 + rnd() * .45).toFixed(2)}" fill="#ffcf85" opacity="${(.25 + rnd() * .4).toFixed(2)}"/>`;
}
let stars = '';
for (let i = 0; i < 520; i++) {
  const X = rnd() * 975, Y = rnd() * 610;
  if (onLand(X, Y)) continue;
  const big = rnd() < .06;
  stars += `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${(big ? .9 + rnd() * .5 : .25 + rnd() * .45).toFixed(2)}" fill="#e9eefc" opacity="${(big ? .8 : .2 + rnd() * .5).toFixed(2)}"/>`;
}
// recolour the day map
let s = readFileSync('/home/user/site/assets/travel-map.svg', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('missing ' + a); s = s.split(a).join(b); };
rep('stroke="#efe4c9"', 'stroke="#0b1324"');                 // coast ripple gaps = night sea
rep('stroke="#7a6a4f"', 'stroke="#7f96c2"');                 // coast ripple lines
rep('fill="#e8dab9"', 'fill="#141f36"');                     // land
rep('stroke="#8b7451" stroke-opacity=".2"', 'stroke="#5d77a6" stroke-opacity=".22"'); // land hatch
rep('fill="#8b7451" fill-opacity=".45"', 'fill="#03070f" fill-opacity=".6"');         // mountain shadow side
rep('fill="#efe2c2"', 'fill="#aebbd6" fill-opacity=".55"');  // moonlit mountain face
rep('stroke="#4a3822"', 'stroke="#8ea0c4"');                 // mountain ink
rep('fill="#d9a961" fill-opacity=".38"/>', 'fill="#f2bd62" fill-opacity=".10" stroke="#f2bd62" stroke-opacity=".55" stroke-width=".9"/>');
rep('fill="#d9a961" fill-opacity=".38"', 'fill="#f2bd62" fill-opacity=".10"'); // visited glow
rep('stroke="#56788a"', 'stroke="#4fa3e0"');                 // rivers
rep('stroke="#6b5434" stroke-opacity=".5"', 'stroke="#8ea0c4" stroke-opacity=".45"'); // borders
rep('stroke="#3e2f1c"', 'stroke="#c3cee3"');                 // coastline
const defs = `<radialGradient id="cityglow"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset=".35" stop-color="#ffb24d" stop-opacity=".22"/><stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/></radialGradient>
<radialGradient id="moonlight" cx=".8" cy=".1" r=".9"><stop offset="0" stop-color="#2a3b63" stop-opacity=".55"/><stop offset="1" stop-color="#0b1324" stop-opacity="0"/></radialGradient>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>`;
s = s.replace('<defs>', '<defs>' + defs);
const sky = `<rect width="975" height="610" fill="url(#moonlight)"/><g>${stars}</g>`;
s = s.replace(/(<\/defs>)/, `$1${sky}`);
const moon = `<mask id="crescent"><rect x="-40" y="-40" width="80" height="80" fill="#fff"/><circle cx="6" cy="-4" r="14" fill="#000"/></mask><g transform="translate(905 455)"><circle r="34" fill="url(#cityglow)" opacity=".25"/><circle r="16" fill="#f3ecd6" mask="url(#crescent)"/></g>`;
s = s.replace('</svg>', `<g>${glow}</g><g id="lights">${dots}</g><use href="#lights" filter="url(#soft)" opacity=".6"/>${moon}</svg>`);
writeFileSync(process.argv[2], s);
console.log('bytes', s.length, 'moon on land?', onLand(905, 455));
