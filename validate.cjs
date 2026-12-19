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
const html=read('index.html');
const scriptTags=[...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)];
const bundle=scriptTags.map(m=>read(m[1].split('?')[0])).join('\n;\n');
new vm.Script(bundle);
fs.writeFileSync('portfolio.js',bundle);
const pics=todayGroups.flat().map(p=>p.media.find(([f])=>/\.(jpg|jpeg|png|webp)$/i.test(f)&&!p.animated?.includes(f))[0]);
const thumbs=require('node:child_process').execFileSync('python',['../covers.py'],{encoding:'utf8',input:JSON.stringify(pics),maxBuffer:2e6}).trim().split(/\r?\n/);
assert.equal(thumbs.length,15);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const gallery=todayGroups.map((group,i)=>{
 const cards=group.map((p,j)=>{
  const n=i*5+j;
  const label=p.edition===12?p.desc:'馆内回选 · '+p.type;
  return '<a class="dailyCard" href="#'+esc(p.id)+'"><img src="'+thumbs[n]+'" data-file="'+esc(pics[n])+'" alt="'+esc(p.name)+'"><span>'+esc(p.name)+'</span><small>'+esc(label)+'</small></a>';
 }).join('');
 return '<section class="todayGroup"><h3>'+['作品','经典','技术'][i]+' · 05</h3><div class="dailyCards">'+cards+'</div></section>';
}).join('');
const label=liveSlate.date+' · 新收录 '+liveSlate.items.length+'　回选 '+(15-liveSlate.items.length);
const page=html.replace(/<script defer src="[^"]+"><\/script>/g,'')
 .replace('</head>','<script defer src="portfolio.js?v='+stamp+'"></script></head>')
 .replace(/<link rel="stylesheet" href="style\.css[^"]*">/,()=>'<style>'+read('style.css')+'</style>')
 .replace('id="today" hidden','id="today"')
 .replace('<span id="todayDate"></span>','<span id="todayDate">'+label+'</span>')
 .replace('<div id="todayContent"></div>',()=>'<div id="todayContent">'+gallery+'</div>');
fs.writeFileSync('index.html',page);
