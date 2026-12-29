define config.rollback_enabled = False
define config.allow_skipping = False
default film_index = 0
default film_elapsed = 0.0
default film_last = 0.0
default film_stop = False
default film_panels = []
default film_seen = []
default film_sound = True
default atlas_active = False
default atlas_selected = None
default atlas_seen = []

init python:
    import json, re, time, math
    renpy.music.register_channel("film_speech", mixer="voice", loop=False)
    def film_read(path):
        with renpy.file(path) as stream:
            return json.load(stream)
    film_data = film_read("fetih.json")
    SCENES = film_data["SCENES"]
    SOURCES = film_data["SOURCES"]
    ATLAS = film_read("harita.json")
    PLATES = film_read("film/plates.json")
    TALK = film_read("konusma.json")
    NOTE = {3:"Urban’ın akıbeti",4:"Ordu büyüklükleri tahminidir",5:"İlk atış ve yoğun bombardıman",8:"67 mi, 72 mi?",14:"Kerkoporta ve Ulubatlı Hasan",19:"Nüfus tahminleri"}
    def film_key():
        if atlas_active:
            if atlas_selected is None:
                return None
            return "a%02d_%d" % (film_index+1, atlas_selected+1)
        if film_index < len(SCENES):
            return "s%02d" % (film_index+1)

    def film_play():
        global film_elapsed, film_last, film_stop, film_panels
        renpy.music.stop(channel="film_speech", fadeout=0)
        renpy.music.set_pause(False,channel="film_speech")
        film_elapsed, film_panels, film_stop = 0., [], False
        k = film_key()
        if k:
            renpy.music.set_volume(1. if film_sound else 0., delay=0., channel="film_speech")
            renpy.music.play("film/"+k+".ogg",channel="film_speech",loop=False)
        film_last = time.monotonic()

    def film_jump(i):
        global film_index, atlas_active, atlas_selected
        film_index, atlas_active, atlas_selected = i, False, None
        film_play()

    def film_mute():
        global film_sound
        film_sound = not film_sound
        renpy.music.set_volume(1. if film_sound else 0.,delay=0.,channel="film_speech")

    def film_tick():
        global film_elapsed, film_last
        now = time.monotonic()
        k = film_key()
        if not film_stop and not film_panels and k:
            limit = TALK[k]["length"]
            film_elapsed = min(limit,film_elapsed+max(0.,now-film_last))
            if film_elapsed >= limit:
                if atlas_active:
                    renpy.music.stop(channel="film_speech",fadeout=.08)
                else:
                    atlas_begin()
        film_last = now

    def film_open(k):
        renpy.music.set_pause(True, channel="film_speech")
        if k in SOURCES and k not in film_seen:
            film_seen.append(k)
        film_panels.append(k)
        renpy.restart_interaction()

    def film_close():
        global film_last
        film_panels.pop()
        film_last = time.monotonic()
        if not film_panels and not film_stop:
            renpy.music.set_pause(False,channel="film_speech")

    def film_pause_toggle():
        global film_stop, film_last
        film_stop = not film_stop
        film_last = time.monotonic()
        renpy.music.set_pause(film_stop,channel="film_speech")

    def film_skip_narration():
        global film_elapsed, film_last
        k = film_key()
        dialogue = TALK[k]["lines"][1]["at"]
        if film_elapsed < dialogue:
            film_elapsed = dialogue
            renpy.music.play("<from %.2f>film/%s.ogg" % (dialogue,k), channel="film_speech", loop=False, fadeout=0)
            renpy.music.set_pause(film_stop, channel="film_speech")
            film_last = time.monotonic()
        else:
            film_play()

    def film_links(value):
        return re.sub(r"\((\d+(?:, \d+)*)\)", lambda m: " ".join("{a=apa:"+x+"}{color=#8C2D2D}("+x+"){/color}{/a}" for x in m[1].split(", ")), value)
    config.hyperlink_handlers["apa"] = film_open

    def film_cue(track, sec):
        return next((q for q in reversed(track["lines"]) if q["at"]<=sec),track["lines"][0])

    def film_pose(actor,sec,talking):
        x,y,scale,name,dx = actor
        progress = max(0.,min(1.,(sec-1.3)/8.5))
        phase = int(sec*5)%4
        stride = dx and 0 < progress < 1
        pose = [2,3,4,3][phase] if stride else int(talking and sec%3.5<1.85)
        return ("film/%s%d.webp"%(name,pose), int(x+dx*progress), int(y-(3 if stride and phase%2 else 0)), scale/1.5)

