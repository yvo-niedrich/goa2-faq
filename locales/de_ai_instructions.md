# Translation Instructions for Guards of Atlantis 2 (EN → DE)

## Source and Target Language

- **Source Language**: English
- **Target Language**: German (`de-DE`)

---

## General Rules

- Translate **precisely and formally**.
- **Do not rephrase** or simplify.
- Preserve all **Markdown formatting**, including:
  - `**bold**`
  - _italics_
  - `\n` for line breaks
  - ::icon:: for in-line icons

---

## In-Game Terminology

### Core Game Mechanics

| English Term    | German Translation            | Notes                                         |
| --------------- | ----------------------------- | --------------------------------------------- |
| Hero            | Held / Helden                 | Use singular/plural appropriately             |
| Minion          | Minion / Minions              | Do **not** translate — keep in English        |
| Unit            | Einheit / Einheiten           | Translate normally                            |
| Adjacent        | **benachbart**                | Always use "benachbart", not "anliegend"      |
| Target (verb)   | **visieren** / **anvisieren** | Use forms like "visiere ... an"               |
| Turn            | **Zug**                       | 1 Runde = 4 Züge                              |
| Round           | **Runde**                     | Distinguish from "Zug"                        |
| Move (verb)     | bewegen                       | "bewege dich", "bewegt sich"                  |
| Movement (noun) | Bewegung                      | The stat or action type                       |
| Push            | **stoßen**                    | NEVER "schieben" or "drücken"                 |
| Push (lane)     | **Lane-Push** / **pushen**    | MOBA term, NEVER "vorschieben" or "stoßen"    |
| Fizzle          | verpuffen                     | Abilities that can be executed only partially |
| Fast Travel     | Schnellreise                  | Alternative movement                          |
| Skill           | Fertigkeit                    | Action type, in detail unique to a hero       |
| Basic Skill     | Basisfertigkeit               | Not separated by dash                         |

### Board & Positioning

| English Term  | German Translation | Notes                                |
| ------------- | ------------------ | ------------------------------------ |
| Space         | Feld / Felder      | Board position (singular/plural)     |
| Straight line | gerade Linie       | Use "in gerader Linie" (dative case) |
| Radius        | Radius             | Always capitalize                    |
| Range         | Reichweite         | Attack/ability reach                 |
| Empty         | leer               | "leerer Spawnpunkt", "leeres Feld"   |
| spawn point   | Spawnpunkt         | Location for minions to appear       |
| Battle zone   | Kampfzone          | Specific board area                  |
| Zone          | Zone               | General area term                    |
| Terrain       | Gelände            | Printed board features               |
| Obstacle      | Hindernis          | Any piece blocking movement          |
| Ignoring      | ignorieren         | "unter Ignorieren von Hindernissen"  |

### Card Actions & States

| English Term   | German Translation | Notes                                       |
| -------------- | ------------------ | ------------------------------------------- |
| Discard (verb) | **abwerfen**       | NEVER "ablegen" — always "abwerfen"         |
| Retrieve       | **zurückholen**    | NEVER "zurücknehmen" — always "zurückholen" |
| Place          | platzieren         | Teleport-like positioning                   |
| Swap           | tauschen           | Exchange positions                          |
| Remove         | entfernen          | Different from "defeat"                     |
| Resolved       | aufgelöst          | Card played but still active                |
| In play        | im Spiel           | Currently active                            |
| In the discard | im Ablagestapel    | Discard pile location                       |
| Face-up        | offen              | Card orientation                            |
| Face-down      | verdeckt           | Card orientation                            |
| Ultimate       | Ultimate           | Card Type (the strongest upgrade)           |

### Combat & Effects

| English Term   | German Translation   | Notes                               |
| -------------- | -------------------- | ----------------------------------- |
| Defeated       | besiegt              | Heroes/minions eliminated in combat |
| Attack (noun)  | Angriff              | The stat or action type             |
| Primary action | Primäraktion         | Card structure term                 |
| Perform        | ausführen            | "eine Aktion ausführen"             |
| Ranged         | Fernkampf            | Attack or minion type               |
| Melee          | Nahkampf             | Attack or minion type               |
| Heavy minion   | schwerer Minion      | Special minion type                 |
| Immune         | immun                | Status protection                   |
| Enraged        | wütend               | Ursafar-specific mechanic           |
| Active         | aktiv                | Effect state                        |
| Block          | blockieren / blocken | Defense action                      |

### Game Pieces & Markers

| English Term | German Translation | Notes                |
| ------------ | ------------------ | -------------------- |
| Token        | Token              | Do **not** translate |
| Marker       | Marker             | Bounty, Poison, etc. |
| Coin(s)      | Münze / Münzen     | Game currency        |

### Conditional & Choice Terminology

