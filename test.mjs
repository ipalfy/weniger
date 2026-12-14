import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const env={window:{},Intl,Date}
for(const f of ['core','suncalc','tz','objects'])vm.runInNewContext(fs.readFileSync('dist/'+f+'.js','utf8'),env)
const {angles,localInstant,zoned,calculate,formatSeconds,tzlookup}=env
for(const [date,zone,length] of [['2026-03-29','Europe/Berlin',23],['2026-10-25','Europe/Berlin',25],['2026-06-15','Asia/Kathmandu',24]]){
 const next=new Date(Date.parse(date)+86400000).toISOString().slice(0,10)
 assert.equal(localInstant(next,'00:00',zone)-localInstant(date,'00:00',zone),length*3600000)
}
for(const z of ['Europe/Vienna','Asia/Kathmandu','Pacific/Auckland','America/New_York','Asia/Tokyo']){
 const t=localInstant('2026-12-31','23:59',z)
 assert.equal(zoned(t,z).time,'23:59')
 assert.equal(zoned(t+60000,z).date,'2027-01-01')
}
assert.equal(angles(12,0,0,true)[0],0)
assert.equal(angles(6,0,0,true)[0],-90)
assert.equal(angles(18,0,0,true)[0],90)
assert.equal(angles(3,30,0,false)[0],105)
assert.equal(formatSeconds(59.999),'01:00.00')
assert.equal(formatSeconds(3600.499),'60:00.50')
assert.equal(calculate(4,'×',3),12)
assert.equal(tzlookup(48.137,11.576),'Europe/Berlin')
assert.equal(tzlookup(35.68,139.69),'Asia/Tokyo')
const sun=env.window.SunCalc.getTimes(new Date('2026-06-21T12:00Z'),48.137,11.576)
assert.ok((sun.sunset-sun.sunrise)/3600000>15)
for(const file of fs.readdirSync('dist').filter(x=>x.endsWith('.js')))new vm.Script(fs.readFileSync('dist/'+file,'utf8'))
console.log('Time zones, DST, hand positions, lap rounding, arithmetic, solar day and JS syntax OK')
