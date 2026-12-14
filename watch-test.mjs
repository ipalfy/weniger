import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const events=[],settings={},timers=new Map()
let id=0,handle
const dial={isConnected:true,setPointerCapture(){},classList:{add:k=>events.push(k),remove:k=>events.push('-'+k)}}
const window={screen:{orientation:{angle:0}},DeviceOrientationEvent:{requestPermission:async()=>'granted'}}
const c={Intl,Date,window,performance,modal:{close(){},open:false},note:t=>events.push(t),
 setTimeout:(f,ms)=>{timers.set(++id,{f,ms});return id},clearTimeout:i=>timers.delete(i),
 addEventListener:(k,fn)=>handle=fn,removeEventListener:()=>handle=null}
for(const f of ['core','objects','watch'])vm.runInNewContext(fs.readFileSync('dist/'+f+'.js','utf8'),c)
c.document={querySelector:s=>s==='.dial'?dial:{style:{setProperty:(k,v)=>settings[k]=v}}}
c.watchAction=a=>events.push(a)
c.paintWatch=()=>events.push('zoom')
function advance(ms){for(const [i,t] of timers)if(t.ms<=ms){timers.delete(i);t.f()}}
function down(id=1,x=5,digital=false){dial.onpointerdown({button:0,pointerId:id,clientX:x,clientY:10,target:{closest:()=>digital}})}
function up(){dial.onpointerup({pointerId:1,clientX:5,clientY:10})}
const off=c.bindDial(dial)
down();up();advance(340);assert.equal(events.pop(),'lit');advance(3000);assert.equal(events.pop(),'-lit')
down();up();down();up();advance(500);assert.deepEqual(events.splice(0),['Ansicht'])
down(1,5,true);up();advance(500);assert.equal(events.pop(),'Zeiten')
down();dial.onpointercancel({pointerId:1});up();advance(500);assert.equal(events.length,0)
down();down(2,30);dial.onpointermove({pointerId:2,clientX:110,clientY:10});up();advance(500);assert.deepEqual(events.splice(0),['zoom']);off()
await c.toggleTilt()
handle({beta:null,gamma:null});assert(!events.includes('Neigung aktiv'))
handle({beta:10,gamma:1});assert.equal(events.pop(),'Neigung aktiv')
const light=settings['--light'];handle({beta:10,gamma:12});assert.notEqual(settings['--light'],light)
window.screen.orientation.angle=90;handle({beta:5,gamma:5});handle({beta:19,gamma:5});assert.notEqual(settings['--light'],light)
c.stopTilt();assert(!handle)
await c.toggleTilt();advance(4500);assert.match(events.pop(),/Keine Sensordaten/);assert(!handle)
window.DeviceOrientationEvent.requestPermission=async()=>'denied';await c.toggleTilt();assert.match(events.pop(),/verweigert/)
const html=c.watchFace(true)
assert.equal((html.match(/pusher side/g)||[]).length,4)
assert.equal((c.ticks(true).match(/<span/g)||[]).length,24)
assert(!html.includes('W E N'))
console.log('Tap, double tap, digital time, cancel, pinch, orientation, timeout, denial and dial OK')
