'use strict'
const $ = id=>document.getElementById(id)
const asset = file=>window.mediaFiles?.[file] ?? file
const pad = n=>String(n).padStart(2,'0')
const playlist=atlas.chapters
const visited=new Set(), images={}
let onMap=false
const {length:count}=playlist
const audio=$('voice'), panel=$('panel'), seek=$('seek')
let index=0, scene=playlist[index], t=0, playing=false, resume=false, ready=false
let anchor=0, mutedClock=false, generation=0, lastLine=-1, draw, complete=false

function icon(id,key,label){
  const b=$(id)
  b.querySelector('use').setAttribute('href','#'+key)
  b.title=label
  b.setAttribute('aria-label',label)
  if(b.querySelector('span'))b.querySelector('span').textContent=label
}

function controls(){
  icon('play',complete?'replay':playing?'pauseIcon':'playIcon',complete?'Baştan izle':playing?'Duraklat':t===0?'Başlat':'Devam et')
  icon('sound',audio.muted?'muteIcon':'volume',audio.muted?'Sesi aç':'Sesi kapat')
  $('prev').disabled=!index&&!!scene.num
  $('next').disabled=false
  $('next').title='Haritaya geç'
}

function render(){
  if(!ready)return
  const cue=scene.num?mainFrame():draw(scene.id,t)
  if(lastLine!==cue){
    $('line').textContent=scene.lines[cue].text
    $('who').textContent=scene.lines[cue].who || (cue?'II. Tanık':'I. Tanık')
    lastLine=cue
  }
  seek.value=t
  seek.style.setProperty('--progress',(100*t/scene.length)+'%')
  $('time').textContent='0:'+pad(Math.floor(t))+' / 0:'+pad(Math.ceil(scene.length))
}

function pause(){
  generation++
  playing=false
  audio.pause()
  controls()
}

function loadScene(i,run=false,id=null){
  onMap=false
  $('mapView').hidden=true
  document.querySelector('section').hidden=false
  $('stage').height=id?600:497
  pause()
  index=i;scene=id?{...atlas.scenes[id],id}:playlist[i];t=0;lastLine=-1;complete=false
  $('status').textContent=''
  $('place').textContent=scene.place
  $('chapter').textContent='Bölüm '+pad(playlist[i].num)
  $('number').textContent=scene.num?'Ana sahne':'Ara sahne '+scene.id
  $('count').textContent='Konumlar '+visited.size+' / 20'
  $('stage').setAttribute('aria-label',scene.title)
  seek.max=scene.length
  audio.src=asset('ses/'+scene.id+'.ogg')
  render();controls()
  if(run)start()
}

