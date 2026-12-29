define config.rollback_enabled = False
define config.allow_skipping = False
default film_index = 0
default film_elapsed = 0.0
default film_last = 0.0
default film_stop = False
default film_panels = []
default film_seen = []

init python:
    import json, re, time
    with renpy.file("fetih.json") as doc:
        film_data = json.load(doc)
    SCENES = film_data["SCENES"]
    SOURCES = film_data["SOURCES"]

    def film_jump(i):
        global film_index, film_elapsed, film_last, film_panels, film_stop
        global atlas_active
        renpy.music.stop(channel="voice")
        atlas_active = False
        film_index = i
        film_elapsed = 0.
        film_last = time.monotonic()
        film_panels = []
        film_stop = False
        if i == 2:
            renpy.music.play("audio/music-28s-7bf7964e66ff.wav", channel="voice")

    def film_resume_clock():
        global film_last
        film_last = time.monotonic()

    def film_tick():
        global film_last, film_elapsed
        now = time.monotonic()
        if not atlas_active and not film_stop and not film_panels and film_index < 20:
            film_elapsed += now - film_last
            if film_elapsed >= 30:
                atlas_begin()
        film_last = now

    def film_open(k):
        renpy.music.set_pause(True, channel="voice")
        if k in SOURCES and k not in film_seen:
            film_seen.append(k)
        film_panels.append(k)
        renpy.restart_interaction()

    def film_close():
        global film_last
        film_panels.pop()
        film_last = time.monotonic()
        if not film_panels and not film_stop:
            renpy.music.set_pause(False, channel="voice")

    def film_pause_toggle():
        global film_stop, film_last
        film_stop = not film_stop
        film_last = time.monotonic()
        renpy.music.set_pause(film_stop, channel="voice")

    def film_skip_narration():
        global film_elapsed
        if film_elapsed < 20:
            film_elapsed = 20.
            renpy.music.stop(channel="voice")
        else:
            film_elapsed = 0.
            if film_index == 2:
                renpy.music.play("audio/music-28s-7bf7964e66ff.wav", channel="voice")

    def film_links(value):
        return re.sub(r"\((\d+(?:, \d+)*)\)", lambda m: " ".join("{a=apa:"+x+"}{color=#9d4227}("+x+"){/color}{/a}" for x in m[1].split(", ")), value)

    config.hyperlink_handlers["apa"] = film_open

style film_button is button:
    background "#234945"
    hover_background "#a54b30"
    padding (22, 13)
style film_button_text is text:
    size 28
    color "#fff9ed"
style film_text is text:
    color "#193b38"
    size 33
    line_spacing 6

screen film_banner():
    add Solid("#f7f3e9")
    add Solid("#173835") ysize 112
    text "1453   /   İstanbul’un Fethi" xpos 94 ypos 31 size 42 bold True color "#fff5dd"
    if not main_menu and film_index < 20:
        text (("I     Fetih Öncesi     1–5" if film_index < 5 else "II     Fetih Anı     6–15" if film_index < 15 else "III     Fetih Sonrası     16–20") + "      /      %02d ∙ 20" % (film_index+1)) xalign .94 ypos 38 color "#ebcf9d" size 31

screen main_menu():
    tag menu
    use film_banner
    vbox:
        pos (145, 284)
        spacing 34
        text "ETKİLEŞİMLİ TARİH FİLMİ      /      10 DAKİKA + HARİTALAR" size 30 color "#98432a" kerning 3
        text "İstanbul’un Fethi" size 114 bold True color "#173835"
        add Solid("#ba7147") xysize (160, 6)
        text "Edirne Sarayı’ndan İstanbul’un yeniden kuruluşuna uzanan 20 sahne.\nHer sahnenin sonunda haritadan beş konumu ve kaynaklarını keşfedin." style "film_text"
        null height 16
        textbutton "Filmi başlat   ›" style "film_button" action Start()
    text "1451    —    1460’lar" xpos 145 ypos 955 color "#79563f" size 30

label start:
    $ quick_menu = False
    $ film_seen = []
    $ atlas_seen = []
    $ film_jump(0)
    call screen film
    return

