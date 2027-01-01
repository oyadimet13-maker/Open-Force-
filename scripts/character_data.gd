extends RefCounted
class_name OpenForceRoster

const OPERATORS := [
    {
        "id":"phantom",
        "name":"PHANTOM",
        "role":"INFILTRATOR",
        "power":"CLOAK",
        "description":"Briefly becomes harder to see. The effect ends when Phantom attacks.",
        "cooldown":"Long cooldown",
        "color":Color("#8b7cff")
    },
    {
        "id":"blaze",
        "name":"BLAZE",
        "role":"ASSAULT",
        "power":"EMBER BURST",
        "description":"Releases a short-range energy burst that pressures nearby opponents.",
        "cooldown":"Medium cooldown",
        "color":Color("#ff875e")
    },
    {
        "id":"viper",
        "name":"VIPER",
        "role":"SCOUT",
        "power":"OVERDRIVE",
        "description":"Gets a short movement-speed boost to reposition or escape danger.",
        "cooldown":"Medium cooldown",
        "color":Color("#80d6a0")
    },
    {
        "id":"titan",
        "name":"TITAN",
        "role":"DEFENDER",
        "power":"BARRIER",
        "description":"Deploys a temporary forward-facing shield that blocks incoming fire.",
        "cooldown":"Long cooldown",
        "color":Color("#7bc4e8")
    },
    {
        "id":"shadow",
        "name":"SHADOW",
        "role":"TRACKER",
        "power":"ECHO PULSE",
        "description":"Sends out a pulse that briefly reveals nearby enemy movement.",
        "cooldown":"Long cooldown",
        "color":Color("#c0a0e8")
    },
    {
        "id":"storm",
        "name":"STORM",
        "role":"DISRUPTOR",
        "power":"STATIC WAVE",
        "description":"Emits an electric shockwave that briefly disrupts nearby opponents.",
        "cooldown":"Long cooldown",
        "color":Color("#f1d36f")
    }
]
