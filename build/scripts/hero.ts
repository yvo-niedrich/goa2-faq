/* eslint-disable  @typescript-eslint/no-explicit-any */
import { Edition, editions, toEdition, variantId } from '../../src/types/Edition';
import { toExpansion } from '../../src/types/Expansion';
import { default as heroes } from '../data/heroes.json';
import { default as classes } from '../data/classes.json';
import { loadCards } from './cards';

import '../../env.d.ts';

interface PrintingRaw {
    /** Key into build/data/classes.json */
    class: string;
    complexity: number;
    roles?: string[];
    stats: Record<string, unknown>;
    cards?: string;
    spellbook?: string;
    lore?: string;
    advice?: string;
}

interface HeroRaw {
    id: string;
    name: string;
    icon: string;
    expansion: string;
    printings: Record<string, PrintingRaw>;
}

// Printings in the order they were added to the app. Heroes (and with them the generated
// translation keys) are emitted printing by printing, so a new printing only appends to en.json.
const buildOrder = [Edition.Second, Edition.First];
if (editions.some((e) => !buildOrder.includes(e))) {
    throw new Error('Every printing needs a place in buildOrder (build/scripts/hero.ts)');
}

export function load(filterFn: (h: Hero) => boolean = () => true) {
    const h: Hero[] = [];
    const ids = new Set<string>();

    for (const r of heroes as HeroRaw[]) {
        if (!r.printings || Object.keys(r.printings).length === 0) {
            throw new Error(`Hero without printings: ${r.id}`);
        }
        for (const key of Object.keys(r.printings)) {
            if (toEdition(key) !== key) {
                throw new Error(
                    `Invalid printing "${key}" for hero ${r.id}, expected "${toEdition(key)}"`,
                );
            }
        }
        toExpansion(r.expansion);
        for (const [edition, p] of Object.entries(r.printings)) {
            if (!(p.class in classes)) {
                throw new Error(
                    `Unknown class "${p.class}" for hero ${r.id} (${edition}), add it to classes.json`,
                );
            }
        }
    }

    for (const edition of buildOrder) {
        for (const r of heroes as HeroRaw[]) {
            const p = r.printings[edition];
            if (!p) continue;

            const expansion = toExpansion(r.expansion);
            const id = variantId(r.id, edition);
            const advice = typeof p.advice === 'string' ? p.advice : null;
            const lore = typeof p.lore === 'string' ? p.lore : null;

            if (ids.has(id)) {
                throw new Error(`Hero ID not unique: ${id}`);
            }
            ids.add(id);

            const hero: Hero = {
                id,
                hero: r.id,
                edition,
                name: r.name,
                class: p.class,
                icon: r.icon,
                complexity: p.complexity,
                expansion,
                stats: p.stats as any,
                cards: typeof p.cards === 'string' ? loadCards(p.cards) : [],
                hasLore: !!lore,
                hasAdvice: !!advice,
                ...(p.spellbook && p.spellbook.length
                    ? { spellbook: loadCards(p.spellbook) as unknown as SpellbookCard[] }
                    : {}),
            };

            if (filterFn(hero)) {
                hero.class = `class.${p.class}`;
                translationCache[hero.class] = (classes as Record<string, string>)[p.class];

                if (advice) translationCache[`${hero.id}.advice`] = advice;
                if (lore) translationCache[`${hero.id}.lore`] = lore;

                h.push(hero);
            } else {
                console.log(`Hero Skipped: ${hero.name} / ${hero.id}`);
            }
        }
    }

    return h;
}

const translationCache: TranslationMap = {};

export function translationMap(): TranslationMap {
    return translationCache;
}
