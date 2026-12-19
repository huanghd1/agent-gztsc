"""Collect a Beijing-day slate. No external code or markdown is executed."""
import requests,os,json,datetime as dt,re,math,time,hashlib,sys,io,random,html
from pathlib import Path
from urllib.parse import urljoin,urlsplit,quote
from bs4 import BeautifulSoup
from PIL import Image,ImageOps,ImageStat
Image.MAX_IMAGE_PIXELS=16000000
root=Path('public')
out=root/'today'
out.mkdir(exist_ok=True)
date=dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date()
rng=random.Random(date.isoformat())
history=Path('picked.json')
seen=json.loads(history.read_text()) if history.exists() else {}
seen={k:v for k,v in seen.items() if k<date.isoformat()}
recent={s for day,items in seen.items() if (date-dt.date.fromisoformat(day)).days<=90 for s in items}
used=set(re.findall(r'https://store.steampowered.com/app/(\d+)', ''.join(p.read_text('utf8') for p in root.glob('*.js') if p.name!='today.js')))
library=''.join(p.read_text('utf8') for p in root.glob('*.js') if p.name.startswith(('edition','fresh','evidence'))).lower()
items=[];hashes=set()
start=time.monotonic()
session=requests.Session()
session.headers['User-Agent']='AgentPortfolio/1.0 (+https://github.com/huanghd1/agent-gztsc)'
def fetch(u,limit=2500000,params=None):
 if time.monotonic()-start>610:raise TimeoutError()
 h={}
 if u.startswith('https://api.github.com/') and os.environ.get('GH_TOKEN'):h['Authorization']='Bearer '+os.environ['GH_TOKEN']
 for _ in range(4):
  host=urlsplit(u).hostname or ''
  if urlsplit(u).scheme!='https' or host not in ['api.github.com','store.steampowered.com','github.com','raw.githubusercontent.com','user-images.githubusercontent.com','objects.githubusercontent.com','private-user-images.githubusercontent.com','github-production-user-asset-6210df.s3.amazonaws.com'] and not host.endswith(('.steamstatic.com','.githubusercontent.com')):raise ValueError()
  with session.get(u,headers=h,params=params,timeout=(5,10),allow_redirects=False,stream=True) as r:
   if r.is_redirect:
    h={};u=urljoin(u,r.headers['location']);params=None;continue
   r.raise_for_status()
   data=bytearray()
   for block in r.iter_content(65536):
    data.extend(block)
    if len(data)>limit:raise ValueError()
   return bytes(data)
 raise ValueError()
def photo(u):
 if 'jwt=' in u or len(u)>480 or 'private-user-images' in u:return
 try:
  b=fetch(u,5000000)
  with Image.open(io.BytesIO(b)) as im:
   if im.width<480 or im.height<235 or im.width>im.height*3.3 or im.height>im.width*2.4:return
   im.thumbnail((1100,900))
   im=ImageOps.exif_transpose(im).convert('RGB')
   if ImageStat.Stat(im.convert('L')).stddev[0]<22:return
   hx=hashlib.sha256(im.tobytes()).hexdigest()[:24]
   if hx in hashes:return
   hashes.add(hx)
   p=out/(hx+'.webp');im.save(p,quality=84,method=3)
   name=p.relative_to(root).as_posix()
   im.thumbnail((330,230));im.save(p.with_name(p.stem+'-s.webp'),quality=74,method=2)
   return [name,u]
 except Exception:return
