extends Node2D

var time_passed := 0.0
var playing := true
var audio_player: AudioStreamPlayer
var background: Texture2D
var title_font: Font

func _ready() -> void:
    background = load("res://arka_plan.png")
    title_font = ThemeDB.fallback_font
    audio_player = AudioStreamPlayer.new()
    add_child(audio_player)
    audio_player.stream = load("res://konusma.wav")
    audio_player.play()
    queue_redraw()

func _process(delta: float) -> void:
    if playing:
        time_passed = minf(time_passed + delta, 13.0)
        queue_redraw()

func _unhandled_input(event: InputEvent) -> void:
    if event is InputEventKey and event.pressed and event.keycode == KEY_ENTER:
        time_passed = 0.0
        playing = true
        audio_player.play()
    elif event.is_action_pressed("ui_cancel"):
        get_tree().quit()
    elif event is InputEventKey and event.pressed and event.keycode == KEY_SPACE:
        playing = not playing
        audio_player.stream_paused = not playing

func limb(a: Vector2, b: Vector2, c: Vector2, cloth: Color, skin: Color) -> void:
    draw_line(a, b, Color("#241c15"), 21, true)
    draw_line(b, c, Color("#241c15"), 19, true)
    draw_line(a, b, cloth, 16, true)
    draw_line(b, c, cloth, 14, true)
    draw_circle(c, 9, skin)
    draw_arc(c, 9, 0, TAU, 24, Color("#241c15"), 2)

func person(center: Vector2, side: int, jacket: Color, phase: float, speaking: bool) -> void:
    var ink := Color("#241c15")
    var skin := Color("#c9976d")
    var shift := sin(phase * 2.0) * 2.5
    var torso := center + Vector2(shift, 0)
    var s := float(side)
    draw_ellipse_shadow(torso + Vector2(0, 4), Vector2(44, 62), Color("#241c1533"))
    draw_circle(torso, 39, ink)
    draw_circle(torso, 36, jacket)
    draw_line(torso + Vector2(0, -34), torso + Vector2(0, 32), Color("#d8bea0"), 3)
    var shoulder := torso + Vector2(13 * s, -15)
    var bend := sin(phase * 1.6) * (12.0 if speaking else 4.0)
    var reach := 16.0
    if speaking and phase > 3.0 and phase < 4.2:
        reach = 43.0 * sin((phase - 3.0) / 1.2 * PI)
    var elbow := shoulder + Vector2(30 * s, -12 - bend)
    var hand := torso + Vector2((69 + reach) * s, -41 - bend * 0.5)
    limb(shoulder, elbow, hand, jacket.lightened(0.08), skin)
    var shoulder2 := torso + Vector2(10 * s, 15)
    limb(shoulder2, torso + Vector2(35*s, 19), torso + Vector2(65*s, 4 + sin(phase)*3), jacket.darkened(0.06), skin)
    var head := torso + Vector2(-7*s, -25)
    draw_circle(head, 25, ink)
    draw_circle(head, 22, Color("#d9c7a4"))
    draw_arc(head, 14, -2.8, 1.0, 28, Color("#8d7358"), 2)
    draw_arc(head + Vector2(2*s,0), 8, -2.8, 1.0, 28, Color("#8d7358"), 2)
    if speaking and fmod(phase, 0.55) < 0.25:
        draw_circle(head + Vector2(18*s, 6), 3, Color("#8c2d2d"))

func draw_ellipse_shadow(center: Vector2, radii: Vector2, color: Color) -> void:
    var points := PackedVector2Array()
    for i in range(32):
        var a := TAU * i / 32.0
        points.append(center + Vector2(cos(a)*radii.x, sin(a)*radii.y))
    draw_colored_polygon(points, color)

func _draw() -> void:
    if background:
        draw_texture_rect(background, Rect2(0, 0, 1280, 720), false)
    person(Vector2(410, 570), 1, Color("#8c2d2d"), time_passed, time_passed < 12.5)
    person(Vector2(880, 570), -1, Color("#2b4865"), time_passed + 0.7, false)
    draw_rect(Rect2(0, 0, 1280, 57), Color("#241c15e6"))
    draw_string(title_font, Vector2(28, 39), "1452  /  RUMELİ HİSARI — İNŞAAT PLANLAMASI", HORIZONTAL_ALIGNMENT_LEFT, -1, 23, Color("#faf6ee"))
    draw_string(title_font, Vector2(1030, 38), "CANLANDIRMA", HORIZONTAL_ALIGNMENT_LEFT, -1, 19, Color("#e7c57e"))
    draw_rect(Rect2(85, 614, 1110, 76), Color("#241c15ec"))
    var words := "Taşları burca taşıyın. Boğaz’a bakan duvarı tamamlayacağız."
    if time_passed >= 6.0:
        words = "Karşı kıyıdaki Anadolu Hisarı’yla birlikte geçişi gözeteceğiz."
    draw_string(title_font, Vector2(112, 650), words, HORIZONTAL_ALIGNMENT_LEFT, -1, 24, Color("#faf6ee"))
    draw_string(title_font, Vector2(112, 677), "Kurgusal konuşma  •  Kaynaklar (4), (6), (12)   |   Boşluk: duraklat   Enter: tekrar", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("#e1c79f"))
