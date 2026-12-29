default rumeli_map_start = 0.0

screen rumeli_main():
    fixed:
        pos (96,135)
        xysize (1728,650)
        add "film3/insaat.png" xysize (1728,650)
        add "film3/isci.png":
            xysize (175,265)
            pos (int((film_elapsed * 48) % 1200),360 + int(5 * abs(__import__("math").sin(film_elapsed * 7))))
        add "film3/isci.png":
            xysize (105,160)
            pos (int((film_elapsed * 28 + 570) % 1300),310 + int(3 * abs(__import__("math").sin(film_elapsed * 6))))
        frame:
            pos (0,0)
            background "#241C15cc"
            padding (20,12)
            text "1452  /  RUMELİ HİSARI İNŞAATI" color "#FAF6EE" size 27
        frame:
            xalign .5 yalign 1.0
            xsize 1640
            background "#241C15df"
            padding (22,14)
            if film_elapsed < 9:
                text "1452 baharında Boğaz’ın en dar kıyısında Boğazkesen, bugünkü adıyla Rumeli Hisarı yükseldi." color "#FAF6EE" size 30 xalign .5
            elif film_elapsed < 18:
                text "İşçiler taşları taşıdı, ustalar burçları inşa etti. Yapı yaklaşık dört ayda tamamlandı." color "#FAF6EE" size 30 xalign .5
            else:
                text "Anadolu Hisarı ile birlikte Boğaz trafiğini denetleyen bir savunma hattı oluşturdu." color "#FAF6EE" size 30 xalign .5

screen rumeli_map():
    fixed:
        pos (1192,255)
        xysize (632,650)
        add "film3/hisar.png" xysize (632,355)
        add "film3/isci.png":
            xysize (30,48)
            pos (140 + int((time.monotonic()-rumeli_map_start)*6)%200,235)
        frame:
            ypos 355
            xysize (632,295)
            background "#FAF6EE"
            padding (20,14)
            vbox:
                spacing 12
                text "01  /  Rumeli Hisarı" color "#8C2D2D" bold True size 27
                text "Hisardaki toplar, Boğaz’dan izinsiz geçen gemileri durdurmak için kullanıldı. Bu hat, Karadeniz yolunu Osmanlı denetimine açtı." size 27 line_spacing 4
                hbox:
                    spacing 10
                    text "Kaynaklar" size 24 yalign .5
                    for ref in ["4","6"]:
                        textbutton ("("+ref+")") action Function(film_open,ref) padding (16,8)
            textbutton "‹  Konumlar" yalign 1.0 action [Stop("voice"),SetVariable("atlas_selected",None)] text_size 25
    if not film_panels and time.monotonic()-rumeli_map_start < 13:
        timer .2 repeat True action Function(renpy.restart_interaction)
