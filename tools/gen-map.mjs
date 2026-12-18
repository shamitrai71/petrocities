// Writes map.json: the world land outline and sphere as SVG paths (Natural Earth projection, 1000x520).
// Run from this folder after `npm install`: node gen-map.mjs
import {geoNaturalEarth1,geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import fs from 'fs';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
const land=feature(w,w.objects.land);
const W=1000,H=520;
const p=geoNaturalEarth1().fitExtent([[10,10],[W-10,H-10]],{type:'Sphere'});
const path=geoPath(p);
const d=path(land).replace(/(\d+\.\d)\d+/g,'$1');
const sphere=path({type:'Sphere'}).replace(/(\d+\.\d)\d+/g,'$1');
fs.writeFileSync('map.json',JSON.stringify({W,H,land:d,sphere}));
console.log('map.json written');
