export enum Expansion {
    Core = 'Core',
    Core1st = 'Core 1st',
    Devoted = 'Devoted',
    Devoted1st = 'Devoted 1st',
    Defiant = 'Defiant',
    Defiant1st = 'Defiant 1st',
    Wayward = 'Wayward',
    Renowned = 'Renowned',
    Renowned1st = 'Renowned 1st',
    Arcane = 'Arcane',
}

// 1st printing expansions are modelled as their own entries so that both printings can
// be offered side by side without touching the data model.
export const expansions = [
    Expansion.Core,
    Expansion.Devoted,
    Expansion.Defiant,
    Expansion.Wayward,
    Expansion.Renowned,
    Expansion.Arcane,
    Expansion.Core1st,
    Expansion.Devoted1st,
    Expansion.Defiant1st,
    Expansion.Renowned1st,
];

/**
 * Resolves an expansion as written in the hero data (build/data/heroes.json). Accepts the
 * canonical display value ("Core", "Core 1st") and, for the 1st printing expansions, the
 * `1ed` spelling with any separator ("core-1ed", "core_1ed", "core 1ed").
 */
export function toExpansion(e: string): Expansion {
    const key = e
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, ' ');

    // Exact matches come first so that "core" keeps resolving to Core instead of Core1st.
    for (const expansion of expansions) {
        if (key === expansion.toLowerCase()) {
            return expansion;
        }
    }

    const edSuffix = ' 1st';
    for (const expansion of expansions) {
        const value = expansion.toLowerCase();
        if (value.endsWith(edSuffix) && key === `${value.slice(0, -edSuffix.length)} 1ed`) {
            return expansion;
        }
    }

    throw new Error('Invalid Expansion: ' + e);
}
