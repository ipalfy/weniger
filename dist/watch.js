const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('w.'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('w.'+k,JSON.stringify(v))}catch{note('Lokaler Speicher nicht verfügbar')}}
const cities=[['München',48.137,11.576],['Unken',47.65,12.73],['Berlin',52.52,13.4],['Wien',48.21,16.37],['Zürich',47.38,8.54],['Hamburg',53.55,10],['Paris',48.86,2.35],['London',51.51,-.12],['New York',40.71,-74],['San Francisco',37.77,-122.42],['Tokio',35.68,139.69],['Sydney',-33.87,151.2],['Tromsø',69.65,18.96],['Kapstadt',-33.92,18.42]]
const home=Intl.DateTimeFormat().resolvedOptions().timeZone
let place=get('place',null),w=get('watch',{mode:0,theme:0,motion:0,view:0}),chrono=get('chrono',{start:0,ms:0,laps:[]}),shift=0,lastSky='',sky,previousTick='',wake
function zone(){return place?.[3]||home}
function here(){return place||cities[0]}
function placeName(){return place?.[0]||'Gerätezeit'}
function ticks(wide){
 const radius=wide?37.6:34
 const length=wide?3.4:5
 return repeat(60,i=>{
  const h=i%5?2.45:length
  return box(49.6,4,.8,h,'','','background:var(--dial);transform-origin:50% '+4600/h+'%;rotate:'+i*6+'deg;'+(i%5?'scale:.52 1;':''))
 })+repeat(wide?24:12,i=>{
  let a=i*Math.PI/(wide?12:6)
  return label(50+radius*Math.sin(a),50-radius*Math.cos(a),wide?4.7:8,wide?(i+12)%24:i||12,'','font-weight:500;letter-spacing:-.04em')
 })
}
function watchFace(live){
 // Centre each cap on the radius and turn its outer edge along the tangent.
 function push(angle,action){
  const rad=angle*Math.PI/180
  const x=50+44.25*Math.cos(rad),y=50+44.25*Math.sin(rad)
  const tilt=angle>90?angle-180:angle
  return `<button class="pusher side" aria-label="${action}" data-act="${action}" style="${pos(x-2.75,y-3.75,5.5,7.5)}rotate:${tilt}deg"></button>`
 }
 let hand=(width,length,color,deg,c)=>box(50-width/2,50-length,width,length,'hand '+c,'','background:'+color+';rotate:'+deg+'deg')
 return box(29,-55,42,210,'strap')+repeat(4,i=>box(i%2?70:24,i<2?3:77,6,20,'lug','',steel+'border-radius:1em;box-shadow:.8em 1em 1em #0003'))+
 push(-30,'Start / Runde')+push(30,'Stopp / Null')+push(210,'Farbe')+push(150,'Skala')+
 '<button class="pusher crown" aria-label="Krone" data-act="Krone"></button>'+
 box(6,6,88,88,'rim',box(4,4,92,92,'dial',box(0,0,100,100,'scale',ticks(live&&w.mode))+
 box(0,0,100,100,'sky')+label(50,30,4.35,'Weniger','signature','font-weight:700;letter-spacing:-.045em')+label(50,35.6,2.45,'','movement','opacity:.8')+
 box(66,46,11,8,'',label(50,50,4.7,'14','date'),'box-shadow:inset .2em .3em .6em #0004;border-radius:.3em')+
 box(39,57,22,22,'chrono',repeat(30,i=>box(49,4,2,i%5?8:15,'','','background:var(--dial);transform-origin:50% '+4600/(i%5?8:15)+'%;rotate:'+12*i+'deg'))+box(48,9,4,41,'lap','','display:none;background:var(--dial);transform-origin:50% 100%')+box(48,9,4,41,'chronoHand','','background:#e53e20;transform-origin:50% 100%')+box(44,44,12,12,'orange','',round),round+'box-shadow:inset .25em .4em .5em #0002;background:#8881')+
 label(28,50,3,'','digital')+hand(.55,29,'#92938a',0,'home')+hand(3.2,25,'var(--dial)',305,'hour')+hand(2.15,40,'var(--dial)',60,'minute')+hand(.94,45,'var(--sec)',188,'second')+box(47.7,47.7,4.6,4.6,'','',round+'background:#ffbf00;box-shadow:0 .2em .4em #0004')+box(49,49,2,2,'','',round+black)+box(0,0,100,100,'glass')))
}
function astronomy(p,ms){
 const [,lat,lon]=here(),z=zone(),noon=localInstant(p.date,'12:00',z)
 const solar=t=>SunCalc.getTimes(new Date(t),lat,lon)
 const times=solar(noon),prev=solar(noon-86400000),moon=SunCalc.getMoonIllumination(new Date(ms))
 let clock=t=>isFinite(+t)?zoned(+t,z).time:'–'
 let midnight=localInstant(p.date,'00:00',z),tomorrow=localInstant(new Date(Date.parse(p.date)+86400000).toISOString().slice(0,10),'00:00',z)
 let moonTimes={}
 for(let d=Math.floor(midnight/86400000)*86400000;d<tomorrow;d+=86400000){
 let mt=SunCalc.getMoonTimes(new Date(d),lat,lon,true)
 for(let k of ['rise','set'])if(+mt[k]>=midnight&&+mt[k]<tomorrow)moonTimes[k]=clock(mt[k])
 }
 let duration=t=>isFinite(+t.sunrise)?(+t.sunset-t.sunrise)/60000:SunCalc.getPosition(t.solarNoon,lat,lon).altitude>0?1440:0
 let length=duration(times),diff=Math.round(length-duration(prev))
 let ring=w.mode!==2?'':repeat(144,i=>{
 let t=localInstant(p.date,pad(i/6)+':'+pad(i%6*10),z),a=SunCalc.getPosition(new Date(t),lat,lon).altitude*180/Math.PI
 return '<circle cx="50" cy="50" r="48" transform="rotate('+(90+i*2.5)+' 50 50)" stroke="'+(a>-.833?'#edb526':a>-6?'#c5b49b':a>-12?'#878b96':'#525664')+'" stroke-dasharray="2.16 310"/>'
 })
 let full=ms;for(let i=0;i<5;i++){let f=SunCalc.getMoonIllumination(new Date(full)).phase;full+=((.5-f+(i?0:1))%(i?2:1))*29.53059*86400000}
 return {ring:'<svg viewBox="0 0 100 100" style="inset:0;width:100%" stroke-width="1.7" fill="none">'+ring+'</svg>',rows:[
 ['Sonnenaufgang',clock(times.sunrise)],['Höchststand',clock(times.solarNoon)],['Sonnenuntergang',clock(times.sunset)],['Tageslänge',pad(length/60)+' h '+pad(length%60)+' min'],['Seit gestern',(diff>0?'+':'')+diff+' min'],['Tageslicht übrig',Math.round(isFinite(+times.sunset)?Math.max(0,Math.min(length,(times.sunset-ms)/60000)):length)+' min'],['Mondaufgang',moonTimes.rise||'–'],['Monduntergang',moonTimes.set||'–'],[moon.phase<.5?'Zunehmend':'Abnehmend',Math.round(moon.fraction*100)+' %'],['Nächster Vollmond ≈',new Date(full).toLocaleDateString('de-DE',{timeZone:z})]],moon}
}
function elapsed(){return chrono.ms+(chrono.start?Math.max(0,Date.now()-chrono.start):0)}
function stopwatch(a){
 let ms=elapsed()
 if(a==='Start / Runde'){
 if(chrono.start){chrono.laps.push({ms,loc:placeName(),at:Date.now()});note('Runde '+chrono.laps.length+' · '+formatSeconds(ms/1000))}
 else chrono.start=Date.now()
 }else if(chrono.start){chrono.ms=ms;chrono.start=0}
 else chrono={start:0,ms:0,laps:[]}
 save('chrono',chrono);paintWatch()
}
function rotate(c,a){let el=$('.'+c);if(el)el.style.rotate=a+'deg'}
function updateWatch(){
 let ms=Date.now()+shift,p=zoned(ms,zone()),stamp=p.date+p.time+p.s,sec=p.s+(w.motion===2?(ms%1000)/1000:w.motion===1?Math.floor(ms%1000/125)/8:0)
 let [h,m,s]=angles(p.h,p.m,sec,w.mode)
 $('.home').hidden=!w.home;if(w.home){let local=zoned(ms,home);rotate('home',angles(local.h,local.m,local.s,w.mode)[0])}rotate('hour',h);rotate('minute',m);rotate('second',s)
 let cs=elapsed()/1000
 rotate('chronoHand',cs*6)
 let lap=chrono.laps.at(-1);$('.lap').style.display=lap&&Date.now()-lap.at<5000?'block':'none';if(lap)rotate('lap',lap.ms*.006)
 all('.running').forEach(el=>el.textContent=formatSeconds(cs))
 if(stamp===previousTick)return
 previousTick=stamp
 if(w.motion===0&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.hasFocus())$('.second').animate([{rotate:(s-6)+'deg'},{rotate:(s+.45)+'deg',offset:.65},{rotate:s+'deg'}],115);if(w.sound&&!document.hidden)tone(1600,.012,.02)
 $('.date').textContent=p.date.slice(-2);$('.digital').textContent=p.time;$('.digital').style.fontSize='3.35em';$('.digital').style.cursor='pointer'
 let k=p.date+p.time+here().join()+w.mode
 if(k!==lastSky){
 lastSky=k;sky=astronomy(p,ms)
 $('.sky').innerHTML=w.mode===2?sky.ring+moonDisc(sky.moon)+sunDot(p):''
 $('.o1').classList.toggle('dark',w.theme===1||w.theme===3&&SunCalc.getPosition(new Date(ms),here()[1],here()[2]).altitude<0)
 if($('.deskInfo'))$('.deskInfo').innerHTML='<strong>'+p.time+'</strong> <br>'+esc(placeName())+' · '+p.date+' <br>Sonne '+sky.rows[0][1]+' – '+sky.rows[2][1]+' <br>Mond '+Math.round(sky.moon.fraction*100)+' % · Heimat '+zoned(ms,home).time
 }
}
function paintWatch(){
 save('watch',w);lastSky=previousTick=''
 $('.o1').className='object o1 '+['','focus','focus bare','focus desk'][w.view]+(w.theme===2?' silver':'')
 $('.scale').innerHTML=ticks(w.mode);$('.movement').textContent=shift?'Zeitreise':''
 $('.deskInfo').hidden=w.view!==3
 $('.controls').innerHTML=btn(placeName()+(shift?' · '+zoned(Date.now()+shift,zone()).date:''),'Ort')+btn(['12 h','24 h','Sonne & Mond'][w.mode],'Skala')+btn('Astronomie')+btn(chrono.start?'Runde':chrono.ms?'Weiter':'Start','Start / Runde',true)+btn(chrono.start?'Stopp':'Null','Stopp / Null')+(chrono.start||chrono.ms?'<button class="running" data-act="Zeiten"></button>':btn('Zeiten','Zeiten'))+btn('Zeitreise')+(shift?btn('Jetzt','Jetzt',true):'')+btn('Timer')+btn('Ansicht')+btn('Rückseite')
 updateWatch()
}
function watchAction(a){
 switch(a){
 case 'Start / Runde':case 'Stopp / Null':return stopwatch(a)
 case 'Heimatzeit':w.home=!w.home;break
 case 'Haptik':w.haptic=!w.haptic;if(!navigator.vibrate)note('Haptik auf diesem Gerät nicht verfügbar');break
 case 'Leuchtmasse':{const d=$('.dial');d.classList.add('lume');w.theme=1;setTimeout(()=>d.classList.remove('lume'),18000);break}
 case 'Ansicht':w.view=(w.view+1)%4;break
 case 'Farbe':w.theme=(w.theme+1)%3;break
 case 'Skala':w.mode=(w.mode+1)%3;break
 case 'Krone':if(shift)shift=0;else w.mode=w.mode===2?0:2;break
 case 'Jetzt':shift=0;break
 case 'Astronomie':w.mode=2;paintWatch();show('Sonne & Mond','<p>'+esc(here()[0])+' · '+zoned(Date.now()+shift,zone()).date+'</p>'+rows(sky.rows)+group(btn('Ort')+btn('Zeitreise')));return
 case 'Zeiten':{
 let laps=chrono.laps.map((l,i)=>l.ms-(chrono.laps[i-1]?.ms||0))
 show('Chronograph','<h2 class="running">'+formatSeconds(elapsed()/1000)+'</h2>'+group(btn(chrono.start?'Runde':'Start','Start / Runde')+btn(chrono.start?'Stopp':'Null','Stopp / Null'))+(laps.length?rows([['Beste',Math.min(...laps)],['Langsamste',Math.max(...laps)],['Mittel',chrono.laps.at(-1).ms/laps.length],...laps.map((v,i)=>[i+1+' · '+chrono.laps[i].loc,v])].map(([l,v])=>[l,formatSeconds(v/1000)]))+btn('CSV speichern','CSV',true):'<p>Mit „Runde“ hältst du eine Zwischenzeit fest.</p>'));return}
 case 'CSV':return download(new Blob(['Runde;Dauer_ms;Gesamt_ms;UTC\n'+chrono.laps.map((l,i)=>[i+1,l.ms-(chrono.laps[i-1]?.ms||0),l.ms,new Date(l.at).toISOString()].join(';')).join('\n')]),'zeiten.csv')
 case 'Zeitreise':{
 let p=zoned(Date.now()+shift,zone())
 show('Zeitreise','<p>'+esc(placeName())+'</p><input type="date" id="day" value="'+p.date+'"> <input type="time" id="hour" value="'+p.time+'"><p>Datum verschieben</p><input aria-label="Tage" type="range" min="-183" max="183" value="0" id="days"><p id="suninfo"></p>'+group(btn('Übernehmen','Fertig',true)+btn('Jetzt')))
 const change=()=>{if(!$('#day').value||!$('#hour').value)return;shift=localInstant($('#day').value,$('#hour').value,zone())-Date.now();w.mode=2;paintWatch();$('#suninfo').textContent='Sonne '+sky.rows[0][1]+' – '+sky.rows[2][1]}
 $('#days').oninput=e=>{$('#day').value=new Date(Date.parse(p.date)+e.target.value*86400000).toISOString().slice(0,10);change()};$('#hour').onchange=$('#day').onchange=change;return}
 case 'Rückseite':return settings()
 case 'Ort':return locations()
 case 'Timer':return timerPanel()
 default:return
 }
 paintWatch()
}
function settings(){
 show('Rückseite','<div class="back"><small>Weniger · 01</small><p>'+esc(w.engrave||'00 001')+'</p><small>Edition 1</small></div>'+[['theme','Gehäuse',['Classic','Graphit','Aluminium','Tag / Nacht']],['motion','Uhrwerk',['Quarz','Automatik','Fließend']],['view','Ansicht',['Objekt','Uhr','Zifferblatt','Tischuhr']]].map(([k,l,v])=>'<label class="row">'+l+'<select data-pref="'+k+'">'+v.map((s,i)=>'<option value="'+i+'" '+(w[k]===i?'selected':'')+'>'+s+'</option>').join('')+'</select></label>').join('')+'<input id="engrave" placeholder="Gravur" maxlength="24" value="'+esc(w.engrave||'')+'">'+group(btn('Ticken '+(w.sound?'aus':'an'),'Ton')+btn(tiltSession?'Neigung aus':'Neigung aktivieren','Neigung')+btn('Wach halten')+btn(w.haptic?'Haptik aus':'Haptik an','Haptik')+btn('Leuchtmasse')+btn(w.home?'Heimatzeit aus':'Heimatzeit an','Heimatzeit')+btn('Fertig','Fertig',true)))
 all('[data-pref]').forEach(el=>el.onchange=()=>{w[el.dataset.pref]=+el.value;paintWatch()})
 $('#engrave').oninput=e=>{w.engrave=e.target.value;$('.back p').textContent=w.engrave;save('watch',w)}
}
function locations(weather=false){
 let list=[...get('favorites',[]),...get('recent',[]),...cities].filter((v,i,a)=>a.findIndex(b=>b[0]===v[0])===i)
 const set=(p)=>{if(p){p[3]=p[3]||tzlookup(p[1],p[2]);save('recent',[p,...list.filter(v=>v[0]!==p[0])].slice(0,6))}
 place=p;save('place',place);modal.close();if(current===7)weatherLoad();if(current===1)paintWatch()}
 const [,lat,lon]=here()
 show('Ort wählen','<div class="map"><b style="left:'+((lon+180)/3.6)+'%;top:'+((90-lat)/1.8)+'%"></b></div><p>Auf die Karte tippen oder eine Stadt wählen. Zeitzonen an Grenzen sind Näherungen.</p><input type="search" placeholder="Ort suchen" aria-label="Ort suchen"><div class="group" id="results"></div><div id="geo"></div>'+group((place?btn(get('favorites',[]).some(v=>v[0]===place[0])?'Favorit entfernen':'Als Favorit speichern','star'):'')+btn('GPS')+btn('Gerätezeit')+btn('Online suchen'))+'<small>Online-Suche über Open-Meteo. Ohne Ortswahl gilt München für Sonnen- und Wetterdaten.</small>')
 const results=(q='')=>{$('#results').innerHTML=list.map((v,i)=>v[0].toLowerCase().includes(q.toLowerCase())?btn(v[0],'city'+i):'').join('')}
 results();let input=$('input[type=search]');input.oninput=()=>results(input.value)
 $('.map').onclick=e=>{let b=e.currentTarget.getBoundingClientRect(),lat=90-(e.clientY-b.top)/b.height*180,lon=(e.clientX-b.left)/b.width*360-180;set([lat.toFixed(2)+'°, '+lon.toFixed(2)+'°',lat,lon])}
 $('article').onclick=async e=>{let a=e.target.closest('button')?.dataset.act;if(!a)return;e.stopPropagation()
 let info=$('#geo');if(a.startsWith('city'))return set(list[+a.slice(4)])
 if(a==='Gerätezeit')return set(null);if(a==='star'){let f=get('favorites',[]);save('favorites',f.some(v=>v[0]===place[0])?f.filter(v=>v[0]!==place[0]):[place,...f]);return locations()}
 if(a==='GPS'){info.textContent='Position wird bestimmt …';if(!navigator.geolocation){info.textContent='GPS fehlt';return}navigator.geolocation.getCurrentPosition(p=>{if(info.isConnected&&modal.open)set(['Mein Standort',p.coords.latitude,p.coords.longitude])},()=>info.textContent='Standort nicht verfügbar',{timeout:8000});return}
 if(input.value.length<2){info.textContent='Bitte Ortsnamen eingeben';return}
 try{info.textContent='Suche …';let data=await json('https://geocoding-api.open-meteo.com/v1/search?language=de&name='+encodeURIComponent(input.value));if(!info.isConnected)return;list=(data.results||[]).map(v=>[v.name+', '+v.country,v.latitude,v.longitude,v.timezone]);results();info.textContent=list.length?'':'Keine Treffer'}catch{info.textContent='Suche offline. Karte und gespeicherte Orte bleiben verfügbar.'}}
}
let tiltSession=null
function lighting(x,y){
 const el=$('.o1')
 if(!el)return
 x=Math.max(-1,Math.min(1,x));y=Math.max(-1,Math.min(1,y))
 for(const [key,value] of Object.entries({
  light:(130+x*30)+'deg',dx:(.35+x*.95)+'em',dy:(.6+y*.9)+'em',
  glareX:(28+x*40)+'%',glareY:(18+y*52)+'%',rimAngle:(25+x*32-y*18)+'deg'
 }))el.style.setProperty('--'+key,value)
}
function stopTilt(){
 if(!tiltSession)return
 clearTimeout(tiltSession.timeout)
 removeEventListener('deviceorientation',tiltSession.handle)
 tiltSession=null
 lighting(0,0)
}
async function toggleTilt(){
 const target=$('.dial')
 modal.close()
 if(tiltSession){stopTilt();note('Neigung aus');return}
 const sensor=window.DeviceOrientationEvent
 if(!sensor)return note('Dieser Browser bietet keine Neigungsdaten an.')
 try{
  if(typeof sensor.requestPermission==='function'&&await sensor.requestPermission()!=='granted'){
   note('Zugriff auf Bewegung und Ausrichtung verweigert. Bitte in Safari erlauben.')
   return
  }
 }catch{note('Safari konnte die Sensorfreigabe nicht abrufen.');return}
 if(!target.isConnected||tiltSession)return
 let origin=null
 function handle({beta,gamma}){
  if(!Number.isFinite(beta)||!Number.isFinite(gamma))return
  const rad=Math.PI/180
  const a=(window.screen.orientation?.angle??window.orientation??0)*rad
  const u=Math.sin(gamma*rad)*Math.cos(beta*rad),v=Math.sin(beta*rad)
  const x=u*Math.cos(a)+v*Math.sin(a),y=v*Math.cos(a)-u*Math.sin(a)
  if(!origin||origin.a!==a){
   if(!origin){clearTimeout(tiltSession.timeout);note('Neigung aktiv')}
   origin={x,y,a}
  }
  lighting((x-origin.x)*3,(y-origin.y)*3)
 }
 note('Warte auf Sensorwerte …')
 tiltSession={handle,timeout:setTimeout(()=>{
  stopTilt();note('Keine Sensordaten. Bitte Bewegung und Ausrichtung in Safari prüfen.')
 },4500)}
 addEventListener('deviceorientation',handle)
}