def games(classic):
 tag=rng.choice([1756,3964,4166,4191,1742,4145,1664,21,492])
 pool={}
 for t in [tag,1756,4166]:
  try:
   b=fetch('https://store.steampowered.com/search/results/',params=dict(query='',start=0,count=100,tags=str(t),sort_by='Reviews_DESC' if classic else 'Reviews_DESC',infinite=1,json=1,cc='us',l='english',category1=998,**({'filter':'topsellers'} if not classic else {})))
   doc=BeautifulSoup(json.loads(b)['results_html'],'html.parser')
   for a in doc.select('[data-ds-appid]'):
    i=a['data-ds-appid'];review=a.select_one('.search_review_summary')
    if not i.isdigit() or i in used or i in recent or review is None:continue
    marks=re.findall(r'[\d,]+',review.get('data-tooltip-html','').replace(',',''))
    if len(marks)<2:continue
    pct,total=int(marks[0]),int(marks[1])
    if pct<(90 if classic else 80) or total<(1500 if classic else 150):continue
    when=a.select_one('.search_released')
    year=re.search(r'\b(19|20)\d\d\b',when.get_text()) if when else None
    if not year or (int(year[0])<=date.year-4)!=classic:continue
    pool[i]=(pct+math.log10(total)*5,pct,total,year[0])
  except Exception:pass
  if len(pool)>15:break
 count=0
 for i,(score,pct,total,year) in sorted(pool.items(),key=lambda a:-a[1][0])[:18]:
  if count==5:break
  try:
   time.sleep(.5)
   d=json.loads(fetch('https://store.steampowered.com/api/appdetails',params={'appids':i,'l':'english','cc':'us'}))[i]['data']
   if d['type']!='game' or d.get('release_date',{}).get('coming_soon') or set(d.get('content_descriptors',{}).get('ids',[]))&{1,3,4}:continue
   photos=[]
   for x in d['screenshots'][:8]:
    m=photo(x['path_thumbnail'])
    if m:photos.append(m)
    if len(photos)==5:break
   if len(photos)!=5:continue
   url='https://store.steampowered.com/app/'+i+'/'
   items.append(dict(key=i,group='经典' if classic else '作品',name=d['name'][:90],author=', '.join(d['developers'])[:90],url=url,media=photos,metric=f'{year} · Steam {pct}% 好评 · {total:,} 条评价',genre=' / '.join(x['description'] for x in d.get('genres',[])[:3])))
   used.add(i);count+=1
  except Exception:continue
 print('classic' if classic else 'works',count,flush=True)
def tech():
 candidates={}
 for t in ['ai-agents','llm-agent','agentic-ai','coding-agent','multi-agent','mcp-server']:
  try:
   after=(date-dt.timedelta(days=60)).isoformat()
   data=json.loads(fetch('https://api.github.com/search/repositories',params={'q':f'topic:{t} archived:false fork:false stars:>500 pushed:>{after}','sort':'stars','per_page':50}))
   for a in data['items']:
    k=a['full_name']
    if 'github.com/'+k.lower() in library or k in recent or re.search(r'awesome|cheat.sheet|security|pentest|hacking|exploit|malware|bypass|jailbreak|red.team|nsfw|adult|free.api|list.of|tutorial|course',k+' '+str(a.get('description')),re.I):continue
    if not a.get('language') or not a.get('license') or a['license']['spdx_id']=='NOASSERTION':continue
    candidates[k]=a
  except Exception:pass
  if len(candidates)>=70:break
  time.sleep(2)
 count=0
 for k,a in sorted(candidates.items(),key=lambda t:-(math.log(1+t[1]['stargazers_count'])+0.3*math.log(1+t[1]['forks_count'])))[:35]:
  if count==5:break
  try:
   base='https://raw.githubusercontent.com/'+k+'/'+quote(a['default_branch'],safe='/')+'/'
   md=fetch(base+'README.md',500000).decode('utf8','replace')
   urls=re.findall(r'!\[[^\]]*\]\(\s*<?([^ )>\n]+)|<img[^>]+?\bsrc=["\x27]([^"\x27]+)',md,re.I)
   photos=[]
   for u in list(dict.fromkeys(x or y for x,y in urls))[:48]:
    if re.search(r'logo|badge|shield|banner|avatar|star-history|sponsor|\.svg|qr.code|wechat|donate|contrib|\.gif|discord|icon|social|header',u,re.I):continue
    u=urljoin(base,html.unescape(u))
    if not (u.lower().startswith(('https://raw.githubusercontent.com/'+k+'/').lower()) or u.startswith('https://github.com/user-attachments/assets/')):continue
    m=photo(u)
    if m:photos.append(m)
    if len(photos)==5:break
   if not photos:continue
   items.append(dict(key=k,group='技术',name=k,author=a['owner']['login'],url='https://github.com/'+k,media=photos,metric=f"GitHub ★ {a['stargazers_count']:,} · {a['pushed_at'][:10]} 推送",genre=a['language']+' / '+' / '.join(a['topics'][:3])))
   count+=1
  except Exception:continue
 print('tech',count,flush=True)
if __name__=='__main__':
 if '--offline' not in sys.argv:
  games(False);games(True);tech()
 seen[date.isoformat()]=[a['key'] for a in items]
 history.write_text(json.dumps(seen,ensure_ascii=False,indent=1),'utf8')
 result=dict(date=date.isoformat(),items=items)
 (root/'today.js').write_text('const liveSlate='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';','utf8')
 with (root/'mobile.js').open('a',encoding='utf8')as f:
  extra={p:[p.replace('.webp','-s.webp'),p] for a in items for p,_ in a['media']}
  f.write('\nObject.assign(variants,'+json.dumps(extra)+');')
 print('new',len(items))