screen film():
    style_prefix "film"
    use film_banner
    if atlas_active:
        use film_atlas
    elif film_index < 20:
        $ part = SCENES[film_index]
        if not film_panels and not film_stop:
            timer .15 repeat True action Function(film_tick)
        if not film_panels:
            key "K_SPACE" action Function(film_pause_toggle)
            key "K_RIGHT" action Function(atlas_begin)
            key "K_LEFT" action Function(film_jump,max(0,film_index-1))
            key "game_menu" action Function(film_open,"select")
        if film_index == 2:
            use rumeli_main
        else:
          vbox:
              pos (96,154)
              xsize 1728
              spacing 14
              text part["place"] color "#904228" size 30
              text part["title"] size 48 bold True
              add Solid("#c9bda7") xysize (1728,2)
              if film_elapsed < 20:
                  text film_links(part["story"]) size 36 line_spacing 7
              text "TARİHSEL DOĞRULAMA" size 24 bold True kerning 2 color "#92452d"
              if film_index == 14 and film_elapsed < 20:
                  text film_links("Kerkoporta ayrıntısını Dukas aktarır (4). Ulubatlı Hasan anlatısı daha geç bir derlemede yer alır (16). XI. Konstantinos’un ölüm biçimi konusunda anlatılar farklıdır (3, 4).") size 29
              else:
                  text film_links(part["note"]) size (29 if film_elapsed < 20 else 35)
        hbox:
            pos (96,807)
            spacing 14
            textbutton "Ek bilgi" action Function(film_open,"extra")
            if film_index == 2:
                textbutton "Tarihsel doğrulama" action Function(film_open,"rumeli_note")
            if film_index in (3,4,5,8,14,19):
                textbutton ("Rivayet uyarısı • Ulubatlı Hasan" if film_index==14 else "Tarihçi notu") background "#934128" action Function(film_open,"note")
            text "Kaynaklar" yalign .5 size 26
            for ref in part["refs"]:
                textbutton ("("+ref+")") action Function(film_open,ref)
        add Solid("#cfc8b8") pos (96,902) xysize (1728,6)
        add Solid("#a74729") pos (96,902) xysize (max(1,int(1728*film_elapsed/30)),6)
        hbox:
            pos (96,946)
            spacing 16
            textbutton "‹  Önceki" action Function(film_jump,max(0,film_index-1))
            textbutton ("Devam et" if film_stop else "Duraklat") action Function(film_pause_toggle)
            textbutton ("Anlatıyı geç" if film_elapsed < 20 else "Anlatıya dön") action Function(film_skip_narration)
            textbutton "Haritaya geç  ›" action Function(atlas_begin)
            textbutton "Sahne seçici" action Function(film_open,"select")
            textbutton "Kaynakça" action Function(film_open,"all")
        text (("Anlatı" if film_elapsed<20 else "İnceleme")+"   /   %02d sn" % (30-int(film_elapsed))) xalign .94 ypos 956
    else:
        vbox:
            pos (100,170)
            spacing 23
            text "İstanbul’un yeni dönemi" size 60 bold True
            text film_links("Doğu Roma İmparatorluğu sona erdi (5). Yeni başkentin ticaret ve eğitim merkezleri, kentin sonraki yüzyıllarını biçimlendirdi (10, 17).") xmaximum 1620
            text "Ziyaret edilen kaynaklar" size 36 color "#914428"
            if not film_seen:
                text "Henüz bir kaynak açmadınız."
            viewport:
                xysize (1700,420)
                mousewheel True
                draggable True
                scrollbars "vertical"
                vbox:
                    spacing 18
                    for ref in film_seen:
                        text ("("+ref+") "+SOURCES[ref]) size 28 xmaximum 1620
        hbox:
            pos (100,945)
            spacing 20
            textbutton "Baştan oynat" action [SetVariable("film_seen",[]),SetVariable("atlas_seen",[]),Function(film_jump,0)]
            textbutton "Kaynakça" action Function(film_open,"all")
            textbutton "Sahne seçici" action Function(film_open,"select")
            textbutton "Ana menü" action Return(True)
    if film_panels:
        use film_modal(film_panels[-1])

screen film_modal(k):
    style_prefix "film"
    key "game_menu" action Function(film_close)
    button:
        background "#081e20cd"
        xfill True
        yfill True
        action Function(film_close)
    frame:
        align (.5,.5)
        xysize (1570,900)
        background "#fffaf0"
        padding (62,52)
        vbox:
            spacing 30
            text ({"extra":"Ek bilgi","note":"Tarihçi notu","rumeli_note":"Tarihsel doğrulama","select":"Sahne seçici","all":"Kaynakça"}.get(k,"Kaynak ("+k+")   /   APA 7")) size 49 bold True
            viewport:
                id "film_view"
                xysize (1440,660)
                mousewheel True
                draggable True
                scrollbars "vertical"
                vbox:
                    spacing 17
                    xmaximum 1380
                    if k=="select":
                        for i,entry in enumerate(SCENES):
                            textbutton ("%02d    %s" % (i+1,entry["title"])) action Function(film_jump,i)
                    elif k=="all":
                        for number in range(1,18):
                            textbutton ("(%d)    %s" % (number,SOURCES[str(number)])) text_size 26 action Function(film_open,str(number))
                    elif k=="extra":
                        for line in SCENES[film_index]["extra"]:
                            text film_links(line)
                    elif k=="rumeli_note":
                        text film_links(SCENES[2]["note"])
                    elif k=="note":
                        text ({3:"Urban’ın akıbeti",4:"Ordu büyüklükleri tahminidir",5:"İlk atış ve yoğun bombardıman",8:"67 mi, 72 mi?",14:"Kerkoporta ve Ulubatlı Hasan",19:"Nüfus tahminleri"}[film_index]) color "#934128" bold True
                        text film_links(SCENES[film_index]["note"])
                    else:
                        text SOURCES[k]
        textbutton ("Geri" if len(film_panels)>1 else "Kapat") xalign 1.0 action Function(film_close)