function bindDial(dial){
 let first=null,timer,lightTimer,spread=0
 const fingers=new Map()
 function cancelTap(){clearTimeout(timer);first=null}
 function tap(p){
  if(first&&Math.hypot(first.x-p.x,first.y-p.y)<42){
   cancelTap();watchAction('Ansicht');return
  }
  cancelTap();first=p
  timer=setTimeout(()=>{
   first=null
   if(modal.open)return
   if(p.digital){watchAction('Zeiten');return}
   dial.classList.add('lit')
   clearTimeout(lightTimer)
   lightTimer=setTimeout(()=>dial.classList.remove('lit'),3000)
  },330)
 }
 const distance=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 dial.onpointerdown=e=>{
  if(e.button!==0)return
  dial.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,at:performance.now(),digital:!!e.target.closest('.digital')})
  if(fingers.size>1){
   cancelTap()
   for(const p of fingers.values())p.skip=true
   spread=fingers.size===2?distance():0
  }
 }
 dial.onpointermove=e=>{
  const p=fingers.get(e.pointerId)
  if(!p)return
  p.x=e.clientX;p.y=e.clientY
  if(Math.hypot(p.x-p.startX,p.y-p.startY)>14)p.skip=true
  if(fingers.size===2&&spread){
   const delta=distance()-spread
   if(Math.abs(delta)>36){w.view=delta>0?2:0;spread=0;paintWatch()}
  }
 }
 dial.onpointerup=e=>{
  const p=fingers.get(e.pointerId)
  fingers.delete(e.pointerId)
  if(p&&!p.skip&&performance.now()-p.at<500&&Math.hypot(e.clientX-p.startX,e.clientY-p.startY)<=14)tap(p)
 }
 dial.onpointercancel=dial.onlostpointercapture=e=>{if(fingers.delete(e.pointerId))cancelTap()}
 return ()=>{cancelTap();clearTimeout(lightTimer);fingers.clear()}
}
function initWatch(){
 paintWatch()
 const dial=$('.dial'),crown=$('[data-act="Krone"]')
 const unbind=bindDial(dial)
 $('.stage').onpointermove=e=>{if(!tiltSession&&e.pointerType==='mouse')lighting(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)}
 let wait,drag,held=false
 crown.onpointerdown=e=>{held=false;drag={x:e.clientX,y:e.clientY,s:shift};crown.setPointerCapture(e.pointerId);wait=setTimeout(()=>{held=true;drag=null;settings()},650)}
 crown.onpointermove=e=>{if(!drag)return;let d=drag.y-e.clientY;if(Math.abs(d)<4)return;held=true;clearTimeout(wait);shift=drag.s+Math.round(d/4)*(e.clientX-drag.x>15?86400000:60000);w.mode=2;paintWatch()}
 crown.onpointerup=crown.onpointercancel=()=>{clearTimeout(wait);drag=null}
 crown.onclick=e=>{if(held)e.stopPropagation()}
 let t
 function frame(){if(!document.hidden)updateWatch();t=setTimeout(frame,document.hidden?1000:chrono.start||w.motion===2?33:w.motion?90:200)}
 frame();cleanup=()=>{clearTimeout(t);clearTimeout(wait);unbind();stopTilt();wake?.release();shift=0}
}
function sunDot(p){
 const a=(p.h+p.m/60)*Math.PI/12
 return box(48.5-48*Math.sin(a),48.5+48*Math.cos(a),3,3,'','',round+'background:#ffd128;box-shadow:0 0 0 .25em #37372e')
}
function moonDisc(m){
 const k=Math.abs(2*m.fraction-1)*10
 return '<svg viewBox="0 0 20 20" style="left:47%;top:38%;width:6%;rotate:'+(m.phase>.5?180:0)+'deg"><circle cx="10" cy="10" r="10" fill="#454641"/><path d="M10 0 A10 10 0 0 1 10 20 A'+k+' 10 0 0 '+(m.fraction>.5?1:0)+' 10 0" fill="#e1dfd2"/></svg>'
}
