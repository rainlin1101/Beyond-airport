const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const json=p=>JSON.parse(read('data/'+p+'.json'));
const assets={};function scan(dir){for(const f of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const p=dir+'/'+f.name;if(f.isDirectory())scan(p);else if(/\.(webp|jpe?g|png|svg|mp4)$/i.test(p)){const ext=f.name.split('.').pop().toLowerCase();assets[p.slice(6)]=(ext==='mp4'?'data:video/':'data:image/')+(ext==='svg'?'svg+xml':ext==='jpg'?'jpeg':ext)+';base64,'+fs.readFileSync(path.join(root,p)).toString('base64')}}}scan('media');
function experience(c){
 const result=json(c.experienceFile);
 for(const file of c.experienceParts||[]){
  for(const [key,value] of Object.entries(json(file))){
   result[key]=value&&typeof value==='object'&&!Array.isArray(value)?{...result[key],...value}:value;
  }
 }
 return result;
}
const registry=json('cities'), cities=registry.map(c=>({...c,...Object.fromEntries(['overview','airline','fleet','market','aircraftPhotos','hubs'].filter(k=>c[k+'File']).map(k=>[k,json(c[k+'File'])])),experience:experience(c),flights:json(c.flightFile),connections:json(c.connectionsFile),airports:c.airportFiles.map(json),city:json(c.cityFile),table:json(c.tableFile),photos:json(c.photoFile)}));
const beijingGalleries=Object.fromEntries(['wall','palace','usb'].map(id=>[id,json(id+'-gallery')]));
const payload=JSON.stringify({cities,assets,beijingGalleries,upgradeBaseline:json('phase4-baseline'),routeAirports:json('route-airports'),routeSeason:json('route-season'),land:json('coast')}).replace(/</g,'\\u003c');
const parts={STYLE:['style.css','phase.css','terminal.css','discovery-hub.css','discoveries.css','models.css','hierarchy.css','market.css','destination.css','winter.css','journey.css','guidance.css','identity-features.css','seat-feature.css','city-anatomy.css','snack-anatomy.css','overview.css'].filter(p=>fs.existsSync(path.join(root,p))).map(read).join('\n'),DATA:payload,APP:['auth-adapter.js','app.js','maps.js','chart.js','recipe-scenes.js','cook.js','flight.js','experience.js','terminal.js','models.js','overview.js','hierarchy.js','season-board.js','departures.js','identity-features.js','seat-feature.js','city-anatomy.js','snack-anatomy.js','boarding-culture.js','guidance.js','hub-doors.js','winter.js','discoveries.js','market.js','editor.js','start.js'].map(read).join('\n')};
const html=read('template.html').replace(/\/\*(STYLE|DATA|APP)\*\//g,(_,key)=>parts[key]);
const out=path.resolve(root,process.argv[2]||'dist');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Built '+path.join(out,'index.html')+' ('+Buffer.byteLength(html)+' bytes).');
