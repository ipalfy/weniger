const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const pos=(x,y,w,h)=>`left:${x}%;top:${y}%;width:${w}%;height:${h}%;`
const box=(x,y,w,h,c='',body='',css='')=>`<div class="${c}" style="${pos(x,y,w,h)}${css}">${body}</div>`
const label=(x,y,size,t,c='',css='')=>`<span class="${c}" style="left:${x}%;top:${y}%;transform:translate(-50%,-50%);white-space:nowrap;font-size:${size}em;${css}">${t}</span>`
const key=(x,y,d,t,a,c='',size=4,h=d)=>`<button aria-label="${a}" data-act="${a}" class="key ${c}" style="${pos(x,y,d,h)}"><span style="font-size:${size}em">${t}</span></button>`
const knob=(x,y,d,a,deg=-30,h=d)=>`<button class="knob" aria-label="${a}" data-act="${a}" style="${pos(x,y,d,h)}"><b style="inset:0;rotate:${deg}deg"><i></i></b></button>`
const round='border-radius:50%;',black='background:#222320;',steel='background:var(--metal);'
function scaleDial(x,y,d,vals,unit,value,min,max,angle=0){
 return box(x,y,d,d,'',repeat(41,i=>box(49.5,6,1,i%5?3:6,'','',black+'transform-origin:50% '+4400/(i%5?3:6)+'%;rotate:'+(i*6-120)+'deg'))+
 vals.map((v,i)=>{let a=(-120+240*i/(vals.length-1))*Math.PI/180;return label(50+31*Math.sin(a),50-31*Math.cos(a),d*.073,v)}).join('')+label(50,74,d*.09,unit)+
 box(49,12,2,43,'needle','','background:#ed4f1b;transform-origin:50% 88.37%;rotate:'+((value-min)/(max-min)*240-120+angle)+'deg')+box(46,46,8,8,'','',round+black),round+'color:#222;background:#f4f3ea;box-shadow:0 0 0 .7em #333,inset .6em .8em 1.6em #0003')
}
const calcKeys=['C','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0',',','⌫','=']
const screen=(x,y,w,h,size,t)=>box(x,y,w,h,'screen',label(93,52,size,t,'readout','transform:translate(-100%,-50%);font-family:monospace'))
function instrument(i,live=false){
 let content=''
 switch(i){
 case 1:content=watchFace(live);break
 case 2:content=box(19,1,62,98,'case coal',screen(8,6,84,15,9,live?'0':'12.345')+calcKeys.map((k,j)=>key(8+j%4*22,26+Math.floor(j/4)*14,17.8,k,k,j===19?'yellow':!j?'orange':j<4||j%4===3?'gray':'black',5,11.3)).join(''),'border-radius:5em');break
 case 3:case 5:{
 let world=i===5
 content=box(1,world?15:19,98,world?70:62,'case '+(world?'coal':''),
 (world?box(5,8,90,25,'',repeat(80,j=>box(2+1.2*j,12,.32,j%5?15:32,'','','background:#ddd'))+repeat(8,j=>label(5+j*12,68,2.7,88+j*3))+box(35,0,.7,100,'tuner','','background:var(--red)'),'background:#131413;box-shadow:inset 0 1em 2em #000'):'')+
 box(6,world?39:10,world?50:51,world?53:81,'grill','',world?'':round)+
 (world?'':box(63,12,30,47.42,'',repeat(48,j=>box(49.4,6,1.2,j%4?5:10,'','',black+'transform-origin:50% '+(4400/(j%4?5:10))+'%;rotate:'+j*7.5+'deg'))+repeat(6,j=>label(50+26*Math.sin(j*Math.PI/3),50-26*Math.cos(j*Math.PI/3),2.5,88+j*4))+box(49,5,2,46,'tuner','','background:#e53e15;transform-origin:50% 98%;rotate:51deg')+box(46,46,8,8,'','',black+round),round+'background:#f4f2df;box-shadow:inset .2em .5em 1em #3336,0 0 0 .7em #32352d'))+
 knob(62,world?52:67,14,'Lautstärke',45,world?19.6:22.1)+knob(80,world?52:67,14,'Sender',-35,world?19.6:22.1)+key(87,world?81:5,5,'','Radio','orange',2,world?7:7.9),
 world?'':'background:linear-gradient(140deg,#bbcab4,#8a9e89);border-radius:5em;box-shadow:inset .35em .4em .5em #fff7,inset -.5em -.6em .5em #26342657,0 .7em #748773,var(--shade)');break}
 case 4:content=box(0,10,100,80,'case',box(5,6,70,87.5,'spin',box(32,32,36,36,'orange',label(50,26,3,'A')+box(46,46,8,8,'','',round+steel),round),round+'background:repeating-radial-gradient(circle,#fff1 0 .16em,transparent .2em .74em),conic-gradient(#101010,#393938,#121212,#30302f,#101010,#393938,#121212,#30302f,#101010);box-shadow:0 .6em 1em #0007')+box(78,9,14,17.5,'','',round+black)+box(83,12,3,62,'arm',box(-55,83,210,23,'','',black),steel+'box-shadow:1em .5em 1em #0004;transform-origin:50% 9%;rotate:4deg;transition:rotate .7s')+key(82,80,9,'▶︎','Start','orange',3,11.25));break
 case 6:content=box(10,10,80,80,'case',repeat(60,j=>box(49.77,4,.46,j%5?4:8,'','',black+'transform-origin:50% '+(4600/(j%5?4:8))+'%;rotate:'+6*j+'deg'))+repeat(12,j=>label(50+33*Math.sin(j*Math.PI/6),50-33*Math.cos(j*Math.PI/6),4,j*5))+knob(26,26,48,'Minuten',90)+box(49,29,2,12,'orange')+label(50,60,4,'15:00','readout'),round);break
 case 7:content=box(0,27,100,46,'case',box(4,17,92,200,'',scaleDial(0,0,29,[-20,0,20,40],'°C',18,-20,40)+scaleDial(35.5,0,29,[0,25,50,75,100],'%',60,0,100)+scaleDial(71,0,29,[950,1000,1050],'hPa',1018,950,1050)));break
 case 8:content=box(7,14,86,72,'case coal',label(50,14,4,new Date().toLocaleDateString('de',{weekday:'long'}).toUpperCase(),'day','letter-spacing:.18em')+box(7,25,86,56,'',label(50,50,39,pad(new Date().getDate()),'date','font-weight:600;letter-spacing:-.04em')+box(0,49,100,2,'','',black),'background:#f2f1e9;color:#20211f;border-radius:1em')+label(50,90,4,new Date().toLocaleDateString('de',{month:'long',year:'numeric'}).toUpperCase(),'month'));break
 case 9:content=box(0,23,100,54,'case',box(6,12,52,22,'grill')+repeat(4,j=>knob(7+j*15,55,10,['Bass','Mitten','Höhen','Balance'][j],0,18.52))+knob(68,22,26,'Pegel',35,48.15)+key(88,80,5,'','Start','orange',2,9.26));break
 case 10:content=box(0,11,100,78,'case',repeat(2,j=>box(5+j*48,7,42,53.85,'spin',repeat(3,k=>box(40,12,20,26,'','',round+black+'transform-origin:50% 146%;rotate:'+120*k+'deg'))+box(43,43,14,14,'','',round+black),round+steel+'box-shadow:0 0 0 1em #222,0 1em 2em #0007'))+box(25,63,50,8,'','',black)+['●','■','▶︎','Ⅱ'].map((k,j)=>key(20+16*j,77,11,k,['Aufnahme','Stopp','Start','Pause'][j],j?'black':'orange',4,14)).join(''));break
 case 11:content=box(19,2,62,96,'case coal',box(26,5,48,31,'','',round+'background:radial-gradient(circle at 35% 29%,white,#deded8 53%,#858780 75%);box-shadow:0 .6em 1em #0008')+box(8,41,84,54.25,'',scaleDial(2,2,96,[0,4,8,12,16],'EV',11,0,16)));break
 case 12:content=box(20,3,60,94,'case',box(44,7,12,64,'','',black)+box(48,9,4,66,'stick',box(-250,23,600,16,'','',steel),steel+'transform-origin:50% 100%;rotate:-18deg')+box(42,70,16,10.2,'','',round+black)+label(50,89,5,'96','readout')+key(76,84,15,'▶︎','Start','orange',3,9.57));break
 }
 return '<div class="object o'+i+'">'+content+'</div>'
}
