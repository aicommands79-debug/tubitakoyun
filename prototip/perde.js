// Perde 1600 × 600. Hareketler, ses ve altyazıyla aynı saatten hesaplanır.
function createStage(ctx, atlas, art) {
  const c = ctx, {sin,cos,PI} = Math, tau = 2*PI, rad = PI/180
  const ink='#1c0f1a', dark='#31151b', wine='#8d2420', brass='#d89745', gold='#ffd785', teal='#146067'
  const clamp = v => Math.max(0,Math.min(1,v))
  const range = (n,f) => { for(let i=0;i<n;i++) f(i) }
  function group(x,y,angle,z,fn,flip=1) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(z*flip,z); fn(); c.restore()
  }
  function paint(fill,stroke,w=2) {
    if(fill){ c.fillStyle=fill; c.fill() }
    if(stroke){ c.lineWidth=w; c.strokeStyle=stroke; c.stroke() }
  }
  function poly(points,fill,stroke,w) {
    c.beginPath(); c.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
    c.closePath(); paint(fill,stroke,w)
  }
  function line(x,y,X,Y,col,w=2) {
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(null,col,w)
  }
  function rect(x,y,w,h,col){ c.fillStyle=col;c.fillRect(x,y,w,h) }
  function oval(x,y,w,h,col,edge,lw) {
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);paint(col,edge,lw)
  }
  function grad(y,h,...colors){
    const g=c.createLinearGradient(0,y,0,y+h)
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
    return g
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ff923300')
    rect(x-r,y-r,r*2,r*2,g)
  }
  function star(x,y,r,col=brass){
    const pts=[]
    range(16,i=>{const radius=i%2?.52*r:r;pts.push(x+radius*cos(i*PI/8),y+radius*sin(i*PI/8))})
    poly(pts,col); oval(x,y,r*.24,r*.24,wine)
  }
  function pennant(x,y,z,t,flip=1){
    group(x,y,0,z,()=>c.drawImage(art.flag,-10,-170,222+14*sin(3*t),170),flip)
  }
  function ship(x,y,z,t,flip=1){
    group(x,y+2*sin(t*2.3),.022*sin(t*1.6),z,()=>{
      c.drawImage(art.ship,-296,-302)
      range(6,i=>line(-218+29*i+21*sin(i+t),3+i*3,143-19*i+13*sin(4*t+i),3+i*3,i%2?'#fff1bb88':'#1e1827bc',2.8))
    },flip)
  }
  function birds(x,y,t,n=4){
    range(n,i=>group(x+i*51+t*20,y+16*sin(i*8)+4*cos(i+t),-.12,.72+i*.07,()=>{
      const d=7+sin(t*4+i)*7
      c.beginPath();c.moveTo(-17,-d);c.quadraticCurveTo(-7,-8,0,0);c.quadraticCurveTo(6,-10,17,-d);c.quadraticCurveTo(6,-3,0,4);c.fillStyle=ink;c.fill()
    }))
  }
  function lamp(x,y,z,t){
    group(x,0,.033*sin(t*1.82+x),z,()=>{
      const Y=y/z
      line(0,0,0,Y-68,ink,5)
      range(6,i=>oval(0,Y-70-12*i,4,8,null,brass,2))
      group(0,Y,0,1,()=>{
        glow(0,0,113+8*sin(5*t),'#ffb946d9')
        poly([-38,-30,0,-74,38,-30,23,42,0,69,-23,42],ink,brass,3)
        poly([-31,-25,31,-25,18,34,-18,34],grad(-25,60,'#c4491c',gold,'#f6751d'))
        line(-14,-25,-8,35,dark,4);line(14,-25,8,35,dark,4)
        star(0,-46,10);oval(0,72,5,7,gold)
      })
    })
  }
  function desk(x,y,z,t,scroll=false){
    group(x,y,0,z,()=>{
      for(const dx of [-132,108]){
        rect(dx,0,22,93,ink);rect(dx+4,9,4,74,brass)
      }
      rect(-167,-14,334,28,ink);rect(-164,-10,328,4,brass)
      rect(-100,-10,200,77,wine);rect(-95,-8,190,68,ink);rect(-89,-6,178,61,teal)
      range(5,i=>star(33*i-66,26,i===2?22:12,gold))
      if(scroll){
        group(0,-18,-.03,1,()=>{
          const r=78+17*sin(t*.9)
          rect(-r,-68,2*r,68,'#e8b872')
          range(4,i=>line(-r+14,-55+i*11, r-20-i*5,-55+i*11,'#a0643c',2))
          for(const j of [-1,1]){
            rect(j*r-7,-82,14,90,dark);rect(j*r-3,-76,9,78,gold)
            oval(j*r,-82,7,6,brass)
          }
          oval(r-38,-15,16,16,wine,ink);star(r-38,-15,10,gold)
        })
      }
    })
  }
  function barrel(x,y,z){
    group(x,y,0,z,()=>{
      poly([-33,0,-44,-56,-32,-112,33,-112,44,-56,33,0],grad(-112,112,'#b86938','#60311e'),ink,6)
      for(const dx of [-24,-8,8,24])line(dx,-107,dx,-3,dark,3)
      for(const [w,k] of [[35,-96],[41,-57],[35,-14]]){
        rect(-w,k,2*w,10,ink);rect(-w,k,2*w,2,brass)
      }
      oval(0,-112,33,6,dark,brass)
    })
  }
  function cart(x,y,t,cloth=false){
    group(x,y+1.5*sin(9*t),0,.84,()=>{
      line(110,-57,244,-83,ink,12);line(110,-58,244,-84,brass,2)
      if(!cloth){
        for(const [a,b] of [[-60,-144],[52,-138],[3,-118],[-88,-102],[77,-105]]){
          oval(a,b,39,57,'#cf8e4b',ink,5)
          poly([a-8,b-53,a-16,b-72,a+15,b-72,a+8,b-53],brass,ink,4)
          line(a-11,b-55,a+11,b-55,ink,5);star(a,b,14,wine)
        }
      } else {
        for(const [a,b,color] of [[-35,-168,teal],[43,-135,wine],[-33,-105,'#b5742e']]){
          rect(a-90,b,180,34,color);oval(a+90,b+17,14,17,gold,ink,5);oval(a+90,b+17,7,9,wine)
          range(5,k=>star(a-77+31*k,b+17,8))
        }
      }
      rect(-136,-107,272,68,dark);range(3,i=>rect(-133,-102+19*i,266,14,'#914922'))
      range(5,i=>{rect(-127+i*60,-113,12,72,ink);oval(-121+i*60,-90,3,3,gold)})
      for(const dx of [-83,83]) group(dx,-45,t*.68,1,()=>{
        oval(0,0,43,43,ink,brass,4);oval(0,0,36,36,'#51241e',ink)
        range(10,i=>line(0,0,36*cos(tau*i/10),36*sin(tau*i/10),brass,3))
        oval(0,0,12,12,ink,gold,3)
      })
    })
  }
  function loom(x,t){
    group(x,494,0,1,()=>{
      rect(-115,-201,230,177,ink)
      for(const dx of [-126,108]){
        rect(dx,-230,18,254,dark);rect(dx+3,-230,4,250,brass);oval(dx+9,-230,9,9,gold,ink)
      }
      range(38,i=>line(i*5.5-103,-199,i*5.5-103,-20,i%2?gold:brass,1))
      rect(-102,-98,204,103,wine)
      range(3,j=>range(7,i=>star(-87+i*29,-80+30*j,12,(i+j)%2?gold:ink)))
      for(const dy of [-213,-16,-122+8*sin(t*4)]){
        rect(-139,dy,278,16,ink);rect(-136,dy+2,272,4,brass)
      }
      const s=sin(t*2)*67
      poly([s-44,-133,s,-142,s+44,-133,s,-125],teal,ink,3)
    })
  }
  function compass(t){
    group(796,405,0,1,()=>{
      oval(0,0,107,107,ink,brass,5);oval(0,0,95,95,'#63351e',gold,2)
      oval(0,0,81,81,'#183538',ink,4)
      range(48,i=>group(0,0,i*PI/24,1,()=>line(0,-92,0,i%6?-84:-69,gold,i%6?2:4)))
      range(8,i=>group(0,0,i*PI/4,1,()=>poly([-12,0,0,i%2?-57:-75,12,0],i%2?brass:'#f4c994',ink,2)))
      group(0,0,.7+.26*sin(t*1.4),1,()=>{
        poly([-9,0,0,-90,9,0,0,90],wine,ink,3);oval(0,0,10,10,gold,ink)
      })
    })
  }
  function scenery(id,bg,t,p) {
    // Aynı kıyıya farklı yönlerden bakılan sahnelerde kadrajı değiştir.
    const [zoom,focus,mirror]=({
      '2.3':[1.12,.14,true],'3.1':[1.23,.13,false],'7.5':[1.25,.87,true],
      '9.1':[1.12,.96,false],'4.4':[1.42,.86,true],'3.4':[1.22,.18,true],
      '8.2':[1.38,.62,true],'19.2':[1.22,.54,true]
    })[id] || [1,.5,false]
    const water=['2.3','3.1','3.2','2.2','3.3','4.4','7.5','9.1','20.3','20.4','20.5'].includes(id)
    if(id==='2.3') bg='kefe'
    const oldBay=bg==='bogaz'
    const ht=oldBay?588:510
    group(mirror?1600:0,0,0,1,()=>{
      c.drawImage(art[bg],-(zoom-1)*1600*focus,-(zoom-1)*ht*.26,1600*zoom,ht*zoom)
    },mirror?-1:1)
    if(['8.2','7.5','4.4','3.4'].includes(id))rect(0,0,1600,510,'#19235364')
    if(id==='9.1')glow(1110,100,490,'#ffd88888')
    // Zincir ve tekneler için kıyıdan öne gelen ayrı bir su katmanı.
    if(['2.3','4.4','9.1','7.5','3.1'].includes(id)){
      const night=id==='4.4'||id==='7.5'
      const level=id==='4.4'?339:368
      rect(0,level,1600,510-level,grad(level,510-level,'#29182300',night?'#174253ef':'#80382ef5','#241629'))
      range(84,i=>{
        const x=(i*199.4)%1600,y=level+21+(i*23.7)%(480-level)
        const dx=14*cos(t*1.33+i)
        line(x+dx,y,x+dx+16+(i*9)%67,y,i%4?'#ffce7e4d':'#270f1dab',2.5)
      })
    }
    if(id==='8.2'){
      poly([0,281,288,334,1536,485,1600,496,1600,542,0,542],grad(300,242,'#613624','#301824','#25121c'))
      range(24,i=>line(50+i*62,327+7*i,100+i*62,332+7*i,'#bd714931',3))
    }
    if(water && id!=='7.5'){
      const coast={'3.2':1070,'20.3':924,'20.4':916,'3.3':710}[id]||0
      range(49,i=>{
        const x=coast+((i*143.7)%(1600-coast)),y=423+(i*31)%62
        line(x+8*sin(t+i),y,x+54+16*sin(2*t+i),y,'#ffc07844',1.7)
      })
    }
    rect(0,450,1600,102,grad(450,102,'#180b1900','#25101aef',ink))
    rect(0,506,1600,96,grad(506,90,'#391b21','#160f1a'))
    line(0,507,1600,507,'#ae6534',3)
    range(23,i=>line(800+(i-11)*77,512,800+(i-11)*91,600,'#d6a15519',2))
    if(!['s01','s02','s19','s20','s07','1.1','4.1','19.2','4.4'].includes(id))birds(494,83,t)
    switch(id){
      case 's01':
        lamp(520,135,.67,t);lamp(1080,135,.67,t)
        if(t>5)desk(800,465,.75,t-5,true)
        break
      case 's02':
        lamp(790,140,.75,t);desk(800,452,1,t,true);break
      case 's03':
        ship(1074+112*p,447,.3,t)
        barrel(495,520,.8);break
      case 's04':
        group(673+237*p,451+2*sin(t*4),0,1,()=>{
          rect(-210,-26,420,35,dark)
          poly([-198,-119,190,-105,209,-123,234,-123,234,-23,-198,-23],grad(-120,97,'#604020','#e8af59','#5e321d','#31191a'),ink,6)
          for(const dx of [-179,-139,12,127,204]){rect(dx,-115,13,91,ink);rect(dx+3,-111,4,84,brass)}
          range(7,i=>star(i*40-111,-69,11,gold))
          for(const dx of [-141,131])group(dx,15,p*4.9,1,()=>{
            oval(0,0,51,51,dark,ink,8)
            range(12,i=>line(0,0,47*cos(tau*i/12),47*sin(tau*i/12),brass,4))
            oval(0,0,15,15,ink,gold,3)
          })
        });break
      case 's07':
        rect(0,0,1600,505,'#10163755')
        range(27,i=>{const q=(t*.34+i*.11)%1;oval(800+sin(i*5+q)*135,423-q*190,2,3,gold)})
        glow(782,420,160+13*cos(t*6),'#ff802887');break
      case 's08':
        range(4,i=>ship(458+174*i+165*p,369+22*i,.31+.044*i,t+i));break
      case 's09':
        group(802,427,.15,1,()=>{
          range(19,i=>{rect(-432+48*i,-18,22,58,ink);rect(-429+48*i,-15,7,51,brass)})
          rect(-450,-19,900,13,dark)
          c.drawImage(art.ship,-395+184*p,-319)
        });break
      case 's16':
        desk(800,432,1,t,true);pennant(565,487,1.05,t,-1);break
      case 's18':
        glow(800,302,240+10*sin(t),'#ffd58d55')
        range(12,i=>{const x=467+i*58;line(x,503,x+6*sin(t+i),475,teal,3);star(x+6*sin(t+i),472,9,gold)})
        break
      case 's19':
        lamp(520,135,.73,t);lamp(1080,135,.73,t);desk(800,437,1,t,true);break
      case 's20':
        loom(681,t);cart(1030-82*p,526,t,true);break
      case '1.4':
        desk(800,421,.98,t,true)
        pennant(560,496,1.5,t,-1);pennant(1040,496,1.5,t,1)
        break
      case '2.1':
        ship(1000-176*p,382,.39,t,-1)
        desk(792,445,.86,t,true)
        break
      case '2.3':
        ship(540+248*p,456,.49,t);ship(1110-59*p,419,.26,t+1,-1)
        break
      case '3.1':
        ship(1090-319*(1-(1-p)**3),459,.91-.13*p,t,-1)
        pennant(501,467,.85,t);break
      case '3.2':
        ship(1103+54*p,444,.49,t);cart(574+195*p,532,t);barrel(937,525,.86)
        break
      case '1.1':
        lamp(798,164,.94,t);lamp(508,103,.65,t);lamp(1092,103,.65,t)
        desk(800,439,1.1,t,true);break
      case '4.1':
        glow(356,345,290+35*sin(6*t),'#ff6b14ad')
        glow(805,330,154+24*sin(t*3),'#ffae2b8d')
        range(34,i=>{
          const k=(t*.55+i*.09)%1
          oval(370+sin(i*4.3+k*3)*79,364-233*k,1.9,3.8,k>.87?'#ff723422':gold)
        })
        group(807,473,0,1,()=>{
          rect(-215,-25,430,41,dark);rect(-207,-22,414,18,'#d0561e')
          oval(0,-33,209,27,ink,brass,4)
          oval(0,-32,191,18,'#f68920',gold,4)
          glow(0,-34,170+24*cos(5*t),'#ffdd6ad9')
        }); break
      case '2.2':
        ship(877+151*p,455,.61,t);barrel(547,514,.97);barrel(622,517,.72);break
      case '3.3':
        ship(1152-124*p,445,.37,t,-1);barrel(598,525,.91);barrel(683,506,.75)
        desk(922,455,.84,t,true);break
      case '4.4':
        ship(508+159*p,395,.34,t)
        range(8,i=>group(388+115*i,433+11*sin(t*1.9+i),.08*sin(t*2+i),1,()=>{
          rect(-44,-7,88,32,'#9e5735');oval(-42,9,8,16,brass,ink,3)
          rect(-21,-7,8,32,ink);rect(21,-7,8,32,ink)
        }))
        range(40,i=>group(271+i*27,431+10*sin(t*1.9+(i*27-117)/115),.1*cos(i+t),1,()=>{
          oval(0,0,20,i%2?5:12,null,ink,9)
          oval(0,0,20,i%2?5:12,null,'#c3884f',2)
        }));break
      case '7.5':
        ship(805-207*p,413,.32,t,-1)
        poly([0,393,302,419,645,484,1010,476,1434,389,1600,364,1600,513,0,513],ink)
        for(const x of [509,1070,1174])group(x,499,0,.83,()=>{
          poly([-32,0,-14,-134,0,-184,14,-134,32,0],ink,'#58301f',2)
        });break
      case '8.2':
        for(const dy of [0,48])line(373,365+dy,1224,481+dy,ink,15)
        range(14,i=>group(410+i*59,395+i*8.1-(1-clamp(p*16-i))*60,.14,.97,()=>{
          if(i>p*16)return
          rect(-23,-52,46,102,ink);rect(-20,-49,40,96,'#a3592d')
          rect(-14,-49,4,96,brass);oval(4,28,5,5,ink);oval(4,-27,5,5,ink)
        })); lamp(1129,145,.72,t);break
      case '9.1':
        ship(1058+41*p,417,.29,t);ship(463+79*p,426,.32,t+2)
        ship(748+94*p,471,.63,t+1);break
      case '20.3':
        ship(1173-151*p,429,.44,t,-1);pennant(553,185,.74,t);break
      case '20.4':
        ship(1024+92*p,423,.57,t);barrel(646,521,.95);cart(773-115*p,541,t,true);break
      case '16.5':
        pennant(555,477,1.12,t,-1);pennant(1045,477,1.12,t)
        desk(800,455,.82,t,true);break
      case '3.4':
        range(5,i=>group(1122-186*p-i*101,476-7*Math.abs(sin(5*t+i)),0,.39,()=>{
          c.drawImage(art.guard,-112,-380)
          if(i===0)pennant(87,-343,1,t)
        }));break
      case '18.5':
        cart(538+315*p,510,t,true);barrel(1138,513,.8);break
      case '19.2':
        loom(727,t);cart(1064-88*p,533,t,true);break
      case '20.5':
        ship(536+131*p,409,.51,t);ship(973+171*p,392,.42,t)
        compass(t);break
    }
  }

  const joints = {
    master:[246,63,157,91,212,190,182],
    sailor:[217,72,155,103,202,188,172],
    scout:[234,75,140,166,157,206,112],
    guard:[223,64,145],mason:[231,64,172]
  }
  function puppet(role,side,t,voice,walk){
    const [w,sx,sy,ex,ey,hx,hy]=joints[role]
    const direction=side?-1:1, phase=2.7*t+side*1.8
    const step=sin(PI*5*walk),beat=sin(phase*1.75)
    const size=(role==='guard'?1.16:1.09)+.03*side
    const theta=(sin(phase)*1.4+2.3*step+voice*(2.5+beat*2.4))*rad
    let arm=(-3*sin(phase)-voice*(7+6*beat))*rad
    if(role==='scout')arm=(7+9*sin(phase*.7)-voice*11)*rad
    if(role==='sailor')arm=(6*cos(phase)-voice*(6+3*beat))*rad
    const x=side?1307:243+walk*69, y=556-11*Math.abs(step)-2*sin(phase)-voice*(5+4*beat)
    const foot=direction===1?x-296:x+296
    const base=stagePoint(sx,sy)
    function stagePoint(a,b){
      const u=a-w/2,v=b-380
      return [x+direction*size*(u*cos(theta)-v*sin(theta)),y+size*(u*sin(theta)+v*cos(theta))]
    }
    oval(x,555,124,13,'#0e081790')
    line(...base,foot,613,'#13091466',7)
    line(...base,foot,613,'#fbd08733',2)
    if(ex){
      const a=hx-ex,b=hy-ey
      const hand=stagePoint(ex+a*cos(arm)-b*sin(arm),ey+a*sin(arm)+b*cos(arm))
      line(...hand,foot+direction*154,614,'#24101e56',4)
    }
    if(voice>0)glow(x,321,235,'rgba(255,182,76,'+(.21*voice)+')')
    group(x,y,theta*direction,size,()=>{
      c.drawImage(art[role+(ex?'_body':'')],-w/2,-380)
      if(ex)group(ex-w/2,ey-380,arm,1,()=>c.drawImage(art[role+'_arm'],-180,-180))
    },direction)
  }

  function frame(){
    for(const side of [1,-1])group(side===1?0:1600,0,0,1,()=>{
      const g=c.createLinearGradient(0,0,135,0)
      g.addColorStop(0,'#190c17');g.addColorStop(.32,'#481521');g.addColorStop(1,'#160d1a')
      c.beginPath();c.moveTo(0,0);c.lineTo(295,0);c.quadraticCurveTo(223,54,171,45)
      c.quadraticCurveTo(158,104,99,111);c.quadraticCurveTo(99,195,31,307)
      c.quadraticCurveTo(80,465,93,605);c.lineTo(0,605);c.closePath();paint(g,ink,7)
      c.beginPath();c.moveTo(260,0);c.quadraticCurveTo(190,46,159,31);c.quadraticCurveTo(146,92,88,98)
      c.quadraticCurveTo(80,204,19,306);c.quadraticCurveTo(63,459,79,601);paint(null,brass,3)
      range(5,i=>star(28,56+i*43,i%2?9:14))
      range(4,i=>star(19+i*5,404+i*51,9))
      star(98,39,24,gold)
    },side)
    rect(0,574,1600,26,ink);rect(0,574,1600,2,brass)
    range(50,i=>star(i*32+16,588,8))
  }

  return function draw(id,t){
    const scene=atlas.scenes[id] || atlas.chapters.find(ch=>ch.id===id)
    const [bg,left,right]=scene.cast
    c.save();c.scale(c.canvas.width/1600,c.canvas.height/600)
    c.lineCap='round'; c.lineJoin='round'
    scenery(id,bg,t,clamp(t/scene.length))
    const cue=scene.lines.findLastIndex(l=>l.at<=t)
    const power=cue<0?0:clamp((t-scene.lines[cue].at)*5)*clamp(((scene.lines[cue+1]?.at??scene.length)-t)*4)
    puppet(left,0,t,scene.lines[cue]?.v===1?power:0,clamp((t-.12)/3.1))
    puppet(right,1,t,scene.lines[cue]?.v===2?power:0,0)
    frame()
    c.restore()
    return Math.max(0,cue)
  }
}
