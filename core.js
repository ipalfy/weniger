// Adapted from ipalfy/watch: angles, local elapsed time and lap display.
function angles(hours       , minutes       , seconds       , wide        ) {
 return [(hours + minutes/60 + seconds/3600)*(wide?15:30)-(wide?180:0), minutes*6+seconds/10, seconds*6]
}
function pad(n       ){return Math.floor(n).toString().padStart(2,'0')}
function formatSeconds(seconds       ) {
 const cs=Math.round(Math.abs(seconds)*100)
 return pad(cs/6000)+':'+pad(cs/100%60)+'.'+pad(cs%100)
}
function zoned(ms       ,zone       ){
 const parts=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(ms)
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]))
 return {h:+p.hour,m:+p.minute,s:+p.second,date:[p.year,p.month,p.day].join('-'),time:p.hour+':'+p.minute}
}
function localInstant(date       ,time       ,zone       ){
 const naive=Date.parse(date+'T'+time+'Z')
 let t=naive
 for(let i=0;i<3;i++){let p=zoned(t,zone); t+=naive-Date.parse(p.date+'T'+p.time+'Z')}
 return t
}
function calculate(a       ,op       ,b       ){
 switch(op){case '+':return a+b;case '−':return a-b;case '×':return a*b;case '÷':return a/b;default:return b}
}
