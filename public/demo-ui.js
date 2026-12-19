function recordingPanel(p){
  const r=recordings[p.id];
  if(!r)return;
  const info=el('p',p.localNote||'待补本地动态。暂无可核实的完整操作和结果录屏。');
  const box=el('details',null,'recording');
  box.append(el('summary','往期视频参考 · 需联网'));
  const row=el('div',null,'line');
  const watch=link(r.official?'▶ 观看官方演示 ↗':'▶ 查看参考视频 ↗',r.url,false);
  watch.className='primary';
  row.append(watch,el('small',r.by+' · '+r.date));
  box.append(row,el('h2',r.title),el('p',r.method),el('p',r.result));
  const links=el('div',null,'line');
  for(const [t,label] of r.marks){
    const stamp=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
    links.append(link(stamp+' '+label+' ↗',r.url+'&t='+t+'s',false));
  }
  if(r.extra){
    const [title,id,time]=r.extra;
    links.append(link(title+' ↗','https://www.youtube.com/watch?v='+id+'&t='+time+'s',false));
  }
  if(links.children.length)box.append(links);
  box.append(el('small','依据发布者说明与章节整理。在线原片需联网，演示版本与本页练习可能不同。'));
  $('#method').prepend(info,box);
}
function demoLibrary(){
  open('Agent 演示 · 10 项更新');
  content.append(el('p','打开项目直接查看已收录的本地动态。其余保留缺项，往期外链仅供参考。'),link('下载本期 25 份提示词 ↓','agent-prompts-25.zip'),link('下载来源表 ↓','sources-25.csv'));
  for(const p of edition7.filter(v=>recordings[v.id])){
    const r=recordings[p.id],b=btn('',()=>go(p),'entry');
    b.append(el('small',p.localNote?'本地 · 部分':'待补'),el('span',p.name+(p.localNote?' · '+p.localNote:' · 缺本地动态')),el('small','进入 →'));
    content.append(b);
  }
}
