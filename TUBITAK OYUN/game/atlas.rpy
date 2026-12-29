init python:
    def atlas_begin():
        global atlas_active, atlas_selected
        atlas_active, atlas_selected = True, None
        film_play()

    def atlas_pick(j):
        global atlas_selected
        atlas_selected = j
        point_id = ATLAS[film_index]["points"][j]["id"]
        if point_id not in atlas_seen:
            atlas_seen.append(point_id)
        film_play()

    class VisitRoute(renpy.Displayable):
        def __init__(self, path):
            super(VisitRoute,self).__init__()
            self.path = path
        def render(self, width, height, st, at):
            result = renpy.Render(1060,650)
            canvas = result.canvas()
            for (x,y),(u,v) in zip(self.path,self.path[1:]):
                length = max(1,math.hypot(u-x,v-y))
                dx,dy = (u-x)/length,(v-y)/length
                for d in range(0,int(length),8):
                    canvas.line("#B08A3C",(int(x+d*dx),int(y+d*dy)),(int(x+(d+4)*dx),int(y+(d+4)*dy)),3)
            return result

transform atlas_glow:
    zoom .97
    ease 1.45 zoom 1.04
    ease 1.45 zoom .97
    repeat

screen film_atlas():
    style_prefix "film"
    $ sheet = ATLAS[film_index]
    $ points = sheet["points"]
    $ chosen = points[atlas_selected] if atlas_selected is not None else None
    $ reverse_layout = chosen and chosen["pos"][0]>530
    $ on_map = 770 if reverse_layout else 90
    $ on_card = 90 if reverse_layout else 1170
    if not film_panels:
        key "K_RIGHT" action Function(film_jump,film_index+1)
        key "K_LEFT" action Function(film_jump,film_index)
        key "game_menu" action (Function(atlas_begin) if chosen else Function(film_open,"select"))
        for idx in range(5):
            key ("K_"+str(idx+1)) action Function(atlas_pick,idx)

    text ("GEÇİŞ HARİTASI    /    %02d → %02d" % (film_index+1,film_index+2) if film_index<19 else "SON HARİTA    /    TARİHSEL MİRAS") pos (90,135) color "#8C2D2D" bold True size 24 kerning 2
    text sheet["period"] style "film_heading" pos (88,167) size 44
    text "Bir konum seçin veya sonraki sahneye geçin." pos (1830,172) xanchor 1.0 size 26 color "#5C4E40"
    fixed:
        pos (on_map,244)
        xysize (1060,650)
        add sheet["image"]
        $ route = [tuple(q["pos"]) for v in atlas_seen for q in points if q["id"]==v]
        if len(route)>1:
            add VisitRoute(route)
        for idx, pin in enumerate(points):
            $ read_pin = pin["id"] in atlas_seen
            $ pin_name = "film/"+("badge" if read_pin else "pin")+str(pin["style"])+".webp"
            if idx==atlas_selected:
                add "film/active.webp" pos tuple(pin["pos"]) anchor (.5,.5)
            button:
                pos tuple(pin["pos"])
                anchor (.5,.5)
                xysize (80,80)
                background None
                hover_background "film/active.webp"
                padding (0,0)
                action Function(atlas_pick,idx)
                if read_pin:
                    add pin_name align (.5,.5)
                else:
                    add pin_name align (.5,.5) at atlas_glow
            frame:
                pos (pin["pos"][0]-34,pin["pos"][1]-32)
                anchor (.4,.5)
                background "#241C15"
                padding (5,1)
                text str(idx+1) size 19 color "#FAF6EE"
    text (sheet["type"]+"   ·   Şematik gösterim") pos (on_map,905) color "#5C4E40" size 23

    if not chosen:
        vbox:
            pos (on_card,244)
            spacing 10
            for idx,entry in enumerate(points):
                button:
                    xysize (660,122)
                    background "#EAE0CF"
                    hover_background "#FAF6EE"
                    padding (15,6)
                    action Function(atlas_pick,idx)
                    hbox:
                        yalign .5
                        spacing 15
                        text ("%02d" % (idx+1)) size 30 bold True color ("#3D6B4F" if entry["id"] in atlas_seen else "#8C2D2D") yalign .5
                        vbox:
                            yalign .5
                            xsize 555
                            spacing 4
                            text entry["place"] size 26 line_spacing 1 bold True
                            text entry["title"] size 23 line_spacing 1 color "#5C4E40"
    else:
        use atlas_card(chosen,on_card)
    add Solid("#D4C5AE") pos (90,957) xysize (1740,2)
    hbox:
        pos (90,973)
        spacing 12
        textbutton "‹  Sahneyi yeniden izle" action Function(film_jump,film_index)
        textbutton "Sahne seçici" action Function(film_open,"select")
        textbutton "Kaynakça" action Function(film_open,"all")
        textbutton ("Sesi kapat" if film_sound else "Sesi aç") action Function(film_mute)
    textbutton ("Sonraki Sahneye Geç  ›" if film_index<19 else "Finale Geç  ›") style "film_primary" pos (1830,973) xanchor 1.0 action Function(film_jump,film_index+1)

