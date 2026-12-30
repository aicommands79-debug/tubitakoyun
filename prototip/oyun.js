'use strict'
const $ = id=>document.getElementById(id)
const asset = file=>window.mediaFiles?.[file] ?? file
const pad = n=>String(n).padStart(2,'0')
const playlist = atlas.list.flatMap(([chapter,...ids],g)=>ids.map(id=>({chapter,g,id,...atlas.scenes[id]})))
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
  $('prev').disabled=!index
  $('next').disabled=index===count-1
}

function render(){
  if(!ready)return
  const cue=draw(scene.id,t)
  if(lastLine!==cue){
    $('line').textContent=scene.lines[cue].text
    $('who').textContent=cue?'II. Tanık':'I. Tanık'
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

function loadScene(i,run=false){
  pause()
  index=i;scene=playlist[i];t=0;lastLine=-1;complete=false
  $('status').textContent=''
  $('place').textContent=scene.place
  $('chapter').textContent='Perde '+pad(scene.g+1)+' / 10'
  $('number').textContent='Ara sahne '+scene.id
  $('count').textContent='Sahne '+(index+1)+' / '+count
  $('stage').setAttribute('aria-label',scene.title)
  seek.max=scene.length
  audio.src=asset('ses/'+scene.id+'.ogg')
  render();controls()
  if(run)start()
}

function start(){
  if(!ready||playing||panel.open)return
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
      if(index<count-1)loadScene(index+1,true)
      else {
        t=scene.length;complete=true;pause();render()
        $('status').textContent='Son perde bitti. Sahneler menüsünden bir konumu yeniden izleyebilirsin.'
      }
      return
    }
    render();requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function toggle(){playing?pause():start()}
function jump(delta){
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
  playlist.forEach(({id,chapter,g,place},i)=>{
    if(g!==playlist[i-1]?.g)add('h3',pad(g+1)+' · '+chapter)
    const btn=add('button','')
    add('span',id,btn)
    btn.append(place)
    if(index===i){
      btn.setAttribute('aria-current','true')
      active=btn
    }
    btn.onclick=()=>{
      resume=false
      panel.close()
      loadScene(i,true)
    }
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
$('again').onclick=()=>loadScene(index,true)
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
  const images={}
  const files=new Set(['ship','flag'])
  const backdrops=new Set()
  for(const {cast:[bg,...roles]} of playlist){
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
