const kinds=['作品','经典','技术'];
const dayNo=Math.floor(Date.parse(liveSlate.date+'T00:00:00Z')/86400000);
const dailyIndex=new Map();
function makePick(a){
 const tech=a.group==='技术',classic=a.group==='经典';
 const mode=tech?'Agent 工程':classic?'经典游戏':'游戏美术';
 const focus=tech?'在隔离的示例项目里验证一个核心功能，记录工具调用、耗时和真实输出。':classic?'研究视觉层次和交互提示，构建独立的原创关卡。':'研究色彩、镜头与尺度，用原创几何与材质做一个可交互的三维场景。';
 const stack=tech?a.genre:'Three.js / TypeScript / Vite';
 const lesson=tech?['核对仓库的稳定版、许可和官方最小示例','在独立目录安装锁定依赖，准备脱敏输入','运行最小功能并留存日志','加入一次异常输入，记录恢复行为','用全新进程复测并导出结果']:['比较原作五张截图，标出焦点与视线','先做原创灰盒和镜头','按前中后景分配色温与细节','实现触控操作和低负载模式','核对手机比例与首屏速度'];
 const id='live-'+a.key.replace('/','--');
 const cmd=tech?'git clone --depth 1 '+a.url+'.git source\ncd source\ngit rev-parse HEAD\n# 审查 README、依赖和安装脚本后，按该版本说明在独立环境运行示例。':'npm create vite@latest scene -- --template vanilla-ts\ncd scene\nnpm install three\nnpm install -D @types/three\n# 完成 src/main.ts 和交互后执行\nnpm run build';
 return {id,name:a.name,type:mode,source:a.url,classic,technical:tech,author:a.author,repo:tech?a.url:null,proof:tech?'GitHub 项目':'开发者发布页',demo:a.url,edition:12,fresh:true,media:a.media,animated:[],captions:a.media.map((_,i)=>'来源原图 · '+(i+1)+' / '+a.media.length),stack,lesson,goal:'参考《'+a.name+'》的公开资料。'+focus,desc:a.metric+' · '+a.genre,env:tech?'本地隔离环境，按仓库要求核对运行时，凭证仅通过环境变量提供。':'Node 22.12+，npm，WebGL 2，运行时不依赖远程图片。',process:lesson.join(' → '),commands:cmd,accept:tech?'同一输入重复执行两次，记录结果差异。未授权的外部写入不执行。':'手机竖屏可操作，无横向溢出，首屏有静态预览。'};
}
const dailyNew=liveSlate.items.map(makePick);
function highlights(kind,pool){
 const picks=dailyNew.filter(p=>kind===(p.technical?'技术':p.classic?'经典':'作品'));
 const available=pool.filter(p=>kind!=="技术"||[7,10,11].includes(p.edition)).filter(p=>p.media?.some(([s])=>/\.(png|jpe?g|webp)$/i.test(s)&&!p.animated?.includes(s)));
 for(let n=0;picks.length<5&&n<available.length;n++)picks.push(available[(dayNo*5+n)%available.length]);
 if(picks.length!==5)throw Error('Incomplete selection');
 for(const p of picks)dailyIndex.set(p.id,p);
 return picks;
}
function previewFile(p){
 return p.media.find(([s])=>/\.(png|jpe?g|webp)$/i.test(s)&&!p.animated?.includes(s))[0];
}
function smallImage(src,tiny=false){
 const v=variants[src];return !v?src:tiny?v[0]:matchMedia('(max-width: 900px)').matches?v[1]:src;
}
const inlineCovers=new Map();
function localImg(img,src,tiny=false){
 const poster=inlineCovers.get(src);
 if(poster){
  img.src=poster;
  if(!tiny){
   const full=new Image();full.decoding='async';
   full.onload=()=>{if(img.isConnected)img.src=full.src};
   full.src=smallImage(src);
  }
  return img;
 }
 img.decoding='async';img.onerror=()=>{img.onerror=null;img.src=src};img.src=smallImage(src,tiny);return img;
}
function renderToday(){
 const host=$('#todayContent');
 const covers=host.querySelectorAll('img[data-file]');
 if(covers.length===15){
  for(const im of covers)inlineCovers.set(im.dataset.file,im.src);
  return;
 }
 host.replaceChildren();
 for(const [i,group] of todayGroups.entries()){
  const groupBox=el('section',null,'todayGroup');
  const heading=el('h3',kinds[i]+' · 05');
  const cards=el('div',null,'dailyCards');
  for(const p of group){
   const b=btn('',()=>go(p),'dailyCard'),im=el('img');im.alt=p.name;
   localImg(im,previewFile(p),true);
   b.append(im,el('span',p.name),el('small',p.edition===12?p.desc:'馆内回选 · '+p.type));
   cards.append(b);
  }
  groupBox.append(heading,cards);host.append(groupBox);
 }
 $('#todayDate').textContent=liveSlate.date+' · 新收录 '+dailyNew.length+'　回选 '+(15-dailyNew.length);
}
function dailyHome(){
 $('#sidebar').classList.remove('open');
 if(location.hash)history.pushState(null,'',location.pathname+location.search);
 stop();close();$('#today').hidden=false;$('.layout').hidden=true;
 $('#crumb').textContent='每日精选';$('#favorite').hidden=true;window.scrollTo(0,0);
}
function routeToday(){
 if(!location.hash||location.hash==='#today')dailyHome();else select();
}

