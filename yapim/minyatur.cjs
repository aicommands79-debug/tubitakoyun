// Miniature plates, figures and ornaments. Build from the project root with Node and Playwright.
const fs=require('fs'), path=require('path')
const {chromium}=require(process.env.PLAYWRIGHT_CORE||'playwright-core')
const out='TUBITAK OYUN/game/film/'
const ink='#241C15',muted='#5C4E40',gold='#B08A3C',red='#8C2D2D',blue='#2B4865',green='#3D6B4F',paper='#F4EDE1',cream='#FAF6EE',sand='#EAE0CF',rule='#D4C5AE',ochre='#A36820',night='#1E3144',ground='#DDD0BC'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),tint=(c,a)=>'<g opacity="'+a+'">'+c+'</g>'
function g(x,y,c,s=1,r=0,sy=s){return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+' '+sy+')">'+c+'</g>'}
function raw(tag,attrs,fill,stroke,w){return '<'+tag+' '+attrs+' fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+w+'"/>'}
function box(x,y,w,h,f,c=ink,d=1.5){return raw('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"',f,c,d)}
function p(a,f,c=ink,w=1.5){return raw('path','d="'+a+'"',f,c,w)}
function e(x,y,a,b,f,c=ink,w=1.5){return raw('ellipse','cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"',f,c,w)}
function circle(x,y,a,f,c=ink,w=1.5){return e(x,y,a,a,f,c,w)}
function line(x,y,a,b,c=ink,w=1.5){return p('M'+x+' '+y+'L'+a+' '+b,'none',c,w)}
function star(x,y,r,f=gold){return g(x,y,many(2,i=>g(0,0,box(-r*.7,-r*.7,1.4*r,1.4*r,f,ink,.8),1,45*i))+circle(0,0,r*.32,red,ink,.8))}
function band(w,h,col=blue){return box(0,0,w,h,col)+many(Math.ceil(w/h),i=>g(h*(i+.5),h*.5,p('M-12 0L0 -10 12 0 0 10Z',null,gold,1)+circle(0,0,3,cream,gold),h/25))}
function svg(w,h,d){return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round"><defs>'+[
['tile',44,44,box(0,0,44,44,blue,null)+p('M0 22 22 0 44 22 22 44Z',null,gold,1)+star(22,22,8)+circle(0,0,6,cream,gold)],
['bricks',60,28,box(0,0,60,28,sand,null)+p('M0 0H60M0 14H60M0 0V14M30 14V28',null,rule,1.2)],
['water',80,25,box(0,0,80,25,blue,null)+p('M-10 7Q0 2 10 7T30 7T50 7T70 7T90 7M15 18Q25 13 35 18T55 18',null,rule,.85)],
['rug',55,41,box(0,0,55,41,red,null)+p('M0 20 27 0 55 20 27 41Z',null,gold)+p('M16 21L27 12 38 21 27 30Z',blue,gold)+circle(27,21,3,cream,null)],
['stripe',10,10,p('M0 10 10 0',null,muted,.6)]
].map(([id,w,h,c])=>'<pattern id="'+id+'" width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse">'+c+'</pattern>').join('')+'</defs>'+d+'</svg>'}
const tile='url(#tile)',brick='url(#bricks)',rug='url(#rug)',water='url(#water)',hatch='url(#stripe)'
function wave(x,y,s=1){return g(x,y,p('M0 0Q17 -12 34 0T68 0T102 0M23 9Q40 -3 57 9T91 9',null,cream,1.5),s)}
function cloud(x,y,s=1){return g(x,y,p('M0 0Q22 -9 38 -9C35 -26 61 -29 77 -19C94 -53 144 -46 153 -24Q184 -33 200 -12L248 0Z',cream,gold,1.2)+p('M30 -3H169M70 -11Q84 -8 93 -18T137 -24',null,gold,1.2),s)}
function tree(x,y,s=1,c=green){return g(x,y,box(-4,-38,8,38,muted)+p('M0 -12C-37 -10 -21 -124 0 -169C21 -124 37 -10 0 -12Z',c)+p('M0 -145V-16M-12 -66L0 -52 12 -66M-10 -97L0 -83 10 -97M-9 -39L0 -31 9 -39',null,rule,1.4),s)}
function flower(x,y,s){return g(x,y,p('M0 0Q4 -20 -1 -31M0 -6Q-15 -10 -12 -19Q-3 -17 0 -6M1 -12Q2 -23 12 -25Q12 -15 1 -12',green)+p('M0 -28Q-10 -32 -7 -44L-2 -38 0 -47 3 -38 8 -44Q9 -30 0 -28',red),s)}
function arch(x,y,w,h,f){return g(x,y,p('M0 0V-68Q0 -86 25 -100Q50 -86 50 -68V0Z',f),w/50,0,h/100)}
function house(x,y,s=1,c=red,roof=false){return g(x,y,box(-39,-62,78,62,paper)+box(-39,-62,78,5,gold)+p(roof?'M-47 -62L-20 -90H55L46 -62Z M-47 -62L-5 -74H55L46 -62Z':'M-48 -62L0 -95 48 -62Z',c)+p('M-28 -67L-5 -85M-12 -66L-1 -84M7 -66L3 -84M25 -66L8 -84',null,rule,1)+arch(-8,0,16,28,muted)+many(3,i=>arch(-30+i*24,-35,12,17,blue)),s)}
function dome(x,y,s=1,byz=false){return g(x,y,box(-82,-73,164,73,brick)+p('M-91 -73Q-80 -142 0 -143Q80 -142 91 -73Z',byz?red:blue)+many(7,i=>p('M0 -143Q'+(i-3)*23+' -138 '+(i-3)*24+' -73',null,rule,1.3))+box(-90,-76,180,9,gold)+many(7,i=>arch(-74+i*22,-39,15,24,blue))+arch(-15,0,30,34,muted)+line(0,-145,0,-163)+circle(0,-150,4,gold)+(byz?line(-6,-159,6,-159):circle(0,-164,3,gold)),s)}
function sophia(x,y,s,after=false){return g(x,y,dome(-123,0,.92,true)+dome(123,0,.92,true)+dome(0,-49,1.45,true)+box(-119,-82,238,82,brick)+many(7,i=>arch(-111+33*i,0,23,66,blue))+many(2,i=>g(i?137:-137,0,box(-17,-175,34,175,sand)+p('M-25 -175L0 -206 25 -175Z',red)+arch(-6,-128,12,25,ink)))+(after?g(203,0,box(-6,-191,12,191,ochre)+p('M-13 -191L0 -252 13 -191Z',blue)+box(-14,-165,28,8,gold)):""),s)}
function tower(x,y,s=1,roof=false){return g(x,y,box(-44,-158,88,158,brick)+box(-49,-158,98,17,rule)+many(5,i=>box(-49+21*i,-171,14,14,ground))+many(3,i=>arch(-29+i*24,-95,10,24,muted))+arch(-16,0,32,50,muted)+box(-45,-68,90,5,rule)+(roof?p('M-59 -170L0 -247 59 -170Z',red)+line(0,-250,0,-264)+circle(0,-265,4,gold):''),s)}
function walls(x,y,count,s=1,broke=-1){return g(x,y,many(count,i=>g(i*158,0,i==broke?p('M0 0V-106L33 -98 36 -58 67 -56 85 -26 111 -58 118 -102 158 -101V0Z',brick):box(0,-107,158,107,brick)+many(8,j=>box(j*20,-120,12,13,ground))+box(0,-93,158,5,rule)))+many(count+1,i=>tower(i*158,0,.85)),s)}
function sail(x,y,s=1,col=red,open=true){return g(x,y,p('M-144 -54Q-32 -29 99 -46L146 -74 110 -16Q10 9 -107 -11Z',muted)+p('M-127 -36Q-10 -12 113 -32M-128 -44Q-9 -21 121 -40',null,gold,4)+many(9,i=>circle(-93+i*22,-21,3,rule))+line(-32,-42,-32,-227,ink,4)+line(62,-46,62,-172,ink,4)+p('M-32 -209L-130 -54M-32 -197L62 -160 124 -60',null,ink,1.5)+(open?p('M-44 -194L-118 -80Q-40 -100 49 -59Z',cream)+p('M-42 -183L-50 -89Q-30 -83 -9 -79Z',col)+p('M53 -148L-1 -64Q58 -90 119 -59Z',sand)+p('M-42 -193L50 -57M53 -148L120 -58',null,muted,4):p('M-39 -190L-22 -60 -10 -69Z M55 -140L72 -65 79 -72Z',rule))+p('M-32 -226Q-4 -235 25 -215L-32 -204Z',col)+p('M62 -174L100 -166 62 -156Z',gold),s)}
function tent(x,y,s=1,c=red){return g(x,y,p('M-113 0L-93 -90 0 -162 93 -90 113 0Z',paper)+p('M-98 -90L0 -162 98 -90Z M-34 -90L0 0 34 -90Z',c)+p('M0 -162L-46 -90 -62 0M0 -162L48 -90 64 0M-87 -90L-102 0M87 -90L102 0',null,ochre,3)+g(-99,-100,band(198,18,c))+p('M0 -68L-31 0H31Z',muted)+line(0,-162,0,-187)+circle(0,-187,5,gold),s)}
function book(x,y,s=1){return g(x,y,p('M-59 -31L-5 -43 58 -31 43 7 -63 8Z',cream)+many(4,i=>line(-43,-21+i*6,16,-24+i*6,muted,1))+circle(31,-9,8,red)+star(31,-9,4),s)}
function cart(x,y,s=1,cannon=false){return g(x,y,box(-101,-57,202,23,muted)+(cannon?g(-100,-92,p('M0 -23L229 -33V36L0 21Q-54 0 0 -23Z',green)+many(7,i=>box(i*33,-27-i,7,55+i*2,gold))+e(228,1,10,33,ink,gold,4),1,-6):many(3,i=>box(-92+i*59,-95,55,37,ground)))+many(2,i=>g(-65+i*130,-32,circle(0,0,33,sand,muted,7)+many(5,j=>g(0,0,line(-31,0,31,0,muted,3),1,36*j))+circle(0,0,8,gold))),s)}