style film_button is button:
    background "#EAE0CF"
    hover_background "#2B4865"
    padding (20,12)
style film_button_text is text:
    size 27
    color "#241C15"
    hover_color "#FAF6EE"
    yalign .5
style film_text is text:
    color "#241C15"
    size 31
    line_spacing 4
style film_heading is film_text:
    font "film/Serif.ttf"
    size 46
style film_primary is film_button:
    background "#8C2D2D"
    hover_background "#2B4865"
style film_primary_text is film_button_text:
    color "#FAF6EE"
style film_ref is film_button:
    background "#FAF6EE"
    padding (12,8)
style film_ref_text is film_button_text:
    color "#8C2D2D"
    size 26

screen film_banner():
    add Solid("#F4EDE1")
    add "film/frame.webp"
    if not main_menu:
        add "film/seal.webp" pos (86,43) xysize (56,56)
        text "İstanbul’un Fethi" style "film_heading" size 37 pos (163,42)
        if film_index < 20:
            text (("I     Fetih Öncesi     1–5" if film_index < 5 else "II     Fetih Anı     6–15" if film_index < 15 else "III     Fetih Sonrası     16–20") + "      /      %02d · 20" % (film_index+1)) style "film_text" color "#5C4E40" size 27 xalign .948 ypos 54
        add Solid("#B08A3C") pos (90,112) xysize (1740,2)

screen main_menu():
    tag menu
    use film_banner
    add "film/main3.webp" pos (90,83)
    add "film/header.webp" pos (90,603)
    add "film/seal.webp" pos (150,707)
    text "İstanbul’un Fethi" style "film_heading" size 93 pos (317,672)
    text "1453     /     20 ana sahne     /     100 harita noktası" style "film_text" color "#8C2D2D" size 31 pos (322,801)
    text "Her sahnenin ardından haritadaki olayları dinleyebilir, kaynakları açabilir\nveya bir sonraki sahneye geçebilirsiniz." style "film_text" size 29 pos (322,869)
    textbutton "Filmi başlat   ›" style "film_primary" text_size 37 padding (47,23) pos (1444,750) action Start()

label start:
    $ quick_menu = False
    $ import sys
    if "--render-film" in getattr(sys, "argv", []):
        jump render_complete_film
    $ film_seen = []
    $ atlas_seen = []
    $ film_jump(0)
    call screen film
    return

screen figures(cast, cue, sec):
    for who, actor in enumerate(cast):
        $ path_name, px, py, zoom_level = film_pose(actor,sec,who+1==cue["v"])
        add path_name anchor (.47,1.) pos (px,py) zoom zoom_level

screen film():
    style_prefix "film"
    use film_banner
    $ playing_key = film_key()
    if playing_key and not film_panels and film_elapsed < TALK[playing_key]["length"]:
        if not film_stop:
            timer .115 repeat True action Function(film_tick)
        key "K_SPACE" action Function(film_pause_toggle)
    if atlas_active:
        use film_atlas
    elif film_index < 20:
        use film_main_scene
    else:
        use film_final
    if film_panels:
        use film_modal(film_panels[-1])

