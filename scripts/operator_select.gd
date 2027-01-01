extends Control

var selected_index := 0
var title_label: Label
var role_label: Label
var power_label: Label
var description_label: Label
var cooldown_label: Label
var portrait_panel: Panel
var operator_name: Label

func _ready() -> void:
    _build()

func _build() -> void:
    var bg := ColorRect.new()
    bg.color = Color("#101820")
    bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    add_child(bg)

    var root := VBoxContainer.new()
    root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    root.add_theme_constant_override("separation", 14)
    root.add_theme_constant_override("margin_left", 28)
    root.add_theme_constant_override("margin_right", 28)
    root.add_theme_constant_override("margin_top", 24)
    root.add_theme_constant_override("margin_bottom", 24)
    add_child(root)

    var top := HBoxContainer.new()
    root.add_child(top)
    var heading := Label.new()
    heading.text = "OPEN FORCE  /  OPERATORS"
    heading.add_theme_font_size_override("font_size", 23)
    heading.add_theme_color_override("font_color", Color("#f2f6f7"))
    top.add_child(heading)
    var spacer := Control.new()
    spacer.size_flags_horizontal = Control.SIZE_EXPAND_FILL
    top.add_child(spacer)
    var back := Button.new()
    back.text = "BACK"
    back.pressed.connect(func(): get_tree().change_scene_to_file("res://scenes/menu.tscn"))
    top.add_child(back)

    var intro := Label.new()
    intro.text = "CHOOSE YOUR OPERATOR"
    intro.add_theme_font_size_override("font_size", 13)
    intro.add_theme_color_override("font_color", Color("#9bd3c8"))
    root.add_child(intro)

    var cards := GridContainer.new()
    cards.columns = 2
    cards.size_flags_vertical = Control.SIZE_EXPAND_FILL
    cards.add_theme_constant_override("h_separation", 10)
    cards.add_theme_constant_override("v_separation", 10)
    root.add_child(cards)

    for i in range(OpenForceRoster.OPERATORS.size()):
        var data: Dictionary = OpenForceRoster.OPERATORS[i]
        var card := Button.new()
        card.custom_minimum_size = Vector2(0, 78)
        card.size_flags_horizontal = Control.SIZE_EXPAND_FILL
        card.text = data["name"] + "\n" + data["role"]
        card.add_theme_font_size_override("font_size", 15)
        card.add_theme_color_override("font_color", Color("#f2f6f7"))
        var style := StyleBoxFlat.new()
        style.bg_color = Color("#243740")
        style.border_color = data["color"]
        style.set_border_width_all(2)
        style.set_corner_radius_all(8)
        card.add_theme_stylebox_override("normal", style)
        card.pressed.connect(_select_operator.bind(i))
        cards.add_child(card)

    portrait_panel = Panel.new()
    portrait_panel.custom_minimum_size = Vector2(0, 105)
    var portrait_style := StyleBoxFlat.new()
    portrait_style.bg_color = Color("#1b2a32")
    portrait_style.set_corner_radius_all(10)
    portrait_panel.add_theme_stylebox_override("panel", portrait_style)
    root.add_child(portrait_panel)

    operator_name = Label.new()
    operator_name.position = Vector2(16, 10)
    operator_name.add_theme_font_size_override("font_size", 25)
    operator_name.add_theme_color_override("font_color", Color("#ffffff"))
    portrait_panel.add_child(operator_name)

    role_label = Label.new()
    role_label.position = Vector2(18, 43)
    role_label.add_theme_font_size_override("font_size", 11)
    role_label.add_theme_color_override("font_color", Color("#9bd3c8"))
    portrait_panel.add_child(role_label)

    power_label = Label.new()
    power_label.add_theme_font_size_override("font_size", 16)
    power_label.add_theme_color_override("font_color", Color("#ffffff"))
    root.add_child(power_label)

    description_label = Label.new()
    description_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
    description_label.add_theme_color_override("font_color", Color("#b8c8ce"))
    root.add_child(description_label)

    cooldown_label = Label.new()
    cooldown_label.add_theme_font_size_override("font_size", 12)
    cooldown_label.add_theme_color_override("font_color", Color("#9bd3c8"))
    root.add_child(cooldown_label)

    var note := Label.new()
    note.text = "CONCEPT ROSTER • 3D MODELS AND ABILITIES WILL BE IMPLEMENTED NEXT"
    note.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
    note.add_theme_font_size_override("font_size", 10)
    note.add_theme_color_override("font_color", Color("#80949c"))
    root.add_child(note)

    _select_operator(0)

func _select_operator(index: int) -> void:
    selected_index = index
    var data: Dictionary = OpenForceRoster.OPERATORS[index]
    operator_name.text = data["name"]
    role_label.text = data["role"]
    power_label.text = "SPECIAL POWER: " + data["power"]
    description_label.text = data["description"]
    cooldown_label.text = "ABILITY BALANCE: " + data["cooldown"]
    var style := portrait_panel.get_theme_stylebox("panel").duplicate() as StyleBoxFlat
    style.border_color = data["color"]
    style.set_border_width_all(2)
    portrait_panel.add_theme_stylebox_override("panel", style)
