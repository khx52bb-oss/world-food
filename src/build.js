// データと地図を生成する: node src/build.js
// 必要なパッケージ: world-atlas@2.0.2 d3-geo@3.1.1 topojson-client@3.1.0
// 出力: data.json（都市・料理・クイズ・写真クレジット）, map.json（投影済みの世界地図パス）
const fs = require('fs');
const path = require('path');
const { geoNaturalEarth1, geoPath } = require('d3-geo');
const topojson = require('topojson-client');
const C = require('./content.js');
const credits = require('./credits.json');

const W = 1000, H = 500;
const topo = require('world-atlas/countries-110m.json');
const countries = topojson.feature(topo, topo.objects.countries);
countries.features = countries.features.filter(f => f.id !== '010'); // 南極を除く
const proj = geoNaturalEarth1().fitExtent([[4, 4], [W - 4, H - 4]], countries);
const gp = geoPath(proj).digits(1);
const land = gp(countries);
const borders = gp(topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b));

const cities = C.cities.map(([id, name, country, lat, lon, region]) => {
  const [x, y] = proj([lon, lat]);
  return { id, name, country, lat, lon, region, x: +x.toFixed(1), y: +y.toFixed(1) };
});
const dishes = C.dishes.map(([id, name, local, city, kind, type, wiki, lead, detail, trivia]) => {
  const d = { id, name, local, city, kind: kind === 'F' ? 'famous' : 'local', type, lead, trivia };
  if (kind === 'F') d.route = detail.split('|').map(s => { const i = s.indexOf(':'); return [s.slice(0, i), s.slice(i + 1)]; });
  else d.how = detail;
  if (credits[id]) d.credit = { artist: credits[id].artist, license: credits[id].license, page: credits[id].page };
  return d;
});
const tf = C.tf.map(([q, a, e]) => ({ q, a: !!a, e }));
const out = path.join(__dirname, '..');
fs.writeFileSync(path.join(out, 'data.json'), JSON.stringify({ regions: C.regions, types: C.types, cities, dishes, tf }));
fs.writeFileSync(path.join(out, 'map.json'), JSON.stringify({ w: W, h: H, land, borders }));
console.log('cities', cities.length, 'dishes', dishes.length, 'with photo credit', dishes.filter(d => d.credit).length,
  'map KB', (fs.statSync(path.join(out, 'map.json')).size / 1024).toFixed(0), 'data KB', (fs.statSync(path.join(out, 'data.json')).size / 1024).toFixed(0));
