/**
 * A printing of the game. Each hero lists the printings it was published in; a hero's
 * expansion (box) does not change between printings.
 */
export enum Edition {
    First = '1ed',
    Second = '2ed',
}

/** All printings, oldest first. */
export const editions = [Edition.First, Edition.Second];

export const defaultEdition = Edition.Second;

export function toEdition(e: string): Edition {
    switch (e.toLowerCase()) {
        case '1ed':
            return Edition.First;
        case '2ed':
            return Edition.Second;
        default:
            throw new Error('Invalid Edition: ' + e);
    }
}

/** Like `toEdition`, but returns `null` for unknown input (e.g. URL parameters). */
export function parseEdition(e: unknown): Edition | null {
    return typeof e === 'string' && (editions as string[]).includes(e.toLowerCase())
        ? (e.toLowerCase() as Edition)
        : null;
}

// The 2nd printing was the first one supported, so its IDs carry no suffix.
const variantSuffix: Record<Edition, string> = {
    [Edition.First]: '1ed',
    [Edition.Second]: '',
};

/** The ID of a hero's printing, which also prefixes its card and FAQ IDs (`ari1ed`, `ari`). */
export function variantId(heroId: string, edition: Edition): string {
    return heroId + variantSuffix[edition];
}