screen atlas_card(point,left):
    style_prefix "film"
    $ track = TALK[film_key()]
    $ cue = film_cue(track,film_elapsed)
    $ ended = film_elapsed >= track["length"]
    $ kind = point["style"]
    fixed:
        pos (left,233)
        xysize (660,710)
        add Solid("#FAF6EE")
        add Solid(point["accent"]) xysize (660,5)
        if kind in (1,7):
            add Solid("#2B4865" if kind==7 else "#B08A3C") ypos 10 xysize (660,2)
        if kind in (10,11,14):
            add Solid(point["accent"]) xysize (9 if kind==10 else 4,710)
        if kind in (4,6,9,12):
            for tick in range(33):
                add Solid(point["accent"]) pos (tick*20,104) xysize (10 if kind!=9 else 2,3 if kind!=6 else 6)
        if kind==13:
            add Solid("#EAE0CF") ypos 6 xysize (660,98)
        if kind==2:
            add Solid("#2B4865") ypos 5 xysize (660,36)
        text point["place"] pos (16,11) color ("#FAF6EE" if kind==2 else "#5C4E40") size (23 if len(point["place"])<39 else 21)
        text point["title"] pos (16,44) style "film_heading" size (30 if len(point["title"])<34 else 26) xmaximum 630 line_spacing 0
        fixed:
            pos (8,111)
            xysize (644,350)
            add ("film/"+film_key()+".webp") zoom .7
            for idx,a in enumerate(point["actors"]):
                $ art, ax, ay, factor = film_pose(a,film_elapsed,not ended and idx+1==cue["v"])
                add art pos (int(ax*.7),int(ay*.7)) anchor (.47,1.) zoom (factor*.7)
            frame:
                pos (8,8)
                background "#241C15E6"
                padding (11,6)
                text ("Rivayet uyarısı" if "warning" in point else "Canlandırma") color "#FAF6EE" size 20
        add Solid("#B08A3C") pos (8,461) xysize (max(1,int(644*film_elapsed/track["length"])),4)
        text cue["text"] pos (20,475) size 25 line_spacing 2 xsize 622
        hbox:
            pos (15,575)
            spacing 6
            textbutton "Tarihsel bilgi" text_size 23 padding (13,8) action Function(film_open,"point")
            text "Kaynaklar" size 22 yalign .5 color "#5C4E40"
            for ref in point["refs"]:
                textbutton ("("+ref+")") style "film_ref" text_size 23 padding (9,8) action Function(film_open,ref)
        hbox:
            pos (14,637)
            spacing 9
            textbutton "‹  Konumlar" text_size 23 padding (14,12) action Function(atlas_begin)
            textbutton ("Tekrar izle" if ended else "Devam et" if film_stop else "Duraklat") text_size 23 padding (14,12) action (Function(film_play) if ended else Function(film_pause_toggle))
            textbutton "Sıradaki nokta ›" text_size 23 padding (14,12) action Function(atlas_pick,(atlas_selected+1)%5)