screen film_main_scene():
    style_prefix "film"
    $ part = SCENES[film_index]
    $ plate = PLATES[film_index]
    $ track = TALK[film_key()]
    $ cue = film_cue(track,film_elapsed)
    if not film_panels:
        key "K_RIGHT" action Function(atlas_begin)
        key "K_LEFT" action Function(film_jump,max(0,film_index-1))
        key "game_menu" action Function(film_open,"select")
    text part["title"] style "film_heading" size 43 pos (90,121)
    text part["place"] size 25 color "#5C4E40" pos (93,181)
    text ("%02d sn" % (30-int(film_elapsed))) size 29 color "#8C2D2D" pos (1829,137) xanchor 1.0
    add Solid("#D4C5AE") pos (90,219) xysize (1740,5)
    add Solid("#8C2D2D") pos (90,219) xysize (max(1,int(1740*(30-film_elapsed)/30)),5)
    fixed:
        pos (90,230)
        xysize (1740,540)
        add ("film/main%d.webp"%(film_index+1))
        for obj_name, ox, oy, scale, distance in plate["motion"]:
            $ flow = min(1.,film_elapsed/23.)
            $ sm = obj_name=="smoke"
            $ v_scale = scale * (.6+.4*flow if sm else 1)
            $ shift_y = 22*flow if obj_name=="sled" else -45*flow if sm else 0
            add ("film/"+obj_name+".webp") anchor (.5,1.) pos (int(ox+distance*flow),int(oy+shift_y)) zoom v_scale alpha (max(0.,1-1.6*flow) if sm else 1.)
        use figures(plate["actors"],cue,film_elapsed)
        frame:
            pos (15,15)
            background "#241C15EB"
            padding (16,8)
            text ("Tanık   /   "+track["witness"]) color "#FAF6EE" size 23
        if film_index==14:
            textbutton "Rivayet uyarısı   /   Ulubatlı Hasan" background "#A36820" text_color "#FAF6EE" xalign .99 ypos 14 action Function(film_open,"note")
    frame:
        pos (90,770)
        xysize (1740,108)
        padding (23,10)
        background "#FAF6EE"
        vbox:
            yalign .5
            xsize 276
            text cue["who"] size 26 bold True color "#8C2D2D"
            if cue["v"]:
                text "Canlandırma" size 21 color "#5C4E40"
        text cue["text"] xpos 288 yalign .5 xsize 1402 size 30 line_spacing 3
    hbox:
        pos (90,890)
        spacing 13
        textbutton "Anlatı ve ek bilgi" action Function(film_open,"extra")
        textbutton ("Tarihçi notu" if film_index in NOTE else "Tarihsel doğrulama") action Function(film_open,"note") text_color ("#8C2D2D" if film_index in NOTE else "#241C15") text_hover_color "#FAF6EE"
        text "Kaynaklar" yalign .5 size 25 color "#5C4E40"
        for ref in part["refs"]:
            textbutton ("("+ref+")") style "film_ref" yalign .5 action Function(film_open,ref)
    add Solid("#D4C5AE") pos (90,958) xysize (1740,2)
    hbox:
        pos (90,973)
        spacing 14
        textbutton "‹  Önceki" action Function(film_jump,max(0,film_index-1))
        textbutton ("Devam et" if film_stop else "Duraklat") action Function(film_pause_toggle)
        textbutton ("Sesi kapat" if film_sound else "Sesi aç") action Function(film_mute)
        textbutton ("Diyaloğa geç" if film_elapsed < track["lines"][1]["at"] else "Başa sar") action Function(film_skip_narration)
        textbutton "Sahne seçici" action Function(film_open,"select")
        textbutton "Kaynakça" action Function(film_open,"all")
    textbutton "Haritaya geç  ›" style "film_primary" pos (1830,973) xanchor 1.0 action Function(atlas_begin)

