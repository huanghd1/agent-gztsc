function caseCard(p){
 const a=el('section',null,'case10');
 a.append(el('strong','独立练习 · 样例输入'),el('pre',JSON.stringify(p.sample)),el('strong','预期结果 · 尚未运行'),el('pre',JSON.stringify(p.expected)),el('small',p.coverage));
 return a;
}
function matchesLab(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&matchesLab(a[k],b[k]));
}
function checkLab(p){
 open('核对样例 · '+p.name);
 const input=el('textarea',null,'test10'),msg=el('p','仅在本机比较样例值和字段，不验证工具是否实际运行。');
 input.placeholder='粘贴 result.json 的内容';input.setAttribute('aria-label','执行结果 JSON');
 content.append(caseCard(p),input,btn('检查结果',()=>{
 try{msg.textContent=matchesLab(JSON.parse(input.value),p.expected)?'样例一致。请另查执行记录和变更输入测试。':'与预期不同，请检查字段名、类型、值与数组顺序。'}catch{msg.textContent='JSON 格式错误，请只粘贴结果对象。'}
 },'primary'),msg);
}
function attachLab(p){
 const a=$('#method');
 if(p.media.length)a.prepend(caseCard(p));
 a.prepend(el('p',p.author+' · '+p.type+' · '+(p.animated.length?'含本地演示':'缺本地动态')+' · 静图 '+(p.media.length-p.animated.length)+'/5'));
 $('#files').append(p.edition===11?link('Claude Code 任务包 ↓','claude-code-5.zip'):link('15 项技术包 ↓','agent-labs-15.zip'));
}
function labIndex10(){
 open('往期技术 · 15 项');
 content.append(el('p','工作流按独立任务编写。原作者资料与练习的预期结果分开展示。'),link('下载全部任务与验收脚本 ↓','agent-labs-15.zip'),link('资料来源与缺项 ↓','sources-15.csv'));
 for(const p of edition10){
 const b=btn('',()=>go(p),'entry');
 b.append(el('small',p.type),el('span',p.name),el('small',p.animated.length?'本地动态':(p.media.length?p.media.length+' 张图':'待补图')));
 content.append(b);
 }
}

function claudeIndex11(){
 open('Claude Code · 5 个对话工作流');
 content.append(el('p','2026 年 12 月 19 日整理。日期取自发布页或社区帖子，实际拍摄日期未核实。点击图片可查看出处。'),link('下载 5 份任务与校验器 ↓','claude-code-5.zip'),link('图源明细 ↓','claude-sources.csv'));
 for(const p of edition11){
  const b=btn('',()=>go(p),'entry');
  b.append(el('small',p.dates[0]),el('span',p.name),el('small',p.media.length+' 张图'));
  content.append(b);
 }
}
function showClaude11(p){
 $('#caption').textContent=p.captions[0]+' · 静图 '+p.media.length+'/5 · 缺动态';
 const info=el('section',null,'case10');
 info.append(el('strong','第一轮对话'),el('p',p.say),el('small','图片日期为资料发布日或发帖日。点击大图查看作者和出处。'));
 $('#method').prepend(info);
 $('#files').append(link('图片出处表 ↓','claude-sources.csv'));
}
