// Map x,y for new cities. Usage: node city-xy.mjs '[["id",lat,lng]]'
import {geoNaturalEarth1} from 'd3-geo';
const p=geoNaturalEarth1().fitExtent([[10,10],[990,510]],{type:'Sphere'});
const C=JSON.parse(process.argv[2]);console.log(JSON.stringify(C.map(([id,la,lo])=>{const [x,y]=p([lo,la]);return [id,+x.toFixed(1),+y.toFixed(1)]})));