// Figure origin is the ground between the shoes. Hands, sleeves, feet and jaw use independent poses.
const costumes=[red,blue,green,ochre,muted]
function figure(x,y,s=1,k=0,flip=false,pose=0,step=0,gear=''){
 let c=costumes[k%5],hat=k%4,skin='#e2b98a',foot=(a)=>g(a,-4,p('M-9 0V-27H8V-10Q21 -10 24 -15Q26 -6 18 0Z',muted))
 let face=p('M-16 -183L-13 -162 5 -153 11 -174Q25 -172 24 -190L30 -192 23 -201Q21 -228 -9 -222Q-32 -219 -16 -183Z',skin)+p('M-17 -185Q-33 -214 -16 -221Q8 -238 23 -211L-2 -211L-3 -195 -7 -186Z',ink)+e(-5,-191,5,6,skin)+p('M-5 -185Q1 -176 15 -182L23 -185Q29 -169 12 -158Q-5 -166 -5 -185',k%3==2?muted:ink)+p('M8 -201Q14 -205 19 -201M9 -197L18 -197',null,ink,1.5)+circle(15,-196,1.8,ink)+e(21,-185,4,pose?2.7:.8,pose?ink:muted,skin,1)
 let cap=[p('M-25 -215Q-27 -242 -10 -248L18 -239 22 -210Z',red)+p('M-24 -197Q-44 -214 -23 -232Q-8 -245 19 -224Q32 -222 26 -205Q-2 -210 -24 -197Z',cream)+p('M-29 -207Q-6 -221 19 -224M-20 -231L20 -210M-27 -222Q-12 -227 1 -215',null,rule,2),
 p('M-28 -206Q-23 -243 0 -258Q20 -240 27 -207Z',blue)+box(-29,-213,57,9,gold)+line(0,-253,0,-213,gold,3)+p('M-25 -204V-176L-13 -181 -8 -205Z',rule),
 p('M-29 -208Q-37 -223 -20 -229L-19 -241Q-1 -250 19 -230L28 -215 22 -205Z',c)+p('M-26 -214L22 -211',null,gold,3),
 p('M-26 -203L-20 -234Q-3 -244 18 -232L23 -211Z',red)+p('M-29 -201L-32 -213Q-9 -210 22 -226L27 -212Z',cream)][hat]
 let a=pose? -38:0
 return g(x,y,foot(-13-step*15)+foot(12+step*15)+p('M-22 -152Q-19 -169 -5 -166L21 -155Q31 -146 24 -106L45 -25Q3 -12 -48 -25L-27 -98Z',c)+p('M-4 -163L11 -139 9 -99 25 -23M-42 -31Q-1 -20 41 -31',null,gold,4)+p('M-13 -91L-24 -35M-11 -56L-8 -39M19 -95L28 -53',null,ink,1.5)+many(4,i=>circle(15,-135+i*8,2,gold))+p('M-28 -105Q-1 -101 25 -109L28 -94Q-1 -88 -31 -92Z',sand)+box(5,-105,10,13,gold)+
 face+cap+
 (gear=='guard'?line(47,-2,47,-221,muted,5)+p('M47 -249L39 -218 56 -218Z',rule):'')+
 g(-16,-147,p('M-9 -3Q-21 5 -15 27L-8 53 28 58 30 36 10 29 10 5Q5 -10 -9 -3Z',c)+g(9,44,p('M-8 -14L37 -10 40 9 -8 14Z',c)+box(32,-11,8,21,gold)+p('M40 -6L49 -12 57 -13 53 -7 68 -6Q70 1 58 5L40 5Z',skin),1,a))+
 (gear=='guard'?circle(-13,-94,36,blue,gold,4)+star(-13,-94,21):gear=='stone'?box(14,-148,60,38,ground)+box(14,-148,60,38,hatch):gear=='paper'?book(46,-109,.46):gear=='light'?line(49,-112,49,-181,muted,5)+flame(49,-175,.6):''),flip?-s:s,0,s)
}
function flame(x,y,s){return g(x,y,p('M0 0Q-34 -18 -12 -48L-8 -30Q5 -46 1 -66Q40 -21 0 0Z',red,gold,2)+p('M0 -3Q-14 -14 4 -39Q21 -10 0 -3Z',gold,cream),s)}
function flag(x,y,s=1,r=red){return g(x,y,line(0,0,0,-246,ink,5)+circle(0,-249,7,gold)+p('M1 -238C59 -261 76 -199 144 -215L128 -186 146 -157C58 -134 69 -201 1 -178Z',r)+star(38,-207,15),s)}
function hall(i){
 let cols=i==19?4:5,w=1740/cols
 return many(cols+1,j=>g(j*w,0,box(-34,0,68,450,tile)+box(-45,399,90,37,rule)+box(-53,431,106,11,gold)+box(-43,102,86,19,gold)))+
 many(cols,j=>g(j*w,0,p('M0 118V0H'+w+'V118 Q'+(w*.82)+' 103 '+(w*.5)+' 31Q'+(w*.18)+' 103 0 118Z',tile)+p('M0 122Q'+(w*.18)+' 108 '+(w*.5)+' 36Q'+(w*.82)+' 108 '+w+' 122',null,gold,6)+g(w/2,35,line(0,0,0,69)+p('M0 62L-16 77 -9 105 9 105 16 77Z',gold)+box(-9,77,18,18,cream)+circle(0,108,3,gold))))+
 many(2,j=>g(1740*j,0,p('M0 0H250Q200 118 68 185Q127 324 112 439H0Z',rug)+p('M0 182Q51 172 73 181L80 199 0 207Z',gold),j?-1:1,0,1))+
 p('M340 439H1400L1620 545H110Z',rug,gold,5)+g(0,0,band(1740,21,red))
}
function scaffold(x,y,s){return g(x,y,many(4,i=>box(98*i,-305,8,305,ochre))+many(3,i=>g(0,-100*i,box(-14,-94,335,9,muted)+line(4,-90,104,-1,muted,6)+line(205,-90,299,0,muted,6)+line(204,-90,104,-1,muted,6))),s)}
function desk(x,y,s,seals=1){return g(x,y,box(-237,-58,474,97,tile)+p('M-241 -58L-183 -124H183L241 -58Z',ground)+box(-245,-62,490,12,gold)+many(seals,j=>book((j-(seals-1)/2)*120,-75,.9))+e(-180,-84,13,7,ink)+p('M-180 -85Q-199 -115 -170 -155Q-161 -126 -180 -85',cream),s)}
function skyline(seed,base=342){
 return many(22,j=>house(j*86-25,base+(j*27+seed*31)%47,.82+(j*5+seed)%7*.07,j%4?red:blue))+
 many(11,j=>tree(j*178+(seed*33)%120,base+27,.65+(j%3)*.18))+
 many(3,j=>dome(300+584*j+seed*47%155,base+16,.7+j%2*.21,true))
}
function landscape(i,dark){
 let z=box(0,0,1740,540,dark?night:paper,null)
 let sun=dark?circle(0,0,38,cream,gold,2)+circle(14,-10,33,night,null):circle(0,0,54,gold,null)+circle(0,0,64,null,gold)+many(36,j=>g(0,0,line(0,68,0,76+j%3*6,gold,1.5),1,10*j))
 z+=g(i%2?1225:454,108,sun)+tint(many(5,j=>cloud(j*411-64+(i*7)%99,61+(j*53+i*11)%117,.6+(j%3)*.24)),dark?.27:.96)
 z+=p('M0 265Q202 80 447 244Q632 158 868 233Q1154 90 1384 215Q1600 116 1740 228V540H0Z',dark?blue:rule,muted)+p('M0 236Q203 152 520 298Q736 173 962 291Q1410 102 1740 278V540H0Z',dark?muted:ground)
 z+=tint(many(18,j=>tree(109*j+4,303, .33+j%4*.13)),.84)
 z+=box(0,320,1740,220,sand,muted)+many(75,j=>line(j*139%1720,346+j*61%190,21+j*139%1720,346+j*61%190,rule,2))
 return z
}
function main(i){
 let dark=[7,9,10,12,13].includes(i),z=landscape(i,dark),actors=[],motion=[]
 let add=(...a)=>actors.push(a),obj=(...a)=>motion.push(a)
 let guard=(x,y,s=.8,f=false)=>figure(x,y,s,1,f,0,0,'guard')
 let table=[1,2,12,17,19].includes(i)
 if(table){
  z+=skyline(i,319)
  if(i==12)z+=many(7,j=>tent(j*282,422,.85,j%2?red:blue))+many(5,j=>flame(100+j*335,431,.51))
  if(i==17)z+=sophia(880,360,1.25,true)
  if(i==19)z+=dome(883,333,1.28,true)
  z+=hall(i)
  if(i==1)z+=g(855,402,box(-91,-232,182,210,red,gold,7)+arch(-79,-81,158,188,tile)+star(0,-164,38)+box(-120,-66,240,60,rug)+box(-130,-74,260,20,gold))
  if(i==17)z+=g(888,431,p('M0 0H171V-181Z',ochre)+many(9,j=>box(18*j,-18*j,38,9,gold))+box(136,-279,12,279,muted)+p('M99 -271L146 -357 195 -271Z',blue))
  z+=guard(232,430,.88)+guard(1521,430,.88,true)+figure(396,428,.83,3)+figure(1344,428,.91,i==19?6:0,true)
  z+=desk(870,499,i==2?1.32:1.06,i==2?3:i==19||i==12?2:1)
  if(i==12)z+=line(867,387,867,446,red,3)
  add(539,510,1.28,i==17?2:0,false,'paper',0);add(1188,515,1.33,i==19?6:4,true,'',0)
  add(90,535,1.03,7,false,'paper',235)
 }else if([3,18,20].includes(i)){
  z+=skyline(i,282)+p('M0 275Q290 309 702 284T1740 305V444H0Z',water)
  if(i==3){
   z+=walls(56,424,4,1.46)+tower(625,428,1.89,true)+tower(1462,288,.85,true)+tower(1235,294,.59,true)+scaffold(188,437,1.1)+scaffold(579,438,.88)
   z+=figure(248,329,.44,2)+figure(439,225,.45,3,true)+figure(775,353,.5,2,true)
   obj('boat',1090,353,.54,166)
  }else{
   z+=p('M0 399L378 331 919 376 1520 342 1740 360V540H0Z',sand)+many(9,j=>tree(46+j*205,408,.97+j%3*.21))
   if(i==18)z+=dome(635,409,.98)+dome(945,415,1.61)+scaffold(1048,420,.83)+house(1356,401,1.37,green)
   else z+=many(5,j=>dome(236+311*j,398,1.51))+many(9,j=>arch(166+j*173,427,84,126,muted)+p('M'+(146+j*173)+' 307h123l15 40h-153Z',j%2?red:blue)+box(146+j*173,392,120,44,rug))
   z+=many(6,j=>figure(174+j*256,435,.55,j%4,j%2))
  }
  z+=cart(195,498,.96)+box(1090,452,118,69,rule)+box(1150,408,117,45,ground)+box(1230,451,125,66,rule)
  z+=many(52,j=>line(j*34,537,j*34,j%5?529:519,muted))
  add(371,507,1.14,2,false,i==20?'paper':'stone',341);add(1418,525,1.35,3,true,'',0)
 }else if(i==4){
  z+=tent(224,378,1.6)+house(1438,349,2.15)+many(7,j=>tree(700+j*153,364,.74+j%2*.24))
  z+=p('M0 419L1740 348V467L0 529Z',ground)+many(30,j=>line(j*62,460-j*2.7,j*62+13,479-j*2.7,muted,2))
  obj('cart',710,466,1.66,78);add(220,534,1.24,2,false,'',254);add(1278,500,1.12,3,true,'',0)
 }else if([5,8,9,10].includes(i)){
  z+=skyline(i,252)+tower(1399,277,1.16,true)+p('M0 306L1740 264V540H0Z',water)
  if(i==5)z+=sophia(378,381,1.46)+p('M0 356L658 357 794 540H0Z',ground)+many(26,j=>e(700+42*j,334+60*Math.sin(j/26*3.14),26,j%2?7:13,null,ink,5))
  if(i==8)z+=many(3,j=>sail(536+j*357,380+(j%2)*31,1.04,j%2?blue:red))+p('M754 52H967L938 32M967 52L938 72',null,gold,5)
  if(i==9)z+=p('M0 182L215 198 1482 521 1740 536V540H0Z',ground)+many(21,j=>g(93+j*66,209+j*15,box(0,0,18,103,ochre),1,15))+line(110,261,1491,558,muted,9)+line(102,218,1495,520,muted,9)
  if(i==10)z+=tint(p('M274 288L1510 251 1555 512Z',gold,null),.35)+flame(275,297,.9)
  z+=p('M0 429L351 412 593 540H0Z M1370 540L1597 421 1740 414V540Z',sand)
  obj(i==9?'sled':i==10?'fireboat':'boat',i==9?750:i==5?1171:777,i==9?422:464,i==9?1.43:i==5?.6:.83,i==9?112:162)
  if(i==9)z+=many(4,j=>figure(1080+j*79,424+j*19,.63,2,false,1,j%2))+line(941,312,1380,443,ink,5)
  add(166,502,1.13,i==5?6:3,false,i==10?'light':'',99);add(1566,522,1.26,i==5?2:7,true,'',0)
 }else if(i==16){
  z+=skyline(i,312)+sophia(891,402,1.46)+house(172,422,3.17)+house(1540,410,2.67,blue)+many(4,j=>tree(j<2?414+j*80:1194+j*70,415,1.6))
  z+=many(9,j=>figure(272+j*158,432,.64,j%4,j%3==1))
  add(462,527,1.21,6,false,'',201);add(1281,531,1.27,4,true,'paper',0)
 }else{
  if(i==11){
   z+=walls(0,132,11,.96)+scaffold(400,155,.52)+box(0,141,1740,399,ground)+box(0,142,1740,391,hatch)
   z+=p('M0 159H526L758 237H1054L1243 166H1740V521H1248L1002 463H732L540 520H0Z',muted)
   z+=many(6,j=>g(40+j*326,169,box(-8,0,27,358,ochre)+box(-32,7,126,24,rule)))+many(4,j=>e(875,323,38+48*j,22+35*j,null,gold,2))
   add(243,517,1.13,2,false,'light',226);add(1341,511,1.18,3,true,'light',0)
  }else{
   z+=walls(0,322,12,1.03)+walls(-95,416,8,1.53,i==6?-1:4)
   if(i!=6)z+=many(28,j=>box(810+j*87%309,398+(j*43)%47,34,18,rule))
   if(i==6)z+=cart(385,486,1.49,true)+p('M736 291Q900 19 1290 147',null,ochre,3).replace('<path','<path stroke-dasharray="12 11"')
   if(i==7)z+=many(10,j=>flame(500+77*j,428,.78+j%3*.27))
   if(i>=13)z+=many(9,j=>guard(484+91*j,452-j*6,.61,j%4==3))+g(695,485,box(0,-361,10,367,muted)+box(94,-361,10,367,muted)+many(11,j=>box(0,-334+j*32,97,7,ochre)),1,26)
   if(i==15)z+=flag(1120,198,.72)
   if(i==14)z+=p('M1313 237L1278 280 1309 297 1259 341 1279 367 1235 402',null,ink,5)
   if(i==13)z+=p('M421 447L604 321 559 327M604 321L601 364M1014 383L1164 249 1127 254M1164 249L1164 294',null,red,6)
   if(i==6)obj('smoke',719,271,.98,56)
   add(i==6?950:208,530,1.16,1,false,'guard',i==7?-79:183);add(1462,522,1.28,i==14?6:1,true,i==7?'light':'guard',0)
  }
 }
 if(!table&&i!=11)z+=many(11,j=>flower(33+j*163,521+(j*7)%21,.6+j%4*.19))
 return {z,actors,motion}
}