function start(){
  if(onMap||!ready||playing||panel.open)return
  if(complete)loadScene(0)
  if(t>=scene.length)t=0
  const token=++generation
  playing=true;mutedClock=false
  anchor=performance.now()-t*1000
  controls()
  audio.currentTime=t
  audio.play().catch(()=>{
    if(token!==generation)return
    $('status').textContent='Ses oynatılamıyor. Sahne altyazıyla devam ediyor.'
    mutedClock=true
  })
  function step(){
    if(token!==generation||!playing)return
    const now=performance.now()
    if(mutedClock || audio.ended)t=(now-anchor)/1000
    else {
      t=audio.currentTime
      anchor=now-t*1000
    }
    if(t>=scene.length){
      showMap()
      return
    }
    render();requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function toggle(){if(onMap)return;playing?pause():start()}
function jump(delta){
  if(onMap){if(delta<0)loadScene(index,true);else advance();return}
  if(delta>0||!scene.num){showMap();return}
  const j=index+delta
  if(j>=0&&j<count)loadScene(j,playing)
}

function show(title){
  resume=playing
  pause()
  $('heading').textContent=title
  $('content').replaceChildren()
  panel.showModal()
  panel.scrollTop=0
}

function add(tag,text,parent=$('content')){
  const element=document.createElement(tag)
  element.textContent=text
  parent.append(element)
  return element
}

function menu(){
  show('Sahneler')
  let active
  playlist.forEach(({num,place},i)=>{
    const btn=add('button','')
    add('span',pad(num),btn)
    btn.append(place)
    if(index===i){btn.setAttribute('aria-current','true');active=btn}
    btn.onclick=()=>{resume=false;panel.close();loadScene(i,true)}
  })
  active.scrollIntoView({block:'center'})
}

function info(){
  show(scene.place)
  add('h3',scene.title)
  add('p',scene.body)
  add('h3','Kaynaklar')
  const refs=add('ol','')
  scene.citations.forEach(id=>{add('li',atlas.sources[id],refs).value=Number(id)})
}

panel.onclose=()=>{if(resume)start()}
$('dismiss').onclick=()=>panel.close()
panel.onclick=e=>{
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
}
$('menu').onclick=menu
$('info').onclick=info
$('play').onclick=$('stage').onclick=toggle
$('prev').onclick=()=>jump(-1)
$('next').onclick=()=>jump(1)
$('again').onclick=()=>loadScene(index,true,scene.num?null:scene.id)
$('sound').onclick=()=>{audio.muted=!audio.muted;controls()}
if(!document.fullscreenEnabled)$('full').hidden=true
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()

let seekResume=false
seek.oninput=()=>{
  if(playing){seekResume=true;pause()}
  t=Number(seek.value)
  complete=false;$('status').textContent=''
  render();controls()
}
seek.onchange=()=>{if(seekResume){seekResume=false;start()}}
document.addEventListener('keydown',e=>{
  if(!ready||panel.open||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key===' '){
    e.preventDefault()
    if(!e.repeat)toggle()
  }else if(e.target!==seek&&['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault()
    jump(e.key==='ArrowRight'?1:-1)
  }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})

async function init(){

  const files=new Set(['ship','flag'])
  const backdrops=new Set()
  for(const {cast:[bg,...roles]} of Object.values(atlas.scenes)){
    backdrops.add(bg)
    for(const role of roles){
      if(['scout','sailor','master'].includes(role)){
        files.add(role+'_body');files.add(role+'_arm')
      }else files.add(role)
    }
  }
  async function load(dir,id){
    const im=new Image()
    im.src=asset(dir+'/'+id+'.webp')
    await im.decode()
    images[id]=im
  }
  await Promise.all([...Array.from(files,id=>load('kukla',id)),...Array.from(backdrops,id=>load('dekor',id))])
  const names=new Set()
  for(const ch of playlist){
    names.add('main'+ch.num)
    ch.motion.forEach(o=>names.add(o[0]))
    ch.actors.forEach(a=>{for(let j=0;j<(a[4]?5:2);j++)names.add(a[3]+j)})
  }
  await Promise.all(Array.from(names,id=>load('ana',id)))
  draw=createStage($('stage').getContext('2d'),atlas,images)
  ready=true
  $('loading').hidden=true
  $('play').disabled=false
  loadScene(index)
}
init().catch(e=>{
  $('loading').textContent='Görseller yüklenemedi. Arşivin tamamını çıkardıktan sonra index.html dosyasını açın.'
  console.error(e)
})

function mainFrame(){
  const c=$('stage').getContext('2d'), q=Math.max(0,scene.lines.findLastIndex(l=>l.at<=t))
  c.save()
  c.scale(1600/1740,497/540)
  c.drawImage(images['main'+scene.num],0,0,1740,540)
  function place(im,x,y,z,ax){
    c.drawImage(im,x-im.width*z*ax,y-im.height*z,im.width*z,im.height*z)
  }
  const flow=Math.min(1,t/23)
  for(const [name,x,y,z,d] of scene.motion)place(images[name],x+d*flow,y+(name==='sled'?22*flow:0),z,.5)
  scene.actors.forEach(([x,y,z,name,d],i)=>{
    const p=Math.min(1,Math.max(0,(t-1.3)/8.5)),walk=d&&p>0&&p<1
    const j=walk?[2,3,4,3][Math.floor(t*5)%4]:Number(scene.lines[q].v===i+1&&t%3.5<1.85)
    place(images[name+j],x+d*p,y-(walk&&j===3?3:0),z/1.5,.47)
  })
  c.restore()
  return q
}
function advance(){
  if(index<count-1)loadScene(index+1,true)
  else{
    show('Seçkinin sonu')
    add('p','Ziyaret edilen konumlar · '+visited.size+' / 20')
    add('button','Baştan izle').onclick=()=>{visited.clear();panel.close();loadScene(0,true)}
    add('button','Haritaya dön').onclick=()=>panel.close()
  }
}
function showMap(){
  if(!ready)return
  pause();onMap=true
  const ch=playlist[index], view=$('mapView')
  document.querySelector('section').hidden=true
  view.hidden=false;view.replaceChildren()
  add('h3','Harita '+pad(ch.num)+' · '+ch.period,view)
  const wrap=add('div','',view),map=add('div','',wrap),list=add('div','',wrap)
  wrap.className='mapGrid';map.className='chart'
  const img=add('img','',map)
  img.src=asset('ana/'+ch.map);img.alt=ch.period+' · Şematik harita'
  add('h2','Bir konum seçin',list)
  for(const [id,[x,y]] of Object.entries(ch.points)){
    const item=atlas.scenes[id], pin=add('button',id,map),btn=add('button',id+' · '+item.place,list)
    pin.title=item.place
    pin.style.left=x/1060*100+'%';pin.style.top=y/650*100+'%'
    if(visited.has(id)){pin.className=btn.className='seen';btn.prepend('✓ ')}
    pin.onclick=btn.onclick=()=>{visited.add(id);loadScene(index,true,id)}
  }
  add('p',visited.size+' / 20 konum ziyaret edildi',list)
  add('button','‹ Ana sahneyi tekrar izle',list).onclick=()=>loadScene(index,true)
  const next=add('button',index===count-1?'Bitir':'Sonraki ana sahne ›',list)
  next.className='forward';next.onclick=advance
}
$('mapBtn').onclick=showMap