| English Term   | German Translation     | Notes               |
| -------------- | ---------------------- | ------------------- |
| Choose one     | Wähle eins             | Modal effects       |
| Choose up to X | Wähle bis zu X         | Multiple choices    |
| If you do      | falls du das tust      | Conditional trigger |
| May repeat     | darf wiederholt werden | Can repeat action   |
| Count as       | zählen als             | Common construction |

### Timing Indicators

| English Term | German Translation | Notes              |
| ------------ | ------------------ | ------------------ |
| This turn    | Dieser Zug         | Current turn       |
| Next turn    | Nächster Zug       | Following turn     |
| This round   | Diese Runde        | Current round      |
| End of turn  | Zugende            | Turn ending phase  |
| Before       | vor                | "vor dem Angriff"  |
| After        | nach               | "nach dem Angriff" |
| Each time    | Jedes Mal          | Repeated trigger   |

---

## Special Instructions

### Critical Translation Rules (NEVER Deviate)

- Always translate **"discard"** (verb) as:
  `abwerfen` (NEVER "ablegen" unless it means "lay down" in a non-game context).

- Always translate **"retrieve"** as:
  `zurückholen` (NEVER "zurücknehmen").

- Always translate **"target"** as:
  `visiere [X] an` or a grammatically fitting conjugation (e.g., _wird anvisiert_).

- Always translate **"adjacent"** as:
  `benachbart` (NEVER "anliegend").

- Always translate **"push"** (a hero pushing a unit) as:
  `stoßen` (NEVER "schieben" or "drücken").

- Translate the **lane push** (the lane moving after minion battle: "the lane pushes",
  "pushing the lane", "lose the push") with the English loanword German MOBA players use:
  `Lane-Push` / `Push` (der) and `pushen` (e.g., _die Lane wird gepusht_, _beim Pushen der Lane_).
  NEVER "vorschieben" or "stoßen", which would confuse it with the hero action.

### Important Distinctions

- Distinguish clearly:

  - **Turn** = **Zug**
  - **Round** = **Runde**

- Card actions vs. effects:

  - **Defeated** = **besiegt** (combat result)
  - **Remove** = **entfernen** (take off board)

- Movement types:
  - **Move** = **bewegen** (normal movement)
  - **Place** = **platzieren** (teleport-like)
  - **Push** = **stoßen** (forced movement)
  - **Lane push** = **Lane-Push** / **pushen** (the lane advancing, not a movement type)
  - **Swap** = **tauschen** (exchange positions)

### Terms NEVER to Translate

- Keep all **hero names in English** (never translate):

  > Arien, Brogan, Tigerclaw, Wasp, Sabina, Xargatha, Dodger, Rowenna, Garrus, Bain, Whisper,
  > Misa, Ursafar, Silverarrow, Mrak, Cutter, Trinkets, Tali, Swift, Wuk, Hanu, Brynn,
  > Mortimer, Snorri, Razzle, Gydion, NebKher, Ignatia, Takahide, Emmitt

- Do not translate **"Minion"** – always leave as "Minion" or "Minions".

- Do not translate **"Token"** – always leave as "Token" or "Tokens".

### Formatting Requirements

- Maintain layout cues:
  - Bullet points
  - Lists
  - _Italic explanations_ and **bold timing indicators**

---

## FAQ Translation Notes

- Translate questions and answers **accurately**, preserving rules clarity.
- Use consistent terms for rules and mechanics.
- Prefer “verpufft” for describing an effect that **“fizzles”**.
- Respect game board terms like:
  - “battle zone” → “Kampfzone”
  - “spawn point” → “Spawnpunkt”
- Avoid paraphrasing: reflect original **timing**, **intent**, and **structure** precisely.

---

## Formatting Preservation

Make sure to preserve:

- `**This turn:**`, `**Next turn:**`, etc. → translate as `**Dieser Zug:**`, `**Nächster Zug:**`
- Bullet points: `-`, `*`, `•` stay as-is
- Parenthetical notes remain in parentheses

---

## Examples

**English**:  
`Target a unit adjacent to you. After the attack: You may move 1 space. Then push an enemy hero 1 space.`

**German**:  
`Visiere eine Einheit benachbart zu dir an. Nach dem Angriff: Du darfst dich 1 Feld bewegen. Dann stoße einen feindlichen Helden 1 Feld.`

---

## Style Conventions in `de.json`

- **Address the reader informally** with `du` / `dein` (e.g. "Visiere eine Einheit benachbart zu **dir** an"). Never use `Sie`.
- **Quotation marks**: use German quotes `„…“` (opening `„`, closing `“`) — never `"…"` or `“…”`, even when the English source uses them.
- **Card names stay in English.** The app has no translation keys for card names, so a card referenced in a FAQ is displayed in English: write „Runetrap“, „Oath of Fortitude“, „Energy Drain“.
- Before translating a FAQ, check whether `{hero}.advice` or a related entry already phrases the same rule in German, and reuse that wording for consistency.
