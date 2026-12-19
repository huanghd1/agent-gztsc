const tau=Math.PI*2;
const {cos,sin}=Math;
function textAt(c,str,x,y,size,color='#fafbfe',font='Arial',weight=500){
  c.fillStyle=color;
  c.font=weight+' '+size+'px '+font+', "Microsoft YaHei",sans-serif';
  c.fillText(str,x,y);
}
function circle(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
}
function pathFill(c,points,color){
  c.beginPath();
  for(const [x,y] of points)c.lineTo(x,y);
  c.closePath();c.fillStyle=color;c.fill();
}
const gates=[320,175,375,225,275];
function pilot(s){
  const index=Math.floor(s);
  const fraction=(1-cos(Math.PI*(s-index)))/2;
  return (gates[index-1]??240)*(1-fraction)+(gates[index]??250)*fraction;
}
function fly(c,s,y,hits,done=false){
  const sky=c.createLinearGradient(0,0,0,640);
  ['#171d50','#855683','#fa8873','#ffb367','#ffe9a7'].forEach((v,i)=>sky.addColorStop(i/4,v));
  c.fillStyle=sky;c.fillRect(0,0,1200,675);
  for(let i=0;i<100;i++)circle(c,(i*127.4+1240-s*4)%1200,i*i*13%238,i%3*.55,'#ffead4b8');
  const sun=845-s*23;
  c.shadowBlur=55;c.shadowColor='#ffcf74';circle(c,sun,315,120,'#ffecb5');c.shadowBlur=0;
  for(let i=0;i<7;i++){
    c.fillStyle='#ffa174';c.fillRect(sun-125,320+i*15,250,i+1);
  }
  for(let layer=0;layer<5;layer++){
    const points=[[0,680]];
    for(let x=0;x<=1200;x+=4){
      const t=x+s*(26+layer*48)+layer*119;
      const h=385+layer*59+sin(t*.009)*46+sin(t*.022)*21+cos(t*.047)*7+sin(t*.23)*3;
      points.push([x,h]);
    }
    points.push([1200,680]);
    pathFill(c,points,['#be6265','#8e4963','#50375b','#292443','#13172e'][layer]);
  }
  gates.forEach((height,i)=>{
    const x=285+(i+1-s)*508;
    if(x<0||x>1300)return;
    c.lineWidth=6;c.strokeStyle=i+1<s?'#badfe1aa':'#ffec9d';
    c.shadowColor='#ffed68';c.shadowBlur=14;
    c.beginPath();c.ellipse(x,height,29,73,0,0,tau);c.stroke();c.shadowBlur=0;
    textAt(c,'0'+(i+1),x-13,height-91,19);
  });
  for(let i=0;i<50;i++)circle(c,240-i*5,y+7+sin(i*.11+s*7)*i*.26,3-i*.047,'#ffe6a0aa');
  c.save();c.translate(285,y);
  pathFill(c,[[-68,-26],[72,0],[-34,14]],'#ffeedc');
  pathFill(c,[[-34,14],[72,0],[-48,30]],'#d54e39');
  pathFill(c,[[-68,-26],[72,0],[-27,-1]],'#ffc382');
  pathFill(c,[[-27,-1],[72,0],[-45,10]],'#332443');
  c.restore();
  textAt(c,'SOLAR   /   DRIFT',45,57,23,'#fff2da','Arial',700);
  textAt(c,hits+'   /   5',1065,58,26);
  c.fillStyle='#ffffff50';c.fillRect(46,627,1108,3);
  c.fillStyle='#ffe9a8';c.fillRect(46,627,1108*Math.min(1,s/5.5),3);
  if(done){
    c.fillStyle='#14132bd9';c.fillRect(315,247,570,165);
    textAt(c,hits===5?'全环通过':'本次穿过 '+hits+' 道光环',385,325,38);
    textAt(c,'点击重新起飞',385,379,22,'#ffdea5');
  }
}
function game(canvas){
  const ctx=canvas.getContext('2d');
  let id,last,s,y,v,held,hits,done;
  function restart(){
    s=0;y=240;v=0;held=false;hits=0;done=false;last=performance.now();
    id=requestAnimationFrame(tick);
  }
  let carry=0;
  function tick(now){
    carry+=Math.min(.06,(now-last)/1000);last=now;
    while(carry>=1/120){
      const before=Math.floor(s);
      v=Math.max(-265,Math.min(265,v+(held?-645:490)/120));
      y+=v/120;
      if(y<55||y>561){v=0;y=Math.max(55,Math.min(561,y))}
      s+=1/216;
      if(Math.floor(s)>before&&Math.abs(y-gates[before])<73)hits++;
      carry-=1/120;
    }
    done=s>=5.5;
    fly(ctx,s,y,hits,done);
    if(!done)id=requestAnimationFrame(tick);
  }
  function down(){if(done)restart();held=true}
  function up(){held=false}
  function key(e){
    if(e.code==='Space'){
      e.preventDefault();
      if(e.type==='keydown'&&!e.repeat)down();
      if(e.type==='keyup')up();
    }
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);down()};
  canvas.onlostpointercapture=up;
  addEventListener('blur',up);addEventListener('keydown',key);addEventListener('keyup',key);
  restart();
  return ()=>{cancelAnimationFrame(id);removeEventListener('blur',up);removeEventListener('keydown',key);removeEventListener('keyup',key)};
}
function poster(c,i,t){
  const [bg,fg,accent]=[['#1c32d4','#f3f6df','#93ffb7'],['#fa532e','#20171d','#ffffd9'],['#023b32','#85ffca','#fffae9'],['#e7ff35','#181c16','#6125dc'],['#beb5ff','#241349','#fff7cc']][i];
  c.fillStyle=bg;c.fillRect(0,0,1200,675);
  c.save();c.translate(833,346);c.rotate(i*.6+t*.16);
  for(let n=0;n<145;n++){
    const a=n/145*tau;
    const r=158+61*sin(3*a+t+i)+26*cos(5*a-t*2);
    c.beginPath();c.strokeStyle=n%7===0?accent:fg;c.lineWidth=1.5;
    c.ellipse(cos(a)*r,sin(a)*r,182+32*cos(3*a+i),49+35*sin(4*a+i),a*.5+sin(t)*.68,0,tau);
    c.stroke();
  }
  c.restore();
  textAt(c,'ECHO',36,187,165,fg,'Arial',900);
  textAt(c,'0'+(i+1),35,348,189,fg,'Arial',900);
  textAt(c,'回声印刷所',51,443,36,fg,'Arial',650);
  textAt(c,'GENERATIVE   /   PRINT SERIES',54,610,19,fg,'monospace');
  c.fillStyle=accent;c.fillRect(55,497,233,9);
}
function slide(c,i,image){
  c.fillStyle='#101318';c.fillRect(0,0,1200,675);
  c.drawImage(image,295,0,850,810,495,0,705,675);
  textAt(c,'TIDAL    /    0'+(i+1),56,83,25,'#ff9c55');
  textAt(c,slideCopy[i][0],52,319,56);
  textAt(c,slideCopy[i][1],55,395,24,'#bec8d6');
  textAt(c,'STUDIO    /    FORM STUDIES',55,609,19,'#98a6bc');
}
function reportView(c,item,i,t){
  const {network,assets,environment,views,accessors,log}=report;
  const accent=['#8ad9ef','#fbaf76','#9fe7bf','#a7b7ff','#fbb9bc'][i];
  c.fillStyle='#111722';c.fillRect(0,0,1200,675);
  let title,metric,rows;
  if(item.id==='network'){
    const entry=network[i];
    title=entry.host;metric=entry.status;
    rows=network.map(e=>[e.host,e.status,e.time+' ms']);
  }else if(item.id==='format'){
    title=['HEADER','POSITION','NORMAL','COLOR_0','INDICES'][i];
    metric=i?accessors[i-1].count.toLocaleString():'glTF  2.0';
    rows=[['Header',report.header.slice(0,8),'20 B'],...views.map((v,j)=>[['Position','Normal','Color','Index'][j],accessors[j].type,v.byteLength+' B'])];
  }else if(item.id==='assets'){
    const asset=assets[[0,1,2,4,7][i]];
    title=asset.name;metric=(asset.bytes/1024).toFixed(1)+' KiB';
    rows=[0,1,2,4,7].map(k=>[assets[k].name,assets[k].hash.slice(0,14),assets[k].bytes+' B']);
  }else{
    title=item.shots[i];metric=i<3?log[i][1]+' ms':i===3?assets.length+' files':'SHA-256';
    rows=[...log.map(([name,time])=>[name,'local',time+' ms']),['资产清单','manifest.json',assets.length+' files'],['摘要','SHA-256','256 bit']];
  }
  textAt(c,item.name,66,77,28,accent);
  textAt(c,'RUN    /    '+report.time.slice(0,10),872,76,21,'#a0adbd','monospace');
  textAt(c,title,64,200,title.length>17?33:44);
  textAt(c,metric,62,293,metric.length>10?43:68,accent,'monospace',700);
  for(let k=0;k<72;k++){
    c.fillStyle=k%3?accent:'#e5effc';
    const h=22+76*(1+sin(k*.141+t*2))*.5+19*cos(k*.4+i);
    c.fillRect(727+5.55*k,278-h,2.5,h);
  }
  rows.forEach(([a,b,d],j)=>{
    const y=356+51*j;
    c.fillStyle=i===j?'#293547':'#161f2c';c.fillRect(60,y,1080,49);
    const color=i===j?accent:'#c6d4e4';
    textAt(c,a,82,y+32,21,color);textAt(c,b,544,y+32,20,color,'monospace');textAt(c,d,931,y+32,20,color);
  });
  textAt(c,environment.os+'   /   '+environment.arch+'      Node '+environment.node+'      '+environment.cores+' threads      '+environment.freeMB+' MB free',68,648,17,'#9aadc3','monospace');
}
function draw(c,item,i,t,images){
  if(item.id==='poster')poster(c,i,t);
  else if(item.id==='flight'){
    const s=t*5.5;
    fly(c,s,pilot(s),Math.min(5,Math.floor(s)));
  }else if(item.id==='slides')slide(c,i,images[i]);
  else if(['tidal','finish'].includes(item.id))c.drawImage(images[i],0,0,1200,675);
  else reportView(c,item,i,t*6.28);
}
async function verify(file){
  const entry=report.assets.find(a=>a.name===file.name);
  if(!entry)return '清单里没有此文件';
  if(entry.bytes!==file.size)return '大小不符，预期 '+entry.bytes+' 字节，实际 '+file.size+' 字节';
  const hash=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
  const hex=Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  return (hex===entry.hash?'通过':'内容不匹配')+' · SHA-256 '+hex;
}
