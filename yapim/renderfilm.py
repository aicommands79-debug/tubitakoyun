from pathlib import Path
import json
from PIL import Image,ImageDraw,ImageFont
from fractions import Fraction
root=Path('.').resolve(); game=root/'TUBITAK OYUN/game'; out=root/'İstanbulun_Fethi_1453.mp4'; temp=root/'yapim/video_frames'; temp.mkdir(exist_ok=True)
W,H=1920,1080
cream='#F4EDE1'; ink='#241C15'; muted='#5C4E40'; red='#8C2D2D'; gold='#B08A3C'; paper='#FAF6EE'; blue='#2B4865'
font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',30); bold=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',35); titlefont=ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf',43); small=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',25)
def load(n):return Image.open(game/'film'/n).convert('RGBA')
frame=load('frame.webp'); seal=load('seal.webp'); data=json.loads((game/'fetih.json').read_text(encoding='utf-8-sig')); atlas=json.loads((game/'harita.json').read_text(encoding='utf-8-sig')); tracks=json.loads((game/'konusma.json').read_text(encoding='utf-8-sig')); plates=json.loads((game/'film/plates.json').read_text(encoding='utf-8-sig'))
def base():
 im=Image.new('RGB',(W,H),cream);im.paste(frame,(0,0),frame);d=ImageDraw.Draw(im);im.paste(seal,(86,43),seal);d.text((163,39),'İstanbul’un Fethi',font=titlefont,fill=ink);d.line((90,112,1830,112),fill=gold,width=2);return im,d
def txt(d,xy,s,f=font,c=ink):d.text(xy,s,font=f,fill=c)
def wrap(d,text,f,maxwidth):
 words=text.split();lines=[];line=''
 for w in words:
  test=(line+' '+w).strip()
  if d.textlength(test,font=f)>maxwidth and line:lines.append(line);line=w
  else:line=test
 if line:lines.append(line)
 return lines
def center_text(d,lines,y,f,c,x=960,gap=8):
 for line in lines:d.text((x,y),line,font=f,fill=c,anchor='mt');y+=d.textbbox((0,0),line,font=f)[3]+gap

def interp_motion(bg,plate,t):
 for name,x,y,z,dx in plate['motion']:
  pic=load(name+'.webp'); flow=min(1,t/23); scale=z*(.6+.4*flow if name=='smoke' else 1); px=x+dx*flow; py=y+(22*flow if name=='sled' else -45*flow if name=='smoke' else 0); pic=pic.resize((round(pic.width*scale),round(pic.height*scale)),Image.Resampling.LANCZOS);bg.alpha_composite(pic,(round(px-pic.width/2),round(py-pic.height)))
def actors(bg,cast,t,cue):
 for i,a in enumerate(cast):
  x,y,scale,name,dx=a;progress=max(0,min(1,(t-1.3)/8.5));phase=int(t*5)%4;stride=bool(dx and 0<progress<1);pose=([2,3,4,3][phase] if stride else int(i+1==cue and t%3.5<1.85));p=load(name+str(pose)+'.webp');p=p.resize((round(p.width*scale/1.5),round(p.height*scale/1.5)),Image.Resampling.LANCZOS);px=x+dx*progress;py=y-(3 if stride and phase%2 else 0);bg.alpha_composite(p,(round(px-p.width*.47),round(py-p.height)))
def cue_at(track,t):return next((q for q in reversed(track['lines']) if q['at']<=t),track['lines'][0])
def portrait_scene(i,t,transition=False):
 im,d=base();scene=data['SCENES'][i];track=tracks['s%02d'%(i+1)];cue=cue_at(track,t);pl=plates[i]
 part='I     Fetih Öncesi    1–5' if i<5 else ('II     Fetih Anı    6–15' if i<15 else 'III     Fetih Sonrası    16–20')
 txt(d,(800,45),part+'     /     %02d · 20'%(i+1),small,muted)
 txt(d,(90,122),scene['title'],titlefont);txt(d,(93,176),scene['place'],small,muted);d.rectangle((90,219,1830,224),fill='#D4C5AE');d.rectangle((90,219,round(90+1740*(1-t/30)),224),fill=red)
 art=Image.new('RGBA',(1740,540));art.alpha_composite(load('main%d.webp'%(i+1)));interp_motion(art,pl,t);actors(art,pl['actors'],t,cue['v']);im.paste(art,(90,230),art)
 d.rectangle((105,245,390,288),fill=ink);txt(d,(121,252),'Tanık  /  '+track['witness'],small,paper)
 d.rectangle((90,770,1830,878),fill=paper);d.text((112,797),cue['who'],font=bold,fill=red)
 lines=wrap(d,cue['text'],font,1390);center_text(d,lines,788,font,ink,x=1010,gap=6)
 labels=['Anlatı ve ek bilgi','Tarihçi notu' if i in (2,3,4,7,13,14,18) else 'Tarihsel doğrulama']
 txt(d,(105,902),labels[0]+'       '+labels[1]+'       Kaynaklar   '+'   '.join('('+a+')' for a in scene['refs']),small,red if i in (2,3,4,7,13,14,18) else muted)
 d.rectangle((90,958,1830,960),fill='#D4C5AE');txt(d,(110,978),'Sahne '+str(i+1)+' / 20',small,muted);txt(d,(1660,978),'30 sn',small,red)
 return im

