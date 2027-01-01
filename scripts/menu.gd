extends Control

const ARENA_SCENE := "res://scenes/main.tscn"

var status_label: Label

func _ready() -> void:
    _build_interface()

func _build_interface() -> void:
    var background := ColorRect.new()
    background.color = Color("#101820")
    background.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    add_child(background)

    var glow := ColorRect.new()
    glow.color = Color("#1c3440")
    glow.position = Vector2(0, 0)
    glow.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    background.add_child(glow)

    var root := VBoxContainer.new()
    root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    root.add_theme_constant_override("separation", 18)
    root.add_theme_constant_override("margin_left", 36)
    root.add_theme_constant_override("margin_right", 36)
    root.add_theme_constant_override("margin_top", 28)
    root.add_theme_constant_override("margin_bottom", 28)
    add_child(root)

    var top := HBoxContainer.new()
    root.add_child(top)
    var brand := Label.new()
    brand.text = "OPEN FORCE"
    brand.add_theme_font_size_override("font_size", 30)
    brand.add_theme_color_override("font_color", Color("#f4f7f8"))
    top.add_child(brand)
    var spacer := Control.new()
    spacer.size_flags_horizontal = Control.SIZE_EXPAND_FILL
    top.add_child(spacer)
    var version := Label.new()
    version.text = "ANDROID • PRE-ALPHA"
    version.add_theme_font_size_override("font_size", 12)
    version.add_theme_color_override("font_color", Color("#9db2bb"))
    top.add_child(version)

    var center := VBoxContainer.new()
    center.size_flags_vertical = Control.SIZE_EXPAND_FILL
    center.alignment = BoxContainer.ALIGNMENT_CENTER
    center.add_theme_constant_override("separation", 12)
    root.add_child(center)

    var eyebrow := Label.new()
    eyebrow.text = "ENTER THE BATTLE"
    eyebrow.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    eyebrow.add_theme_font_size_override("font_size", 14)
    eyebrow.add_theme_color_override("font_color", Color("#9bd3c8"))
    center.add_child(eyebrow)

    var title := Label.new()
    title.text = "SURVIVE.\nOUTLAST. WIN."
    title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    title.add_theme_font_size_override("font_size", 46)
    title.add_theme_color_override("font_color", Color("#ffffff"))
    center.add_child(title)

    var subtitle := Label.new()
    subtitle.text = "A new battlefield is waiting."
    subtitle.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    subtitle.add_theme_font_size_override("font_size", 16)
    subtitle.add_theme_color_override("font_color", Color("#b5c5ca"))
    center.add_child(subtitle)

    var play := _make_button("PLAY", true)
    play.custom_minimum_size = Vector2(240, 58)
    play.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
    play.pressed.connect(_start_game)
    center.add_child(play)

    var profile_card := PanelContainer.new()
    profile_card.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
    profile_card.custom_minimum_size = Vector2(270, 66)
    var card_style := StyleBoxFlat.new()
    card_style.bg_color = Color("#1b2a32")
    card_style.border_color = Color("#3c5962")
    card_style.set_border_width_all(1)
    card_style.set_corner_radius_all(10)
    profile_card.add_theme_stylebox_override("panel", card_style)
    center.add_child(profile_card)

    var profile := VBoxContainer.new()
    profile.alignment = BoxContainer.ALIGNMENT_CENTER
    profile_card.add_child(profile)
    var profile_title := Label.new()
    profile_title.text = "SOLDIER PROFILE"
    profile_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    profile_title.add_theme_color_override("font_color", Color("#dce8eb"))
    profile_title.add_theme_font_size_override("font_size", 15)
    profile.add_child(profile_title)
    var profile_sub := Label.new()
    profile_sub.text = "Rookie • Level 1"
    profile_sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    profile_sub.add_theme_color_override("font_color", Color("#9db2bb"))
    profile_sub.add_theme_font_size_override("font_size", 12)
    profile.add_child(profile_sub)

    status_label = Label.new()
    status_label.text = "FIRST PROTOTYPE • OFFLINE MODE"
    status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    status_label.add_theme_color_override("font_color", Color("#9bd3c8"))
    status_label.add_theme_font_size_override("font_size", 11)
    root.add_child(status_label)

    var bottom := HBoxContainer.new()
    bottom.alignment = BoxContainer.ALIGNMENT_CENTER
    bottom.add_theme_constant_override("separation", 12)
    root.add_child(bottom)
    var settings := _make_button("SETTINGS", false)
    settings.pressed.connect(_show_message.bind("Settings will be added in the next interface update."))
    bottom.add_child(settings)
    var controls := _make_button("CONTROLS", false)
    controls.pressed.connect(_show_message.bind("WASD to move • Mouse to look • Space to jump. Touch controls are coming."))
    bottom.add_child(controls)
    var operators := _make_button("OPERATORS", false)
    operators.pressed.connect(func(): get_tree().change_scene_to_file("res://scenes/operator_select.tscn"))
    bottom.add_child(operators)

func _make_button(caption: String, primary: bool) -> Button:
    var button := Button.new()
    button.text = caption
    button.custom_minimum_size = Vector2(132, 44)
    button.add_theme_font_size_override("font_size", 16 if primary else 12)
    var normal := StyleBoxFlat.new()
    normal.bg_color = Color("#b7e3d7") if primary else Color("#243740")
    normal.border_color = Color("#d9f4ec") if primary else Color("#49616a")
    normal.set_border_width_all(1)
    normal.set_corner_radius_all(8)
    var hover := normal.duplicate()
    hover.bg_color = Color("#d1f2e8") if primary else Color("#344e58")
    button.add_theme_stylebox_override("normal", normal)
    button.add_theme_stylebox_override("hover", hover)
    button.add_theme_stylebox_override("pressed", hover)
    button.add_theme_color_override("font_color", Color("#102027") if primary else Color("#edf5f6"))
    return button

func _start_game() -> void:
    status_label.text = "LOADING BATTLEFIELD..."
    get_tree().change_scene_to_file(ARENA_SCENE)

func _show_message(message: String) -> void:
    status_label.text = message
