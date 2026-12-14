const names=['Armbanduhr','Taschenrechner','Transistorradio','Plattenspieler','Weltempfänger','Küchenwecker','Wetterstation','Tischkalender','Verstärker','Tonbandgerät','Belichtungsmesser','Metronom']
const helps=['Links wechselst du Farbe und Skala, rechts startest oder stoppst du den Chronographen. Tippe auf die Krone für den Sonnenring. Ziehe sie nach oben oder unten für Minuten, dabei nach rechts für Tage. Langes Drücken öffnet die Rückseite. Doppeltippen wechselt die Ansicht. Der Sonnenring zeigt Tageslicht in Gold, Nacht in Grau.','Die Tasten funktionieren auch mit der Tastatur. Prozent rechnet bei Addition und Subtraktion relativ zum Ausgangswert.','Der rechte Regler wechselt den Sender, der linke die Lautstärke. Drücke die orange Taste zum Starten. Für Live-Radio wird Internet benötigt.','Wähle eine lokale Audiodatei oder starte das Klangbeispiel. Tippe auf die Platte zum Pausieren und ziehe den Tonarm zum Suchen.','Die Frequenzskala ordnet internationale Internetstreams symbolischen Sendepositionen zu. Ziehe am rechten Regler zur Senderwahl.','Ziehe am Drehknopf für die Minuten. Bei gesperrtem Gerät kann sich der Signalton verzögern.','Temperatur, Luftfeuchte und Luftdruck von Open-Meteo. Zuletzt empfangene Werte bleiben lokal gespeichert.','Wische über den Kalender, um den Tag zu wechseln. Tippe unten auf das Datum, um direkt zu springen.','Die fünf Drehregler bearbeiten den Klang der lokalen Datei oder des Beispiels. Ziehe nach oben oder unten.','Aufnahme benötigt Mikrofonzugriff. Stoppe vor dem Verlassen und speichere die Aufnahme auf deinem Gerät.','Die Kamera liefert eine relative Bildhelligkeit. Die automatische Belichtung des Geräts beeinflusst den Schätzwert. Für reproduzierbare Werte stelle den Lichtwert manuell ein.','Tempo mit dem Schieber oder durch gleichmäßiges Tippen einstellen. Der erste Schlag jedes Taktes wird betont.']
let current=0,cleanup=()=>{},action=()=>{},notification,ctx,layout=get('layout',false)
const app=$('#app'),modal=$('dialog')
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
const btn=(t,a=t,primary=false)=>`<button class="${primary?'primary':''}" data-act="${esc(a)}">${esc(t)}</button>`
const group=s=>'<div class="group">'+s+'</div>',rows=arr=>arr.map(([k,v])=>'<div class="row">'+esc(k)+'<b>'+esc(v)+'</b></div>').join('')
const slider=(id,min,max,value,step=1)=>`<input type="range" aria-label="${id}" id="${id}" min="${min}" max="${max}" value="${value}" step="${step}">`
const icon=(a,path,on=false)=>`<button title="${a}" aria-label="${a}" data-act="${a}" class="${on?'on':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${path}"/></svg></button>`
const info=icon('Info','M12 10v8M12 6v2 M12 1a11 11 0 1 1 0 22 11 11 0 1 1 0-22')
function note(s){clearTimeout(notification);$('#notice').textContent=s;notification=setTimeout(()=>$('#notice').textContent='',3500)}
function show(t,s){$('article').onclick=null;$('article').innerHTML='<h2>'+esc(t)+'</h2>'+s;if(!modal.open)modal.showModal();modal.scrollTop=0}
function download(blob,name){let link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)}
async function json(url){let r=await fetch(url,{signal:AbortSignal.timeout(7500)});if(!r.ok)throw Error();return r.json()}
function audio(){ctx??=new AudioContext();if(ctx.state!=='running')ctx.resume();return ctx}
function tone(hz,len=.08,vol=.16,when){
 try{let c=audio(),at=when??c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.value=hz;o.connect(g).connect(c.destination);g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.start(at);o.stop(at+len)}catch{}
}
function drag(el,fn){
 let y=null,moved=false;el.style.touchAction='none'
 el.onpointerdown=e=>{y=e.clientY;moved=false;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(y===null)return;let d=y-e.clientY;if(Math.abs(d)<3)return;moved=true;y=e.clientY;fn(d)}
 el.onpointerup=el.onpointercancel=()=>y=null
 el.onclick=e=>{if(moved)e.stopPropagation()}
}
function render(){
 cleanup();cleanup=action=()=>{};modal.close();$('article').innerHTML='';document.onkeydown=null
 current=Number(location.hash.slice(1));if(!names[current-1])current=0
 const i=current;document.title=(i?names[i-1]+' · ':'')+'Weniger · Dieter Rams Collection'
 app.className=i?'detail':''
 if(!i){
 app.innerHTML=`<header><div><h1>Weniger<i>.</i></h1><p>Zwölf Instrumente, inspiriert von Dieter Rams</p></div><nav>${icon('Raster','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',!layout)}${icon('Liste','M2 5h20 M2 12h20 M2 19h20',layout)}${info}</nav></header><section class="gallery ${layout?'list':''}">${repeat(12,j=>`<a href="#${j+1}" class="tile" aria-label="${names[j]}"><div class="stage" inert>${instrument(j+1)}</div><div class="caption"><span class="num">${pad(j+1)}</span>${names[j]}</div></a>`)}</section><footer>Weniger · Dieter Rams Collection <span>Freie Interpretation · Unabhängig von Dieter Rams und Braun</span></footer>`
 try{scrollTo(0,Number(sessionStorage.getItem('scroll')||0))}catch{};return
 }
 app.innerHTML=`<header><nav>${icon('Sammlung','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z')}</nav><h2><span class="num">${pad(i)}</span>  ${names[i-1]}</h2><nav>${info}</nav></header><section class="stage">${instrument(i,true)}<div class="deskInfo" hidden></div></section><div class="controls"></div>`
 scrollTo(0,0)
 if(i===1){action=watchAction;initWatch()}
 if(i===2)calculator()
 if([3,4,5,9,10].includes(i))soundDevice(i)
 if(i===6)timerDevice()
 if(i===7)weatherLoad()
 if(i===8)calendar()
 if(i===11)meter()
 if(i===12)metronome()
}
document.addEventListener('click',async e=>{
 if(e.target.closest('.tile'))try{sessionStorage.setItem('scroll',scrollY)}catch{}
 if(e.target===modal||e.target.id==='close'){modal.close();return}
 let a=e.target.closest('button')?.dataset.act;if(!a)return
 if(current===1&&w.haptic)navigator.vibrate?.(12)
 if(a==='Raster'||a==='Liste'){layout=a==='Liste';save('layout',layout);render();return}
 if(a==='Sammlung'){if(current===10&&recordingRisk&&!confirm('Die Aufnahme wurde noch nicht gesichert. Wirklich verlassen?'))return;location.hash='';return}
 if(a==='Info')return show(current?names[current-1]:'Weniger.',current?'<p>'+helps[current-1]+'</p>':'<p>Dieter Rams Collection · Eine freie Interpretation seiner Gestaltungsideen von István Pálfy.</p><p>Zwölf digitale Gebrauchsgegenstände. Unabhängig von Dieter Rams und Braun.</p><p>Auf dem iPad in Safari über „Teilen“ und „Zum Home-Bildschirm“ installieren. Nach dem ersten Laden sind die lokalen Instrumente auch ohne Netz nutzbar, soweit der Browser den Speicher behält.</p><p>Uhr nach ipalfy/watch. Sonnen- und Mondberechnung mit SunCalc, Karte von Natural Earth, Zeitzonen über tz-lookup. Bei Ortssuche und Wetter werden Suchbegriff bzw. Koordinaten an Open-Meteo übermittelt. Kamera, Mikrofon und Audiodateien bleiben lokal.</p>')
 if(a==='Ton'){w.sound=!w.sound;tone(1400);settings();paintWatch();return}
 if(a==='Neigung'||a==='Wach halten'){try{
 if(a==='Neigung'){if(!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error();addEventListener('deviceorientation',tilt)}
 else wake=await navigator.wakeLock.request('screen')
 modal.close();note(a+' aktiv')}catch{modal.close();note('Auf diesem Gerät nicht verfügbar')}return}
 if(a==='Fertig'){modal.close();return}
 if(a.startsWith('timer:'))return timerAction(a.slice(6))
 if(modal.open&&!['CSV'].includes(a))modal.close()
 action(a)
 if(['Start / Runde','Stopp / Null'].includes(a)&&e.target.closest('article'))watchAction('Zeiten')
})
onhashchange=render
function calculator(){
 let n='0',base=0,op='',fresh=true
 action=k=>{
 if(!calcKeys.includes(k))return
 if(n==='Fehler')k='C'
 if(k==='C'){base=0;n='0';op='';fresh=true}
 else if(/^\d$/.test(k)){if(fresh||n==='0')n=k;else if(n.length<12)n+=k;fresh=false}
 else if(k===','){if(fresh)n='0';if(!n.includes('.'))n+='.';fresh=false}
 else if(k==='⌫')n=n.slice(0,-1).replace(/^-$|^$/,'0')
 else if(k==='±')n=String(-Number(n))
 else if(k==='%')n=String(Number(n)*(['+','−'].includes(op)?base:1)/100)
 else{if(!fresh||!op)base=Number(calculate(base,op,+n).toPrecision(12));op=k==='='?'':k;n=String(base);fresh=true}
 if(!isFinite(+n))n='Fehler'
 let r=$('.readout');r.textContent=(n.length>13?Number(n).toExponential(6):n).replace('.',',');r.style.fontSize=Math.min(9,74/r.textContent.length)+'em'
 }
 document.onkeydown=e=>{if(modal.open)return;let k=({Enter:'=',Escape:'C',Backspace:'⌫','*':'×','/':'÷','-':'−','.':','})[e.key]||e.key;if(calcKeys.includes(k)){e.preventDefault();action(k)}}
}
function calendar(){
 let d=new Date();d.setHours(12)
 const paint=()=>{$('.day').textContent=d.toLocaleDateString('de',{weekday:'long'}).toUpperCase();$('.date').textContent=pad(d.getDate());$('.month').textContent=d.toLocaleDateString('de',{month:'long',year:'numeric'}).toUpperCase();$('#cal').value=[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
 $('.controls').innerHTML=btn('Vortag')+'<input type="date" aria-label="Datum" id="cal">'+btn('Heute')+btn('Folgetag')
 $('#cal').onchange=e=>{if(e.target.value){d=new Date(e.target.value+'T12:00');paint()}}
 action=a=>{if(a==='Heute')d=new Date();else d.setDate(d.getDate()+(a==='Vortag'?-1:1));paint()}
 let x;$('.o8').onpointerdown=e=>x=e.clientX;$('.o8').onpointerup=e=>{if(Math.abs(e.clientX-x)>25)action(e.clientX>x?'Vortag':'Folgetag')};paint()
}
let timer=get('timer',{sec:900,end:0}),timerDone=false
function remaining(){return timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.sec}
function timerPanel(){show('Countdown',timerUI());bindTimer()}
function timerUI(){return group(slider('Minuten',1,60,Math.max(1,remaining()/60))+'<output id="count"></output>'+btn(timer.end?'Pause':'Start','timer:Start',true)+btn('Zurücksetzen','timer:Reset'))}
function setTimer(sec){timer={sec:Math.max(1,Math.min(3600,Math.round(sec))),end:0};save('timer',timer);timerPaint()}
function timerPaint(){
 let t=remaining(),s=pad(t/60)+':'+pad(t%60)
 if($('#count'))$('#count').textContent=s
 if(current===6){$('.readout').textContent=s;$('.knob b').style.rotate=t/10+'deg';$('.knob').style.outline='.6em solid #eee';$('.o6 .case').style.background='radial-gradient(circle,#ecebe4 62%,transparent 62.4%),conic-gradient(#f25a28 '+t/10+'deg,#eee 0)'}
}
function bindTimer(){$('#Minuten').disabled=!!timer.end;$('#Minuten').oninput=e=>setTimer(e.target.value*60);timerPaint()}
function timerAction(a){
 audio();if(a==='Reset')setTimer(900)
 else if(timer.end)setTimer(remaining())
 else timer.end=Date.now()+(timer.sec||900)*1000
 save('timer',timer);if(current===6)timerDevice();else timerPanel()
}
function timerDevice(){
 $('.controls').innerHTML=timerUI();bindTimer();drag($('.knob'),d=>{if(!timer.end){setTimer(timer.sec+d*6);$('#Minuten').value=timer.sec/60}})
 action=()=>timerAction('Start')
}
setInterval(()=>{if(timer.end&&remaining()===0){setTimer(900);for(let i=0;i<4;i++)setTimeout(()=>tone(900,.4),i*500);if(current===6)timerDevice();show('Zeit abgelaufen',btn('Fertig'))}if(timer.end)timerPaint()},250)
async function weatherLoad(){
 let [city,y,x]=here(),k='meteo'+y+','+x
 $('.controls').innerHTML=btn(city,'Ort')+'<output id="weather">Wetter wird geladen …</output>'+btn('Aktualisieren')
 let el=$('#weather')
 action=a=>a==='Ort'?locations():weatherLoad()
 function draw(data,extra){
 if(!el.isConnected)return
 all('.needle').forEach(n=>n.style.visibility='');let {temperature_2m:t,relative_humidity_2m:h,pressure_msl:p}=data
 all('.needle').forEach((n,j)=>n.style.rotate=Math.min(120,Math.max(-120,[(t+20)/60,h/100,(p-950)/100][j]*240-120))+'deg')
 el.textContent=t+' °C · '+h+' % · '+p+' hPa · '+data.time.replace('T',' ')+' UTC '+extra
 }
 let cached=get(k,null);if(cached)draw(cached,'· gespeichert')
 else all('.needle').forEach(n=>n.style.visibility='hidden')
 try{let data=await json('https://api.open-meteo.com/v1/forecast?latitude='+y+'&longitude='+x+'&current=temperature_2m,relative_humidity_2m,pressure_msl');save(k,data.current);if(!el.isConnected)return;all('.needle').forEach(n=>n.style.visibility='');draw(data.current,'· Open-Meteo')}
 catch{if(!cached)el.textContent='Keine Wetterdaten verfügbar'}
}
const localStations=[['Bayern 1','br1/obb'],['Bayern 2','br2/live'],['Bayern 3','br3/live'],['BR-Klassik','brklassik/live'],['BR24','br24/live'],['BR Heimat','brheimat/live']].map(([n,s])=>[n,'https://dispatcher.rndfnk.com/br/'+s+'/mp3/mid'])
const worldStations=[localStations[3],['San Francisco · Groove Salad','https://ice5.somafm.com/gsclassic-128-mp3'],['Paris · FIP','https://icecast.radiofrance.fr/fip-midfi.mp3'],['London · NTS 1','https://stream-relay-geo.ntslive.net/stream'],['Wien · Ö1','https://orf-live.ors-shoutcast.at/oe1-q2a'],['Seattle · KEXP','https://kexp-mp3-128.streamguys1.com/kexp128.mp3']]
let recordingRisk=false
function soundDevice(i){
 const radio=i===3||i===5,stations=i===3?localStations:worldStations,deck=i===10
 const controls=$('.controls'),obj=$('.object')
 controls.innerHTML=(radio?'<select aria-label="Sender">'+stations.map(([n],j)=>'<option value="'+j+'">'+n+'</option>').join('')+'</select>':deck?btn('Aufnahme')+btn('Stopp')+btn('Sichern'):btn('Audiodatei')+'<input type="file" accept="audio/*" hidden>')+btn(radio?'Einschalten':deck?'Wiedergabe':'Klangbeispiel','Start',true)+(radio?slider('Lautstärke',0,100,65):'<audio controls preload="none"></audio>')+'<output></output>'
 let player=$('audio')||new Audio(),url,stream,rec,blob,fx,timeout,idx=0,live=true
 const status=$('output'),play=$('.primary')
 function report(t){status.textContent=t}
 function load(b){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);player.src=url}
 function setup(){
 if(i!==9||fx)return
 let c=audio(),src=c.createMediaElementSource(player),bands=[120,1000,6000].map((f,j)=>{let b=c.createBiquadFilter();b.type=['lowshelf','peaking','highshelf'][j];b.frequency.value=f;return b})
 fx=[...bands,c.createStereoPanner(),c.createGain()]
 for(let b of fx){src.connect(b);src=b}src.connect(c.destination)
 }
 if(!deck&&!radio){
 player.src='studie.wav'
 $('input').onchange=e=>{let b=e.target.files[0];if(b){load(b);play.textContent='Start';report(b.name);start()}}
 $('.spin')?.addEventListener('click',()=>action('Start'))
 if(i===4){drag($('.arm'),d=>{if(player.duration)player.currentTime+=d*player.duration/200});player.ontimeupdate=()=>{if(player.duration)$('.arm')?.style.setProperty('--pos',24+20*player.currentTime/player.duration+'deg')}}
 }
 function stopped(){obj.classList.remove('playing');play.textContent=radio?'Einschalten':'Start';clearTimeout(timeout)}
 player.onpause=stopped;player.onended=stopped
 player.onplaying=()=>{clearTimeout(timeout);obj.classList.add('playing');play.textContent='Pause';if(radio)report('Live')}
 player.onerror=()=>{if(!live)return;stopped();report(radio?'Sender nicht erreichbar. Anderen wählen.':'Audio nicht lesbar.')}
 async function start(){
 if(deck&&!blob){report('Zuerst aufnehmen');return}
 if(radio){player.src=stations[idx][1];report('Verbinde …');clearTimeout(timeout);timeout=setTimeout(()=>{player.pause();report('Sender antwortet nicht')},12000)}
 try{setup();if(ctx)ctx.resume();await player.play()}catch(e){if(e.name!=='AbortError'){stopped();report('Wiedergabe nicht verfügbar')}}
 }
 function tune(j){
 let running=!player.paused;idx=(j+stations.length)%stations.length;$('select').value=idx
 if(i===3)rotate('tuner',idx*60);else $('.tuner').style.left=5+idx*17+'%'
 if(running)start()
 }
 if(radio){
 $('select').onchange=e=>tune(+e.target.value)
 $('#Lautstärke').oninput=e=>{player.volume=e.target.value/100;$('.knob b').style.rotate=player.volume*270-135+'deg'}
 $('#Lautstärke').oninput({target:$('#Lautstärke')});tune(0)
 }
 let values=[0,0,0,0,0]
 function adjust(j,d){
 if(radio){if(j)tune(idx+Math.sign(d));else {let v=$('#Lautstärke');v.value=Number(v.value)+d;v.oninput({target:v})}return}
 setup();let val=values[j]=Math.max(-100,Math.min(100,values[j]+d))
 if(j===3)fx[j].pan.value=val/100
 else fx[j].gain.value=j===4?Math.pow(10,val/100*0.4)*(val===-100?0:1):val*.12
 all('.knob b')[j].style.rotate=val*1.35+'deg';report(all('.knob')[j].dataset.act+' '+(j===3?val:Math.round((j===4?.04:.12)*val*10)/10+' dB'))
 }
 all('.knob').forEach((el,j)=>drag(el,d=>adjust(j,d)))
 action=async a=>{
 if(a==='Audiodatei')return $('input').click()
 if(a==='Aufnahme'){
 if(rec&&rec.state!=='inactive')return
 if(blob){report('Vor einer neuen Aufnahme sichern und Gerät erneut öffnen.');return}
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});if(!live){stream.getTracks().forEach(t=>t.stop());return}
 rec=new MediaRecorder(stream);let parts=[]
 rec.ondataavailable=e=>parts.push(e.data)
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(!live)return;blob=new Blob(parts,{type:rec.mimeType});load(blob);obj.classList.remove('playing');report('Aufnahme bereit · vor Verlassen sichern')}
 rec.start();recordingRisk=true;obj.classList.add('playing');report('● Aufnahme läuft')
 }catch{stream?.getTracks().forEach(t=>t.stop());report('Mikrofon nicht verfügbar')}return}
 if(rec&&rec.state!=='inactive'){if(a==='Stopp')rec.stop();if(a==='Pause'){if(rec.state==='recording'){rec.pause();report('Aufnahme pausiert');obj.classList.remove('playing')}else{rec.resume();report('● Aufnahme läuft');obj.classList.add('playing')}}return}
 if(a==='Sichern'){if(blob)recordingRisk=false;return blob?download(blob,'Weniger.'+(blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm')):report('Keine Aufnahme')}
 if(a==='Stopp'||a==='Pause'){player.pause();if(a==='Stopp')player.currentTime=0;return}
 let j=all('.knob').findIndex(el=>el.dataset.act===a)
 if(j>=0)return adjust(j,values[j]>=100?-200:10)
 if(player.paused)start();else{player.pause();if(radio)report('Aus')}
 }
 cleanup=()=>{recordingRisk=false;live=false;clearTimeout(timeout);if(rec&&rec.state!=='inactive')rec.stop();stream?.getTracks().forEach(t=>t.stop());player.pause();player.removeAttribute('src');player.load();if(url)URL.revokeObjectURL(url);fx?.forEach(b=>b.disconnect())}
}
function metronome(){
 let bpm=get('bpm',96),beats=4,n=0,next,t,taps=[],timers=new Set()
 $('.controls').innerHTML=btn('Start','Start',true)+slider('Tempo',30,240,bpm)+'<output></output>'+btn('Tippen')+btn('4/4','Takt')
 function draw(){$('.readout').textContent=bpm;$('output').textContent=bpm+' BPM';$('#Tempo').value=bpm;save('bpm',bpm)}
 $('#Tempo').oninput=e=>{bpm=+e.target.value;draw()}
 function schedule(){
 let now=ctx.currentTime;if(next<now-.1)next=now
 while(next<now+.1){
 let side=n%2?1:-1;tone(n%beats?880:1400,.065,.24,next)
 let id=setTimeout(()=>{timers.delete(id);$('.stick').style.transition='rotate '+60/bpm+'s ease-in-out';rotate('stick',side*21)},Math.max(0,next-now)*1000);timers.add(id);next+=60/bpm;n++
 }
 }
 function stop(){clearInterval(t);t=null;timers.forEach(clearTimeout);timers.clear();rotate('stick',0);$('.primary').textContent='Start'}
 action=a=>{
 if(a==='Takt'){beats=beats===6?2:beats+1;n=0;$('[data-act="Takt"]').textContent=beats+'/4';return}
 if(a==='Tippen'){let now=performance.now();if(now-taps.at(-1)>2000)taps=[];taps.push(now);taps=taps.slice(-6);if(taps.length>1)bpm=Math.max(30,Math.min(240,Math.round((taps.length-1)*60000/(now-taps[0]))));draw();return}
 if(t)return stop();next=audio().currentTime+.05;n=0;t=setInterval(schedule,25);schedule();$('.primary').textContent='Stopp'
 };cleanup=stop;draw()
}
function meter(){
 let stream,t,alive=true,video=document.createElement('video'),canvas=document.createElement('canvas'),g=canvas.getContext('2d',{willReadFrequently:true})
 canvas.width=canvas.height=32
 $('.controls').innerHTML=btn('Kamera','Kamera',true)+'<label>EV '+slider('EV',0,16,11,.1)+'</label><label>ISO <select id="iso">'+[100,200,400,800,1600,3200].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>ƒ <select id="f">'+[1.4,2,2.8,4,5.6,8,11,16].map(x=>'<option>'+x+'</option>').join('')+'</select></label><output></output>'
 function draw(){let ev=+$('#EV').value,v=2**ev*$('#iso').value/100/$('#f').value**2;rotate('needle',ev*15-120);$('output').textContent=(stream?'Kameraschätzung · ':'')+ev+' EV · '+(v>=1?'1/'+Math.round(v):(1/v).toFixed(1))+' s'}
 function stop(){clearInterval(t);stream?.getTracks().forEach(x=>x.stop());stream=null;video.srcObject=null;$('.primary').textContent='Kamera';draw()}
 $('#f').onchange=$('#iso').onchange=draw;$('#EV').oninput=stop;draw()
 action=async()=>{if(stream)return stop();try{
 stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(!alive){stream.getTracks().forEach(x=>x.stop());return}
 video.muted=true;video.playsInline=true;video.srcObject=stream;await video.play();if(!alive)return;$('.primary').textContent='Stopp'
 t=setInterval(()=>{g.drawImage(video,0,0,32,32);let data=g.getImageData(0,0,32,32).data,sum=0;for(let i=0;i<data.length;i+=4)sum+=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];$('#EV').value=10+2.2*Math.log2(Math.max(1,sum/1024)/118);draw()},300)
 }catch{if(alive){stop();note('Kein Kamerazugriff. EV manuell wählen.')}}}
 cleanup=()=>{alive=false;stop()}
}
render()
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>note('Offline-Modus nicht verfügbar'))

