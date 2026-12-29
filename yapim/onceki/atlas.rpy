# Her ara sahne süre sınırı olmadan incelenir.
default atlas_active = False
default atlas_selected = None
default atlas_seen = []

init python:
    import json
    with renpy.file("harita.json") as atlas_file:
        ATLAS = json.load(atlas_file)

    def atlas_begin():
        global atlas_active, atlas_selected
        renpy.music.stop(channel="voice")
        atlas_selected = None
        atlas_active = True

    def atlas_pick(j):
        global atlas_selected, rumeli_map_start
        renpy.music.stop(channel="voice")
        atlas_selected = j
        if film_index == 2 and j == 0:
            rumeli_map_start = time.monotonic()
            renpy.music.play("audio/music-13s-ac24ef199d73.wav", channel="voice")
        point_id = ATLAS[film_index]["points"][j]["id"]
        if point_id not in atlas_seen:
            atlas_seen.append(point_id)

style atlas_pin is button:
    xysize (78,78)
    padding (0,0)
    hover_background "atlas/focus.png"
style atlas_pin_text is text:
    align (.5,.5)
    color "#fffaf0"
    size 32
    bold True

screen film_atlas():
    style_prefix "film"
    $ sheet = ATLAS[film_index]
    $ points = sheet["points"]
    if not film_panels:
        key "K_RIGHT" action Function(film_jump,film_index+1)
        key "K_LEFT" action Function(film_jump,film_index)
        key "game_menu" action (SetVariable("atlas_selected",None) if atlas_selected is not None else Function(film_open,"select"))
        for idx in range(5):
            key ("K_"+str(idx+1)) action Function(atlas_pick,idx)

    text ("GEÇİŞ HARİTASI    /    %02d → %02d" % (film_index+1,film_index+2) if film_index<19 else "SON HARİTA    /    TARİHSEL MİRAS") pos (96,139) color "#994224" bold True size 25 kerning 2
    text sheet["period"] pos (94,178) size 45 bold True
    text "Olayları okumak için bir konum seçin." xalign .945 ypos 185 size 29
    fixed:
        pos (96,255)
        xysize (1060,650)
        add sheet["image"]
        for idx, item in enumerate(points):
            textbutton str(idx+1):
                style "atlas_pin"
                pos tuple(item["pos"])
                anchor (.5,.5)
                background ("atlas/focus.png" if idx==atlas_selected else "atlas/seen.png" if item["id"] in atlas_seen else "atlas/pin.png")
                action Function(atlas_pick,idx)

    if film_index == 2 and atlas_selected == 0:
        use rumeli_map
    elif atlas_selected is None:
        vbox:
            pos (1192,255)
            spacing 10
            for idx,item in enumerate(points):
                button:
                    xysize (632,122)
                    background "#eee7d7"
                    hover_background "#e5d6b9"
                    padding (18,7)
                    action Function(atlas_pick,idx)
                    hbox:
                        yalign .5
                        spacing 15
                        text ("%02d" % (idx+1)) size 31 bold True color ("#24665c" if item["id"] in atlas_seen else "#9a4428") yalign .5
                        vbox:
                            yalign .5
                            xsize 530
                            spacing 4
                            text item["place"] size 26 line_spacing 1 bold True
                            text item["title"] size 23 line_spacing 1 color "#695338"
    else:
        $ item = points[atlas_selected]
        frame:
            pos (1192,255)
            xysize (632,650)
            background "#eee7d7"
            padding (30,26)
            vbox:
                xsize 572
                spacing 13
                text ("%02d   /   %s" % (atlas_selected+1,item["place"])) color "#934128" size 26 line_spacing 2 bold True
                text item["title"] bold True size 33 line_spacing 2
                add Solid("#c5ad88") xysize (570,2)
                text item["body"] size 27 line_spacing 4
                if "warning" in item:
                    text item["warning"] size 24 color "#923c25" line_spacing 2
                hbox:
                    spacing 10
                    text "Kaynaklar" yalign .5 size 24
                    for ref in item["refs"]:
                        textbutton ("("+ref+")") action Function(film_open,ref) padding (16,8)
            hbox:
                yalign 1.0
                spacing 17
                textbutton "‹  Konumlar" action [Stop("voice"),SetVariable("atlas_selected",None)] text_size 25
                textbutton "Sıradaki nokta  ›" action Function(atlas_pick,(atlas_selected+1)%5) text_size 25
    text (sheet["type"]+"   ·   Şematik gösterim") pos (96,917) color "#66553b" size 23
    hbox:
        pos (96,973)
        spacing 16
        textbutton "‹  Sahneyi yeniden izle" action Function(film_jump,film_index)
        textbutton "Sahne seçici" action Function(film_open,"select")
        textbutton "Kaynakça" action Function(film_open,"all")
    textbutton ("Sonraki Sahneye Geç  ›" if film_index<19 else "Finale Geç  ›") xalign .945 ypos 973 background "#943d21" hover_background "#74321c" action Function(film_jump,film_index+1)

