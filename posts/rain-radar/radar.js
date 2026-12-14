const data=[{"time":"13:10","x":197.13,"y":265.17,"vx":0.0,"vy":0.0,"speed":0,"series":[84,78,70,64,60,57,56,55,54,53,52,52,50],"img":"radar/1310.png"},
{"time":"13:15","x":197.13,"y":265.17,"vx":0.0,"vy":0.0,"speed":0,"series":[94,93,89,84,78,74,71,69,67,65,63,61,59],"img":"radar/1315.png"},
{"time":"13:20","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[100,100,96,96,97,91,81,70,60,51,44,38,33],"img":"radar/1320.png"},
{"time":"13:25","x":197.13,"y":265.17,"vx":0.0,"vy":0.0,"speed":0,"series":[96,92,86,85,82,82,79,78,76,73,72,68,66],"img":"radar/1325.png"},
{"time":"13:30","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[89,84,84,84,84,77,70,60,50,44,37,33,30],"img":"radar/1330.png"},
{"time":"13:35","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[68,71,79,81,78,69,59,50,42,37,32,28,25],"img":"radar/1335.png"},
{"time":"13:40","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[35,54,66,69,66,57,49,42,36,31,27,24,22],"img":"radar/1340.png"},
{"time":"13:45","x":197.13,"y":265.17,"vx":-0.4,"vy":-0.4,"speed":10,"series":[32,51,48,43,38,31,27,23,21,16,13,13,11],"img":"radar/1345.png"},
{"time":"13:50","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[20,33,40,39,35,32,28,25,21,19,17,15,14],"img":"radar/1350.png"},
{"time":"13:55","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[4,15,21,18,14,11,9,7,7,6,6,5,5],"img":"radar/1355.png"},
{"time":"14:00","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[2,4,11,9,7,6,4,4,3,4,3,3,3],"img":"radar/1400.png"},
{"time":"14:05","x":197.13,"y":265.17,"vx":-0.4,"vy":0.0,"speed":7,"series":[12,7,8,6,4,4,4,4,3,3,2,2,2],"img":"radar/1405.png"}];
const $=id=>document.getElementById(id),scrub=$('scrub'),play=$('play'),lead=$('lead'),series=data[6].series;
let timer;
function paint(){
 const f=data[+scrub.value];$('rain').src=f.img;$('clock').textContent=f.time+' SGT';scrub.setAttribute('aria-valuetext',f.time+' Singapore time');
 $('direction').textContent=f.speed?'The arrow shows estimated movement at '+f.speed+' km/h.':'No clear movement detected.';
 $('motion').setAttribute('d',f.speed?'M235 242l'+(f.vx*50)+' '+(f.vy*50):'');
}
function stop(){clearInterval(timer);timer=null;play.textContent='▶ Play'}
play.onclick=()=>{if(timer)return stop();if(+scrub.value===11)scrub.value=0;paint();play.textContent='Ⅱ Pause';timer=setInterval(()=>{scrub.value=(+scrub.value+1)%12;paint()},850)};
scrub.oninput=()=>{stop();paint()};document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});paint();
for(const v of series){const i=document.createElement('i');i.style.height=v+'%';$('plot').append(i)}
function forecast(){const k=+lead.value,mins=820+k*5;$('coverage').textContent=series[k]+'%';$('radius').textContent=Math.floor(mins/60)+':'+String(mins%60).padStart(2,'0')+' · '+(1.5+.4*k).toFixed(1)+' km radius';
 lead.setAttribute('aria-valuetext',k*5+' minutes ahead, '+series[k]+' percent coverage');[...$('plot').children].forEach((b,i)=>b.classList.toggle('active',i===k))}
lead.oninput=forecast;forecast();
for(const [id,idx,cx] of [['before',6,46],['after',9,40]]){
 const e=$(id);for(const src of [document.querySelector('#map img').src,data[idx].img]){const img=new Image;img.alt='';img.src=src;e.append(img)}
 e.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 80 55.17"><circle cx="'+cx+'" cy="27.585" r="9.28" fill="none" stroke="white" stroke-width=".7"/><circle cx="40" cy="27.585" r="1.25" fill="#ffcf85" stroke="#101929" stroke-width=".5"/></svg>')
}
const patch=[[5,1],[4,2],[5,2],[6,2],[4,3],[5,3],[6,3],[7,3],[5,4],[6,4],[5,5]];
const moved=d=>new Set(patch.map(([x,y])=>x+d+10*y));
const later=moved(-2);later.add(54);
function squares(el,first,last,show){
 let h='',diff=0;
 for(let n=0;n<70;n++){
  const x=n%10*20,y=Math.floor(n/10)*20,a=first.has(n),b=last.has(n);
  const color=a&&b?'#91edda':a?'#ffcf85':b?'#c8c1ff':'#1c3444';
  h+='<rect x="'+(x+1)+'" y="'+(y+1)+'" width="18" height="18" rx="2" fill="'+color+'"/>';
  if(a!==b)diff++;
  if(show&&(a||b))h+='<text x="'+(x+10)+'" y="'+(y+14)+'" text-anchor="middle" font-size="13" font-weight="bold" fill="#071a24">'+(a&&b?'✓':a?'−':'+')+'</text>'
 }
 el.innerHTML=h;return diff
}
squares($('oldgrid'),moved(0),moved(0),false);squares($('newgrid'),later,later,false);
function match(){
 const d=+$('shift').value,errors=squares($('mixgrid'),moved(d),later,true);
 const label=d===0?'No shift':Math.abs(d)+(Math.abs(d)===1?' square ':' squares ')+(d>0?'east':'west');
 $('wrong').textContent=errors+' / 70';$('move').textContent=label;
 $('shift').setAttribute('aria-valuetext',label+', '+errors+' different squares');
 $('hint').textContent=d===-2?'Best fit. All 11 original wet squares line up. The + is a new wet square.':errors+' squares disagree. Try moving the earlier pattern one square farther west.';
 $('solve').textContent=d===-2?'Reset':'Show best fit'
}
$('shift').oninput=match;$('solve').onclick=()=>{$('shift').value=+$('shift').value===-2?0:-2;match()};match();
function upstream(){
 const m=+$('look').value*5,km=m*7/60,r=1.5+.08*m,x=120+10*km;
 $('footprint').setAttribute('cx',x);$('footprint').setAttribute('r',10*r);$('source-dot').setAttribute('cx',x);$('distance').setAttribute('d','M120 87H'+x);
 $('horizon').textContent=m+' min';$('offset').textContent=km.toFixed(2)+' km';$('spread').textContent=r.toFixed(1)+' km';
 $('look').setAttribute('aria-valuetext',m+' minutes, '+km.toFixed(2)+' kilometres east, radius '+r.toFixed(1)+' kilometres')
}
$('look').oninput=upstream;upstream();
function mix(){
 const r=+$('rad').value,m=+$('model').value,a=7*r,b=3*m,t=(a+b)/10;
 $('radvalue').textContent=r+'%';$('modelvalue').textContent=m+'%';
 $('part1').style.width=a/10+'%';$('part2').style.width=b/10+'%';
 $('parts').innerHTML='<span class="mint">Radar &nbsp; '+r+' × 0.7 = '+a/10+'</span><br><span class="gold">Model &nbsp; '+m+' × 0.3 = '+b/10+'</span>';
 $('total').textContent=(t%1===.5?Math.round(t/2)*2:Math.round(t))+'%';
}
$('rad').oninput=$('model').oninput=mix;mix();
function cost(){
 const v=+$('guess').value,q=v/100;$('guessvalue').textContent=v+'%';
 for(const [name,truth] of [['dry',0],['wet',1]]){
 const loss=(q-truth)**2;
 $(name+'cost').textContent=loss.toFixed(4);$(name+'math').textContent='('+q.toFixed(2)+' − '+truth+')²';$(name+'bar').style.width=loss*100+'%'
 }}
$('guess').oninput=cost;cost();