def full_scene(i,t):
 im=portrait_scene(i,t);d=ImageDraw.Draw(im)
 track=tracks['s%02d'%(i+1)]
 cue=cue_at(track,t)
 # Replace the cue in a translucent lower caption for continuous, frame-synced subtitles.
 d.rectangle((90,884,1830,955),fill=cream)
 text=cue['text']
 lines=wrap(d,text,font,1600)
 center_text(d,lines,900,font,ink,x=960,gap=3)
 return im

def map_and_point(i,j,t,seen):
 sheet=atlas[i]; point=sheet['points'][j]
 track=tracks[trackkey(i,j)]; cue=cue_at(track,t)
 mx=770 if point['pos'][0]>530 else 90
 cx=90 if point['pos'][0]>530 else 1170
 im=base()[0]
 d=ImageDraw.Draw(im)
 d.text((90,134),'GEÇİŞ HARİTASI   /   %02d → %02d'%(i+1,i+2) if i<19 else 'SON HARİTA   /   TARİHSEL MİRAS',font=small,fill=red)
 txt(d,(90,166),sheet['period'],titlefont)
 mp=Image.open(game/sheet['image']).convert('RGB');im.paste(mp,(mx,244))
 for pp in sheet['points']:
  pnum=int(pp['id'].split('.')[1]); pin=load(('badge' if pp['id'] in seen else 'pin')+str(pp['style'])+'.webp')
  x,y=pp['pos'];im.paste(pin,(mx+x-pin.width//2,244+y-pin.height//2),pin)
  d=ImageDraw.Draw(im);d.rectangle((mx+x-34,244+y-47,mx+x-8,244+y-22),fill=ink);d.text((mx+x-31,244+y-46),str(pnum),font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',18),fill=paper)
 card=Image.new('RGB',(660,710),paper);cd=ImageDraw.Draw(card);cd.rectangle((0,0,660,5),fill=point['accent'])
 cd.text((16,11),point['place'],font=small,fill=muted)
 tf=ImageFont.truetype('C:/Windows/Fonts/georgiab.ttf',30 if len(point['title'])<34 else 26)
 center_text(cd,wrap(cd,point['title'],tf,620),44,tf,ink,x=16,gap=2)
 key=trackkey(i,j);art=Image.open(game/'film'/(key+'.webp')).convert('RGBA').resize((451,189));card.paste(art,(8,111),art)
 cuefont=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',26)
 center_text(cd,wrap(cd,cue['text'],cuefont,620),480,cuefont,ink,x=20,gap=7)
 cd.text((15,600),'Tarihsel bilgi   ·   '+('Rivayet uyarısı' if point.get('warning') else 'Kaynaklar '+', '.join('('+r+')' for r in point['refs'])),font=small,fill=red)
 im.paste(card,(cx,233))
 d=ImageDraw.Draw(im); d.rectangle((90,958,1830,960),fill='#D4C5AE');d.text((110,978),'Sahne '+str(i+1)+' / 20   ·   Harita '+str(j+1)+' / 5',font=small,fill=muted)
 return im

def trackkey(i,j):return 'a%02d_%d'%(i+1,j+1)

def make_video(full=False):
 import subprocess
 fps=8; idx=0
 for i in range(20):
  ts=range(0,30) if full else (0,8,16,23,29)
  for sec in ts:
   save_frame(full_scene(i,sec),idx);idx+=1
  for j in range(5):
   length=tracks[trackkey(i,j)]['length']
   ts=range(int(length)) if full else (0,int(length*.33),int(length*.66),int(length)-1)
   for sec in ts:
    save_frame(map_and_point(i,j,float(sec),[]),idx);idx+=1
  print('Sahne',i+1,'hazır',flush=True)
 sources=[]
 for i in range(20):
  sources += ['-i',str(game/'film'/('s%02d.ogg'%(i+1)))]
  for j in range(5): sources += ['-i',str(game/'film'/('a%02d_%d'%(i+1,j+1)+'.ogg'))]
 inputs=['-framerate',str(fps),'-i',str(temp/'%06d.jpg')]+sources
 # Concatenate every voiced scene and point in narrative order.
 aud=[]
 for n in range(120): aud.append('['+str(n+1)+':a]')
 filters=''.join(aud)+'concat=n=120:v=0:a=1[aout]'
 cmd=['ffmpeg','-hide_banner','-loglevel','warning','-y']+inputs+['-filter_complex',filters,'-map','0:v','-map','[aout]','-r',str(fps),'-vf','scale=1280:720:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','ultrafast','-crf','25','-c:a','aac','-b:a','128k','-shortest',str(root/'İstanbulun_Fethi_1453.mp4')]
 subprocess.run(cmd,check=True)

def save_frame(im,index):im.save(temp/('%06d.jpg'%index),quality=88,subsampling=1)

if __name__=='__main__':
 import sys
 make_video('--full' in sys.argv)

def map_frame(i):
 im,d=base();sheet=atlas[i];d.text((90,134),'GEÇİŞ HARİTASI   /   %02d → %02d'%(i+1,i+2) if i<19 else 'SON HARİTA   /   TARİHSEL MİRAS',font=small,fill=red);txt(d,(90,166),sheet['period'],titlefont);txt(d,(1400,170),'Bir konum seçin veya sonraki sahneye geçin.',small,muted)
 m=Image.open(game/sheet['image']).convert('RGB').resize((1060,650));im.paste(m,(90,244));return im,d
