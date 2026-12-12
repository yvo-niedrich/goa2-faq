import { Edition, editions } from '@/types/Edition';
import { Expansion, expansions as allExpansions } from '@/types/Expansion';
import { default as inferredHeroes } from './heroes.generated.json';

export const heroes: { [id: string]: Hero } = inferredHeroes as never;
export const heroIds = Object.keys(heroes);

const baseUrl = import.meta.env.BASE_URL;
if (baseUrl) {
    heroIds.forEach((key) => {
        heroes[key].icon = baseUrl + heroes[key].icon.replace(/^\/*/g, '');
    });
}

export const expansions = allExpansions.filter(
    (e) => !!Object.values(heroes).find((h) => h.expansion === e),
);

function getExpansionIndex(v: string | Expansion): number {
    return expansions.indexOf(v as Expansion);
}

export function sortExpansion(a: string | Expansion, b: string | Expansion): number {
    return getExpansionIndex(a) - getExpansionIndex(b);
}

/** Every printing of every hero, by hero ID. */
export const printings: { [heroId: string]: Partial<Record<Edition, Hero>> } = {};
Object.values(heroes).forEach((h) => {
    (printings[h.hero] ??= {})[h.edition as Edition] = h;
});

/** Hero IDs (not printing IDs), one per hero. */
export const uniqueHeroIds = Object.keys(printings);

/** The printings a hero was published in, oldest first. */
export function editionsOf(heroId: string): Edition[] {
    const p = printings[heroId] ?? {};
    return editions.filter((e) => !!p[e]);
}

/**
 * The printing to show for a hero: the user's choice for this hero, otherwise their preferred
 * printing, otherwise the newest printing the hero was published in.
 */
export function resolve(heroId: string, preferred: Edition, chosen?: Edition | null): Hero | null {
    const p = printings[heroId];
    if (!p) return null;
    if (chosen && p[chosen]) return p[chosen];
    if (p[preferred]) return p[preferred];
    const available = editionsOf(heroId);
    return p[available[available.length - 1]];
}

export const get = (id: string): Hero => {
    let h;
    if ((h = heroes[id])) {
        return h;
    }
    throw new Error('Hero not found: ' + id);
};

// Helper function to filter heroes by expansions
export const filterHeroesByExpansions = (
    selectedExpansions: string | string[] | Expansion[],
): Hero[] => {
    if (selectedExpansions.length === 0) {
        return Object.values(heroes);
    }

    if (typeof selectedExpansions === 'string') {
        selectedExpansions = [selectedExpansions];
    }

    /* eslint-disable  @typescript-eslint/no-explicit-any */
    return Object.values(heroes).filter((hero) =>
        selectedExpansions.includes(hero.expansion as any),
    );
};

export function sortByExpansion(a: Hero, b: Hero) {
    return sortExpansion(a.expansion, b.expansion);
}

export function sortByComplexity(a: Hero, b: Hero) {
    if (a.complexity === b.complexity) return 0;
    return a.complexity > b.complexity ? 1 : -1;
}

export function sortByName(a: Hero, b: Hero) {
    if (a.name === b.name) return 0;
    return a.name > b.name ? 1 : -1;
}