const types=[
[1,2,5,3,1],[4,4,6,4,4],[6,6,7,8,2],[9,9,7,11,10],[8,3,5,2,10],
[10,10,11,11,10],[13,13,11,11,12],[5,12,13,7,12],[11,11,11,7,11],[11,13,13,2,9],
[12,10,13,4,13],[1,13,13,10,11],[10,10,10,11,10],[10,12,10,10,11],[15,14,7,15,14],
[14,14,14,14,1],[14,14,14,15,1],[15,4,4,14,15],[14,3,9,15,5],[15,1,8,8,15]]
const accents=[null,gold,blue,red,muted,blue,red,muted,red,muted,red,blue,ochre,gold,green,gold]
const names=['','Saray','Şehir','İkmal','Diplomasi','Tersane','Boğaz','Galata','Çevre cephe','Üretim','Surlar','Deniz','İstihbarat','Moral','Hukuk','Miras']
function icon(t){
 let c=accents[t]
 let scale=p('M0 -20V18M-12 18H12M-19 -9H19M-14 -9L-22 7H-6L-14 -9M14 -9L6 7H22L14 -9',null,ink,2.6)+circle(0,-11,3,c)
 return ['',
 p('M-20 8Q-20 -8 0 -16Q20 -8 20 8Z',gold)+box(-19,9,38,7,cream)+line(0,-15,0,-22),
 box(-14,-16,28,34,blue)+box(-20,-19,40,8,cream)+arch(-5,18,10,22,paper),
 p('M0 -19L-23 17H23Z',red)+p('M0 -12L-6 17H6Z',cream)+line(0,-25,0,-12),
 box(-14,-17,28,34,cream)+box(-18,-19,36,5,gold)+box(-18,14,36,5,gold)+circle(4,8,7,red)+line(-9,-7,10,-7),
 circle(0,-16,5,cream,blue,4)+p('M0 -9V21M-12 -5H12M-20 7Q0 32 20 7M-20 7V15M20 7V15',null,blue,4),
 box(-20,-17,14,32,red)+box(6,-17,14,32,gold)+line(-6,1,6,1)+box(-22,-19,18,5,cream)+box(4,-19,18,5,cream),
 scale,p('M-19 16L14 -16M-3 -16H16V3',null,c,5).replace('<path','<path stroke-dasharray="8 4"'),
 circle(0,0,16,null,c,4)+many(6,i=>g(0,0,line(-20,0,20,0,c,2),1,30*i))+circle(0,0,5,gold),
 p('M-19 18V-17H-12V-9H-5V-17H5V-9H12V-17H19V18Z',red)+p('M0 -8L-5 4 2 6 -2 17',null,paper,3),
 many(3,i=>p('M-21 '+(i*10-9)+'q5 -7 11 0t11 0t11 0t11 0',null,c,3)),
 circle(0,-15,7,null,ink,2)+p('M-15 -8H15L9 16H-9Z',gold)+line(0,-5,0,15),
 circle(0,0,19,gold)+circle(7,-5,15,cream,null),scale,star(0,0,22)][t]
}
function mini(i,j,t){
 const n=(i-1)*5+j,id=i+'.'+j,seed=n*71%101,co=accents[t],sea=[5,6,7,11].includes(t)||['7.5','8.2','10.3','17.4','18.2','19.5','20.3','20.4','20.5'].includes(id)
 let z=box(0,0,920,500,sea?water:ground,null)
 // oblique town blocks, quays and courtyards
 const block=(x,y,s,c)=>g(x,y,p('M0 0L78 -40 151 -4 73 36Z',cream)+p('M0 0V-49L73 -12V36Z',sand)+p('M73 36V-12L151 -51V-4Z',rule)+p('M-8 -49L30 -96 107 -136 161 -51 73 -7Z',c)+p('M-8 -49L79 -92 107 -136 30 -96Z',c)+p('M-8 -49L79 -92 73 -7Z',cream)+many(3,k=>box(9+22*k,-36+k*11,11,19,blue))+many(3,k=>box(84+22*k,-8-k*11,11,19,muted)),s)
 z+=p(sea?'M0 0H510L374 89 567 167 291 302 636 469 555 500H0Z':'M-85 410L610 40 961 230 369 545H0Z',paper,ink)+p('M0 454L191 346 498 500H0Z',sand)
 if(!sea)z+=p('M0 111L286 264 920 0M441 500L920 250',null,rule,7)
 z+=many(5,m=>block(-92+(m%3)*143+seed,30+Math.floor(m/3)*117+37*(m%3),.96,m%2?red:blue))
 if(!sea)z+=many(5,m=>block(607+119*(m%3),92+171*Math.floor(m/3)-17*(m%3),1.04,m%2?ochre:red))
 z+=many(6,m=>tree(m*84+26,148+seed+(m%3)*52,.51+m%3*.15))
 if(sea){
  z+=g(387,242,box(0,0,233,31,ochre)+many(15,k=>line(15*k,0,15*k,32)),1,22)
  z+=sail(733,195+seed,.81+(j%2)*.26,t==7?red:blue,id!='9.1')+sail(789,410,.69,ochre)
  if(t==6||t==7)z+=tower(296,215,1.05,true)
  if(t==11)z+=walls(-45,247,3,.86)
  if(['4.4','6.4','14.5'].includes(id))z+=many(15,m=>e(515+m*30,175+12*m,19,7,null,ink,4))
  if(id=='9.2')z+=g(260,225,many(15,k=>box(k*47,0,46,35,muted)+box(k*47,9,48,19,rule)),1,13)
  if(id=='10.1')z+=flame(755,173,1.15)+flame(682,187,.9)
  if(id=='8.2'||id=='9.1')z+=g(95,181,many(17,k=>box(k*24,0,15,90,ochre)),1,14)
 }else if(t==10||['11.1','17.2','15.1','5.1','3.5'].includes(id)){
  z+=many(5,m=>g(m*181-17,355-m*45,walls(0,0,1,1.15,(m==2&&i>5)?0:-1)))
  if(i==6||j==2)z+=cart(684,363,.78,true)
  if(id=='11.2')z+=scaffold(460,318,.66)+flame(516,153,1.15)
  if(id=='14.3'||id=='15.1')z+=flag(340,139,.53)
 }else if(['5.4','11.3','12.3','15.2','16.1','17.1'].includes(id)){
  z+=sophia(492,292,.96,i>=17)
  if(id=='11.3')z+=circle(142,89,48,gold)+circle(159,82,43,night)
 }else if(t==3||t==8||[7,8,11,12].includes(i)||id=='16.5'){
  z+=many(4,m=>tent(155+m*203,254+60*(m%2),.91,m%2?red:blue))+flag(427,229,.8)
  if(id=='12.2')z+=many(6,m=>flame(151+m*119,309,.6))
 }else if(t==9){
  z+=id=='19.3'?many(6,m=>arch(95+m*136,295,117,143,muted))+box(68,130,823,36,brick):scaffold(244,297,.86)+cart(548,331,1.32,i==4&&j==1)
 }else{
  z+=dome(428+seed,249,1.2,t==2||id=='18.3'||id=='18.4')+tree(281,298,1.2)+tree(637,272,1.3)
  if(t==1||t==4||t==14)z+=desk(463,350,.63,j%3+1)
  if(t==15||id=='10.4')z+=many(3,m=>block(460+127*m,341-47*m,.81,m%2?green:red))
 }
 z+=p('M-5 492L238 336 562 497 566 510H0Z',sand)+p('M0 471L233 321 565 489V500L231 336 0 488Z',gold)
 z+=many(4,m=>figure(117+seed+124*m,235+((seed+41*m)%105),.29,n+m,m%2,0,0,m==2&&t==10?'guard':''))
 z+=many(3,m=>flower(18+33*m,486-m*18,.8))
 return z
}
let render=[]
function emit(name,w,h,c){render.push([name,svg(w,h,c)])}
const plates=[],atlas=JSON.parse(fs.readFileSync('TUBITAK OYUN/game/harita.json','utf8'))
const made=new Set()
function actor(a){
 const [x,y,s,k,f,gear,dx]=a
 const name='fig'+(k%20)+(f?'l':'r')+gear
 for(const j of (dx?[0,1,2,3,4]:[0,1])){
  const id=name+j
  if(!made.has(id)){emit(id,294,414,figure(138,411,1.5,k,f,j===1?1:0,[0,0,1,0,-1][j],gear));made.add(id)}
 }
 return [x,y,s,name,dx]
}
for(let i=1;i<=20;i++){
 const {z,actors,motion}=main(i)
 emit('main'+i,1740,540,z)
 plates.push({actors:actors.map(actor),motion})
 atlas[i-1].points.forEach((point,h)=>{
  let t=types[i-1][h],k=i*5+h
  let key='a'+String(i).padStart(2,'0')+'_'+(h+1)
  emit(key,920,500,mini(i,h+1,t))
  point.style=t;point.accent=accents[t];point.genre=names[t]
  point.actors=[actor([163,467,.69,k%5,false,'',0]),actor([297,477,.68,(k+1)%5,true,'',0])]
 })
}
emit('boat',320,258,sail(156,249,1,red))
emit('fireboat',320,258,sail(156,249,1,blue,false)+flame(173,198,1.13)+flame(124,184,.89))
emit('sled',360,312,g(159,263,sail(0,0,1,red,false)+box(-137,-7,277,8,muted),1,11))
emit('cart',360,210,cart(172,205,1,true))
emit('smoke',244,210,tint(many(8,i=>circle(61+i*17,153-i*15,25+i*2,cream,rule)),.8))
for(let t=1;t<=15;t++){
 emit('pin'+t,76,76,circle(38,38,35,cream,ink,1.5)+circle(38,38,30,null,[2,5,7,11].includes(t)?blue:red,3)+g(38,38,icon(t)))
 emit('badge'+t,76,76,circle(38,38,35,cream,green,4)+g(38,38,icon(t))+circle(62,60,13,green,cream)+p('M55 60L61 66 70 54',null,cream,3))
}
emit('active',86,86,circle(43,43,40,null,gold,5))
emit('frame',1920,1080,box(20,20,1880,1040,null,gold,2)+box(26,26,1868,1028,null,rule)+many(4,i=>g(i%2?1897:23,i>1?1057:23,star(0,0,17))))
emit('seal',126,126,circle(63,63,59,red,gold,3)+circle(63,63,50,null,cream)+many(12,i=>g(63,63,p('M0 -44Q-14 -26 0 -12Q14 -26 0 -44Z',null,gold,2),1,i*30))+star(63,63,18))
emit('header',1740,36,g(0,7,band(1740,20)))
fs.writeFileSync(out+'plates.json',JSON.stringify(plates,null,2))
fs.writeFileSync('TUBITAK OYUN/game/harita.json',JSON.stringify(atlas,null,2))
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 let page=await b.newPage()
 for(let [name,art] of render){
  let enc=await page.evaluate(async s=>{
   let im=new Image()
   im.src='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(s)
   await im.decode()
   let can=document.createElement('canvas');can.width=im.width;can.height=im.height
   can.getContext('2d').drawImage(im,0,0)
   return can.toDataURL('image/webp',.94).split(',')[1]
  },art)
  fs.writeFileSync(out+name+'.webp',Buffer.from(enc,'base64'))
 }
 console.log(render.length,'plates and sprites saved')
 await page.close()
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
