# Add missing Hero Data

To add any of the missing heroes, their card need to be added to the database. The list of
cards for a hero follow the same layout (as an example have a a look at [Arien's](../build/data/cards/2ed/arien.json) cards):

```ts
type CardJSON = {
    id: string; // all lowercase: %hero-shortcode%-%color%-%tier%-%name_NonAlphaNumToDash%
    name: string;
    color: 'gold' | 'silver' | 'red' | 'blue' | 'green' | 'ultimate' | 'black' | 'purple';
    tier: 'I' | 'II' | 'III' | 'IV' | 'H' | null; 
    type: string; // (Basic) Skill / Attack (Ranged)
    text: string; // simple markdown support (italics, bold, newlines, ...)
}[];
```

## Hero entry and printings

Every hero has a single entry in [heroes.json](../build/data/heroes.json). The hero's name, icon
and expansion (box) are shared by all printings; everything printed on the hero's cards lives in
one entry per printing (`1ed`, `2ed`) under `printings`:

```json
{
    "id": "ari",
    "name": "Arien",
    "icon": "/hero/arien.png",
    "expansion": "core",
    "printings": {
        "1ed": { "class": "tidemaster", "complexity": 1, "stats": {}, "cards": "cards/1ed/arien.json" },
        "2ed": { "class": "tidemaster", "complexity": 1, "stats": {}, "cards": "cards/2ed/arien.json" }
    }
}
```

`class` is a key into [classes.json](../build/data/classes.json), which holds each class's English
text once (`"tidemaster": "The Tidemaster"`). Printings or heroes with the same class share the key,
so it is translated once (as `class.tidemaster`). Add a new class there before referencing it.

A hero only lists the printings it was published in. A reprint of a hero (e.g. in a later
printing) is added as another entry under `printings`; its expansion stays the same.

Each printing has its own ID, which prefixes its card and FAQ IDs: the 2nd printing uses the
hero's ID (`ari`, `ari-gold-…`), the 1st printing appends `1ed` (`ari1ed`, `ari1ed-gold`). Cards
and FAQs are stored per printing, in `cards/{1ed,2ed}/` and `faqs/{1ed,2ed}/`.

If you want to contribute please propose a Pull Request or provide the necessary hero information as
a [Github Issue](https://github.com/yvo-niedrich/goa2-faq/issues/new?title=New%20Hero%3A%20%3CNAME%3E&labels=%22help%20wanted%22).