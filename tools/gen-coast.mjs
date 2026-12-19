// Natural Earth 110m land (public domain) -> compact coastline polylines for the 3D globe
import fs from 'fs';import {feature} from 'topojson-client';
const topo=JSON.parse(fs.readFileSync(new URL('./node_modules/world-atlas/land-110m.json',import.meta.url)));
const land=feature(topo,topo.objects.land);const out=[];
for(const f of land.features){const g=f.geometry;const polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
 for(const p of polys)for(const ring of p){const flat=[];for(const [x,y] of ring){flat.push(Math.round(x*10)/10,Math.round(y*10)/10)}if(flat.length>=6)out.push(flat)}}
fs.writeFileSync(process.argv[2],JSON.stringify(out));console.log(out.length,'rings',out.reduce((a,r)=>a+r.length/2,0),'points');
