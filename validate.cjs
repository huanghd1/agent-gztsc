const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir('public');
const read=f=>fs.readFileSync(f,'utf8');
const js=[...read('index.html').matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1].split('?')[0]).filter(f=>!['app.js','exhibits.js','sources.js','feed.js'].includes(f)).map(read).join('\n');
const result=vm.runInNewContext(js+';({todayGroups,liveSlate,variants})',{URL}, {timeout:5000});
const {todayGroups,liveSlate,variants}=result;
assert.deepEqual(Array.from(todayGroups,g=>g.length),[5,5,5]);
assert.equal(new Set(todayGroups.flat().map(p=>p.id)).size,15);
for(const p of todayGroups.flat()){
 let count=0;
 for(const [f] of p.media){
  assert(fs.existsSync(f)&&fs.statSync(f).size>100);
  if(/\.(png|jpg|jpeg|webp)$/i.test(f))count++;
  for(const v of variants[f]||[])assert(fs.existsSync(v));
 }
 assert(count>0);
}
console.log(todayGroups.map(g=>g.map(p=>p.name)));
fs.writeFileSync('date.json',JSON.stringify({date:liveSlate.date}));
const stamp=process.env.GITHUB_RUN_ID||Date.now();
fs.writeFileSync('index.html',read('index.html').replace(/(today\.js|style\.css|app\.js|slate\.js|field-guide\.js)(\?v=\d+)?"/g,'$1?v='+stamp+'"'));

