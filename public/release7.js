// Release notes and package metadata are checked independently.
const checkedVersions=new Map();
function versionBrief(p){
  if(!p.release)return '';
  const snapshot='核查于 '+p.checked+'。GitHub 发布 '+p.version+'（北京时间 '+p.released+'） '+p.release;
  const pkg=p.package?'。PyPI '+p.package+' '+p.pyver+'（'+p.uploaded+'） https://pypi.org/project/'+p.package+'/'+p.pyver+'/':'';
  const news=get('release7.'+p.id,null);
  return '版本依据｜'+snapshot+pkg+(news?.tag?'。最近一次联网查询 '+new Date(news.at).toLocaleDateString('zh-CN')+'，GitHub '+news.tag:'')+'。执行前检查官方最新稳定版、迁移说明与运行时兼容性。若有更新先验证最小用例再更新锁文件，记录实际安装版本与差异。';
}
function versionBox(p){
  const panel=el('section',null,'version7');
  const line=el('div',null,'line');
  line.append(el('strong','版本核查 · '+p.checked),link(p.version+' ↗',p.release,false));
  panel.append(line,el('small','GitHub 发布于 '+p.released+'（北京时间）'));
  if(p.package)panel.append(link('PyPI · '+p.package+' '+p.pyver+' ↗','https://pypi.org/project/'+p.package+'/'+p.pyver+'/',false));
  if(p.package==='langsmith')panel.append(el('p','GitHub 发布标签与 Python 包版本不同。安装命令按 PyPI 包版本编写。'));
  const state=el('small'),check=btn('检查当前版本',()=>inspect(true));
  panel.append(state,check);
  $('#method').prepend(panel);
  const key='release7.'+p.id;
  async function inspect(force){
    const saved=get(key,null);
    const fresh=saved&&Date.now()-saved.at<86400000;
    function show(x){
      const mismatch=(x.tag&&x.tag!==p.version)||(x.pkg&&x.pkg!==p.pyver);
      state.textContent=new Date(x.at).toLocaleString('zh-CN')+' 查询 · GitHub '+(x.tag||'未获取')+(p.package?' · PyPI '+(x.pkg||'未获取'):'')+(mismatch?' · 版本有差异，请核对迁移说明':'');
    }
    if(saved)show(saved);
    if(!force&&(fresh||Date.now()<Date.parse(p.checked+'T00:00:00+08:00')+86400000||checkedVersions.has(p.id)))return;
    if(!navigator.onLine||document.hidden){state.textContent='离线时显示上次核查版本';return}
    checkedVersions.set(p.id,true);check.disabled=true;state.textContent='正在查询官方发布记录…';
    async function request(url,field){
      try{
        const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(7000)});
        if(response.ok){const result=field(await response.json());if(typeof result==='string'&&/^[a-zA-Z0-9@_.+\/=:-]{1,96}$/.test(result))return result}
      }catch{}
      return '';
    }
    const tag=await request(p.repo.replace('github.com/','api.github.com/repos/')+'/releases/latest',r=>r.tag_name);
    const pkg=p.package?await request('https://pypi.org/pypi/'+p.package+'/json',r=>r.info.version):'';
    if(tag||pkg){
      const x={tag,pkg,at:Date.now()};store(key,x);show(x);
    }else state.textContent='未取得新资料，保留已核查版本。';
    check.disabled=false;
  }
  inspect(false);
}
