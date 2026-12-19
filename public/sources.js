function repository(topic){
  return ['作品','search/repositories?q=topic%3A'+topic+'%20stars%3A%3E50%20archived%3Afalse&sort=updated&per_page=5',json=>json.items.map(p=>[p.full_name,p.description||p.owner.login,p.pushed_at,p.html_url,topic,p.language])];
}
function releases(repo){
  return ['技术','repos/'+repo+'/releases?per_page=2',data=>data.map(p=>[repo.split('/')[1]+' '+p.tag_name,repo,p.published_at,p.html_url,repo])];
}
const requests=[
  repository('threejs'),repository('godot'),repository('creative-coding'),repository('data-visualization'),
  releases('microsoft/playwright'),releases('github/spec-kit'),releases('jeertmans/manim-slides'),releases('pmndrs/react-three-fiber'),
  ['技术','repos/godotengine/godot/releases?per_page=4',list=>list.map(p=>['Godot '+p.tag_name,'Godot Engine',p.published_at,p.html_url])],
  ['技术','repos/mrdoob/three.js/releases?per_page=4',list=>list.map(p=>['Three.js '+p.tag_name,'Three.js',p.published_at,p.html_url])],
  ['工作流','repos/Comfy-Org/workflow_templates/commits?path=templates&per_page=15',list=>list.filter(p=>/^(add|feat|new|introduce)\b/i.test(p.commit.message)).map(p=>[p.commit.message.split('\n')[0],p.author?.login||'Comfy-Org',p.commit.author.date,p.html_url,'ComfyUI'])],
  ['工作流','repos/github/spec-kit/commits?path=templates/commands&per_page=4',list=>list.map(p=>[p.commit.message.split('\n')[0],p.author?.login||'GitHub',p.commit.author.date,p.html_url,'Spec Kit'])]
];
async function updateSources(feed,notify=()=>{},isOnline=()=>true){
  let count=0;
  const limited=new Set();
  feed.checks=feed.checks||{};
  for(const [type,url,normalize] of requests){
    notify(type,count,requests.length);
    if(!isOnline())break;
    const check=feed.checks[url]={last:feed.checks[url]?.last,ok:false};
    const bucket=url.startsWith('search/')?'search':'core';
    if(limited.has(bucket))continue;
    try{
      const res=await fetch('https://api.github.com/'+url,{credentials:'omit',signal:AbortSignal.timeout(15000)});
      if(res.status===429)break;
      if(res.headers.get('x-ratelimit-remaining')==='0'&&!res.ok){limited.add(bucket);continue}
      if(!res.ok)continue;
      const fresh=normalize(await res.json()).filter(row=>row[2]&&row[3].startsWith('https://github.com/')).map(row=>[type,...row]);
      feed.items=[...fresh,...feed.items.filter(row=>!fresh.some(r=>r[4]===row[4]))];
      feed.items.sort((a,b)=>b[3].localeCompare(a[3]));
      check.last=new Date().toISOString();check.ok=true;count++;
    }catch{}
  }
  feed.items=['作品','技术','工作流'].flatMap(type=>feed.items.filter(row=>row[0]===type).slice(0,48));
  feed.total=requests.length;
  feed.completed=count;
  if(count)feed.at=new Date().toISOString();
  return count;
}
if(typeof module!=='undefined')module.exports=updateSources;