screen film_final():
    style_prefix "film"
    add "film/main20.webp" pos (90,133) crop (0,106,1740,269)
    add "film/header.webp" pos (90,387)
    vbox:
        pos (100,438)
        spacing 17
        text "İstanbul’un yeni dönemi" style "film_heading" size 54
        text film_links("Doğu Roma İmparatorluğu sona erdi (5). Yeni başkentin ticaret ve eğitim merkezleri, kentin sonraki yüzyıllarını biçimlendirdi (10, 17).") xmaximum 1620
        add Solid("#D4C5AE") xysize (1720,2)
        text ("İncelenen konumlar    %d / 100       ·       Açılan kaynaklar    %d / 17" % (len(atlas_seen),len(film_seen))) size 31 color "#8C2D2D"
        if not film_seen:
            text "Kullanılan 17 eseri Kaynakça bölümünde inceleyebilirsiniz." size 29
        else:
            viewport:
                xysize (1700,197)
                mousewheel True
                draggable True
                scrollbars "vertical"
                vscrollbar_unscrollable "hide"
                vbox:
                    spacing 16
                    for ref in film_seen:
                        textbutton ("("+ref+") "+SOURCES[ref]) style "film_ref" text_size 26 xmaximum 1630 action Function(film_open,ref)
    hbox:
        pos (100,950)
        spacing 20
        textbutton "Baştan oynat" style "film_primary" action [SetVariable("film_seen",[]),SetVariable("atlas_seen",[]),Function(film_jump,0)]
        textbutton "Kaynakça" action Function(film_open,"all")
        textbutton "Sahne seçici" action Function(film_open,"select")
        textbutton "Ana menü" action Return(True)

screen film_modal(k):
    style_prefix "film"
    key "game_menu" action Function(film_close)
    button:
        background "#241C15CB"
        xfill True
        yfill True
        action Function(film_close)
    frame:
        align (.5,.5)
        xysize (1570,900)
        background "#FAF6EE"
        padding (62,52)
        vbox:
            spacing 30
            text ({"extra":"Anlatı ve ek bilgi","note":"Tarihsel doğrulama","select":"Sahne seçici","all":"Kaynakça","point":"Tarihsel bilgi"}.get(k,"Kaynak ("+k+")   /   APA 7")) style "film_heading" size 49
            viewport:
                id "film_view"
                vscrollbar_unscrollable "hide"
                xysize (1440,660)
                mousewheel True
                draggable True
                scrollbars "vertical"
                vbox:
                    spacing 22
                    xmaximum 1380
                    if k=="select":
                        for i,entry in enumerate(SCENES):
                            textbutton ("%02d    %s" % (i+1,entry["title"])) action Function(film_jump,i)
                    elif k=="all":
                        for number in range(1,18):
                            textbutton ("(%d)    %s" % (number,SOURCES[str(number)])) text_size 26 action Function(film_open,str(number))
                    elif k=="extra":
                        text film_links(SCENES[film_index]["story"])
                        for line in SCENES[film_index]["extra"]:
                            text film_links(line)
                    elif k=="note":
                        text NOTE.get(film_index,SCENES[film_index]["title"]) color "#8C2D2D" bold True
                        text film_links(SCENES[film_index]["note"])
                    elif k=="point":
                        $ entry = ATLAS[film_index]["points"][atlas_selected]
                        text entry["title"] color "#8C2D2D" bold True
                        if "warning" in entry:
                            text entry["warning"] color "#A36820"
                        text entry["body"]
                        text film_links("Kaynaklar   ("+", ".join(entry["refs"])+")")
                    else:
                        text SOURCES[k]
        textbutton ("Geri" if len(film_panels)>1 else "Kapat") style "film_primary" xalign 1.0 action Function(film_close)



label render_complete_film:
    $ film_seen = []
    $ atlas_seen = []
    $ film_index = 0
    while film_index < 20:
        $ atlas_active = False
        $ atlas_selected = None
        $ film_elapsed = 0
        $ film_stop = False
        $ film_panels = []
        $ film_play()
        $ renpy.pause(30.05, hard=True)
        $ atlas_begin()
        $ renpy.pause(.65, hard=True)
        python:
            for pin_index in range(5):
                atlas_pick(pin_index)
                renpy.pause(TALK[film_key()]["length"] + .05, hard=True)
        $ film_index += 1
    $ atlas_active = False
    $ film_elapsed = 0
    $ film_panels = []
    $ film_stop = True
    $ quick_menu = True
    call screen film
    return
