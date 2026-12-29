from pathlib import Path
import json,sys,subprocess,tempfile,wave,io,concurrent.futures
here=Path(__file__).resolve().parent
game=here.parent/'TUBITAK OYUN/game'
temp=Path(tempfile.gettempdir())/'FetihVoices'
main=[l.split('|') for l in (here/'ana.txt').read_text(encoding='utf8').splitlines()]
side=[l.split('|') for l in (here/'ara.txt').read_text(encoding='utf8').splitlines()]
assert len(main)==20 and len(side)==100,(len(main),len(side))
lines=[];scripts={}
for i,row in enumerate(main+side):
 key='s%02d'%(i+1) if i<20 else 'a%02d_%d'%((i-20)//5+1,(i-20)%5+1)
 if i<20:
  witness,a,l,b,r,c,d=row
  turns=[('Anlatıcı',a,0),(l,b,1),(r,c,2),('Anlatıcı',d,0)]
 else:
  witness='';turns=[('Tanık',row[0],1),('Tanık',row[1],2)]
 items=[]
 for j,(name,line,v) in enumerate(turns):
  item=dict(id=key+'_'+str(j),text=line,who=name,v=v)
  items.append(item);lines.append(item)
 scripts[key]=dict(witness=witness,lines=items)
(here/'satir.json').write_text(json.dumps(lines,ensure_ascii=False),encoding='utf8')
subprocess.run(['powershell.exe','-NoProfile','-Command',(here/'ses.ps1').read_text(encoding='utf8').replace('$PSScriptRoot','.')],cwd=here,check=True)
rate=24000
def run(key):
 s=scripts[key];a=key.startswith('a')
 clips=[]
 for l in s['lines']:
  with wave.open(str(temp/(l['id']+'.wav'))) as f:
   assert f.getnchannels()==1 and f.getsampwidth()==2
   audio=f.readframes(f.getnframes());sr=f.getframerate()
  pitch=[1,1.085,.935][l['v']]
  buf=subprocess.check_output(['ffmpeg','-loglevel','error','-f','s16le','-ar',str(int(sr*pitch)),'-i','pipe:0','-af','aresample=24000,atempo='+str(1/pitch),'-f','s16le','pipe:1'],input=audio)
  clips.append(buf)
 dur=sum(map(len,clips))/(rate*2)
 length=min(15,max(10,round(dur+1.25,1))) if a else 30
 gap=.25 if a else .45
 speed=max(.88,dur/(length-.5-gap*(len(clips)-1)))
 if speed>1.25:print(key,round(speed,2))
 start=.22
 for line,clip in zip(s['lines'],clips):
  line['at']=round(start,2);start+=len(clip)/(rate*2*speed)+gap
 s['length']=length
 pcm=b'\0\0'*int(.22*rate*speed)+(b'\0\0'*int(gap*rate*speed)).join(clips)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(rate),'-i','pipe:0','-af','atempo=%.5f,alimiter=limit=0.9'%speed,'-c:a','libvorbis','-q:a','3',str(game/'film'/(key+'.ogg'))],input=pcm,check=True)
with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(run,scripts))
(game/'konusma.json').write_text(json.dumps(scripts,ensure_ascii=False,indent=2),encoding='utf8')
print('OK',len(scripts))
