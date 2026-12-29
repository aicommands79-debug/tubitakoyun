const {chromium}=require(process.env.PLAYWRIGHT_CORE||'playwright-core');
const fs=require('fs'),dir=__dirname+'/',data=JSON.parse(fs.readFileSync('TUBITAK OYUN/game/harita.json','utf8')),out='TUBITAK OYUN/game/atlas/';
fs.mkdirSync(out,{recursive:true})
const geo=JSON.parse(fs.readFileSync(dir+'ne_50m_land.geojson')).features.flatMap(f=>f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).filter(p=>p[0].some(([x,y])=>x>-18&&x<48&&y>30&&y<52))
const big={
10:[25,41,73,[[28.95,41.04,-53,-73],[28.92,41.01,-68,69],[25.9,39.5],[28.97,41.01,94,23],[21.4,42.6]]],
1:[29,40,86,[[26.56,41.68],[28.94,41.03],[26.67,40.41],[32.49,37.87],[27.43,38.62]]],
2:[20,43,45,[[20.46,44.81],[12.33,45.44],[29.07,41.08],[20.9,43.5,55,40],[12.45,41.9]]],
3:[28.7,41.6,51,[[29.05,41.08,95,-65],[35.38,45.03],[28.97,41.026,-94,-40],[22.4,37.5],[28.96,41.01,22,96]]],
4:[19,42,43,[[26.56,41.68,-54,-84],[26.49,41.35,-86,52],[8.94,44.41],[28.98,41.02,58,-42],[28.92,41.02,23,80]]],
18:[20,43,45,[[28.93,41.05,35,-85],[12.33,45.44],[12.45,41.9],[28.95,41.02,45,68],[27.7,41.2,-100,0]]],
20:[16,41,17.8,[[28.95,41.02,-56,-68],[28.98,41.01,48,58],[39.72,41],[22.4,37.5,-56,94],[-10.5,39]]]
}
const local={
5:[null,[956,498],[851,69],[722,407],[297,326]],
6:[[297,326],[353,224],[882,576],[618,281],[226,393]],
7:[[540,372],[170,291],null,[454,506],[662,109]],
8:[[851,69],[754,154],[166,309],[690,242],[297,326]],
9:[[549,145],[396,128],[462,219],[684,224],[674,104]],
10:[[453,177],[284,366],null,[564,392],null],
11:[[386,170],[297,326],[722,407],null,[171,307]],
12:[[166,309],[143,456],[722,407],[353,224],[752,513]],
13:[[297,326],[353,224],[252,470],[530,269],[167,327]],
14:[[318,322,87,-4],[386,170],[296,326,-68,-52],[287,363,-16,74],[690,242]],
15:[[353,224],[722,407,50,-25],[684,205],[685,435,-24,52],[431,355]],
16:[[722,407],[684,205],[139,461],[462,219],[166,309]],
17:[[722,407],[223,526],null,[333,71],[541,412]],
18:[],
19:[[463,321],null,[431,382,-65,40],[595,404],[549,145]]
}
const inset={5:[28.25,41.25,100,[[27.8,41.4]]],7:[26.7,38.9,52,[[26,38.37]]],10:[23.8,41,20,[[25.8,39.4],[21.4,42.6]]],11:[20.5,45,23,[[20.46,44.81]]],17:[27.1,41.3,70,[[26.56,41.68]]],19:[33.9,38.1,36,[[33.6,37.8]]]}
async function pageCleanup(b){await Promise.all(b.contexts().flatMap(x=>x.pages()).map(p=>p.close()));process.exit(0)}
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const page=await browser.newPage()
await page.evaluate(g=>window.land=g,geo)
for(let i=1;i<=20;i++){
const {png,xy}=await page.evaluate(({i,region,city,mini})=>{
const el=document.createElement('canvas'),W=el.width=1060,H=el.height=650,c=el.getContext('2d')
const sea='#c1cad1',earth='#f4ede1',ink='#2B4865',coast='#241c15',rust='#8c2d2d'
function draw(d,fill,stroke,w=2){let path=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(path)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(path)}}
function label(t,x,y,size=23,a=0,color=ink){c.save();c.translate(x,y);c.rotate(a);c.font='italic '+size+'px Georgia';c.textAlign='center';c.fillStyle=color;c.fillText(t,0,0);c.restore()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function geoMap(w,h,[lon,lat,k,points]){
 let project=([x,y])=>[Math.round(w/2+(x-lon)*k),Math.round(h/2+(lat-y)*k/Math.cos(lat*Math.PI/180))]
 c.fillStyle=sea;c.fillRect(0,0,w,h)
 for(let poly of land){c.beginPath();for(let ring of poly){ring.forEach((p,j)=>j?c.lineTo(...project(p)):c.moveTo(...project(p)));c.closePath()}c.fillStyle=earth;c.fill('evenodd');c.lineWidth=1.5;c.strokeStyle=coast;c.stroke()}
 return points.map(p=>[...project(p),...p.slice(2)])
}
let pts
if(region){
 pts=geoMap(W,H,region)
 if(i==10){label('B A L K A N L A R',342,91);label('Ege Denizi',458,565);label('Karadeniz',883,128)}else if(i==1){label('T R A K Y A',401,97);label('Marmara Denizi',490,311);label('A N A D O L U',751,390);label('Karadeniz',750,117)}
 else if(i==3){label('Karadeniz',680,210,31);label('A N A D O L U',757,524);label('B A L K A N L A R',242,192)}
 else if(i==20){label('A V R U P A',465,190,29);label('Akdeniz',453,489,26);label('K U Z E Y   A F R İ K A',422,591)}
 else{label('B A L K A N L A R',522,426);label('Adriyatik',342,358,22,.81);label('Karadeniz',966,242,21);label('Akdeniz',232,570,28)}
}else{
 pts=city
 c.fillStyle=sea;c.fillRect(0,0,W,H)
 draw('M-5 -5 H936 Q901 54 840 98 L775 167 Q739 234 685 249 Q632 248 593 219 C554 176 510 187 478 159 Q372 84 308 26 L286 38 Q333 95 392 141 C468 228 493 219 520 251 Q594 314 718 321 L764 316 Q791 331 785 391 L752 453 Q716 501 624 493 L530 489 Q484 509 437 515 L350 510 Q293 525 220 542 L110 591 L-5 630Z',earth,coast,3)
 draw('M1064 17 L1024 48 993 132 Q945 148 950 207 L910 264 Q891 317 932 349 L964 365 964 413 Q936 442 1001 462 L1018 499 1064 516Z',earth,coast,3)
 draw('M848 560 l32 -18 30 36 -33 24Z M943 562 l12 8 19 -26 -21 -2Z',earth,coast)
 draw('M389 143 L354 222 295 326 254 451 222 539 354 504 436 509 528 482 630 486 706 491 749 449 780 388 757 320 716 328 600 305 522 259 456 211Z','#eae0cf','#b59d77',2)
 for(let d of ['M297 326 Q473 370 700 431','M354 222 L461 320 539 410 697 432','M225 533 L372 463 536 411','M465 217 Q544 352 700 432','M462 318 L570 319 681 419','M352 506 L363 386 500 269'])draw(d,null,'#faf0da',5)
 let wall='M389 143 L354 222 295 326 254 451 222 539'
 draw(wall,null,'#5c4e40',8);c.setLineDash([5,15]);draw(wall,null,'#856c4f',15);c.setLineDash([])
 draw('M589 208 L651 139 723 187 707 236 664 239Z','#e2cfaa','#aa8f68',4)
 label('M a r m a r a   D e n i z i',533,596,29);label('Haliç',i==13?595:555,i==13?267:252,24,.48)
 label('Boğaz',858,291,25,-1.31);label('Galata',i==15?614:657,i==15?127:175,21);label('Kara surları',i==14?166:246,249,21,-1.06,'#816446')
 if(mini){c.save();c.translate(18,18);c.beginPath();c.rect(0,0,256,172);c.clip()
 let other=geoMap(256,172,mini);c.restore();c.lineWidth=3;c.strokeStyle=ink;c.strokeRect(18,18,256,172)
 pts=pts.map(p=>{if(p)return p;let [x,y]=other.shift();return[x+18,y+18]})}
}
for(let m=0;m<16;m++){let a=Math.PI*m/8;draw('M1001 75l'+(1300*Math.cos(a))+' '+(1300*Math.sin(a)),null,'#B08A3C3A',1.5)}
for(let y=25;y<H;y+=60)for(let x=24;x<W;x+=60) {draw('M'+x+' '+y+'h6m-3 -3v6',null,'#193b382b',1)}
c.strokeStyle='#315a5666';c.lineWidth=2;c.strokeRect(1,1,W-2,H-2)
label('K',1001,44,21);draw('M1001 53 L986 106 1001 95 1016 106Z',ink);draw('M1001 53 V95 L1016 106Z','#b08a3c')
const xy=pts.map(([x,y,dx=0,dy=0])=>{if(dx||dy){draw('M'+x+' '+y+'l'+dx+' '+dy,null,rust,3);dot(x,y,5,rust)}return [x+dx,y+dy]})
return {png:el.toDataURL().split(',')[1],xy}
},{i,region:big[i],city:local[i],mini:inset[i]})
xy.forEach(([x,y],j)=>{if(x<40||y<40||x>1020||y>610||xy.slice(0,j).some(([u,v])=>Math.hypot(x-u,y-v)<83))console.log('check',i,j+1,xy);data[i-1].points[j].pos=[x,y]})
const name=big[i]||inset[i]||i==13||i==14||i==15?'map'+i:'city'
data[i-1].image='atlas/'+name+'.png'
data[i-1].type=big[i]?'Bölge haritası':inset[i]?'İstanbul ve çevresi  •  Sol üstte ayrı ölçek':'İstanbul ve Haliç'
fs.writeFileSync(out+name+'.png',Buffer.from(png,'base64'))
}
fs.writeFileSync('TUBITAK OYUN/game/harita.json',JSON.stringify(data,null,2))
}finally{await pageCleanup(browser)}
})()


