/// <reference types="vite/client" />

declare interface CardFaqMap {
    [cardId: string]: string[];
}

declare interface TranslationMap {
    [key: string]: string;
}

declare interface CardAttributes {
    movement?: number;
    defense?: number;
    attack?: number | string;
    range?: number | string;
    radius?: number;
}

declare type ActionType = 'attack' | 'movement' | 'ultimate' | 'skill' | 'defense';

declare interface CardType {
    basic: boolean;
    ranged: boolean;
    type: ActionType[];
}

declare interface Card {
    id: string;
    name: string;
    color: 'y' | 'g' | 'b' | 'r' | 'u' | 's';
    tier?: 'I' | 'II' | 'III' | 'IV' | 'H';
    type: CardType;
    alternative?: boolean;
    text: string;
}

declare interface HandCard {
    data: Card;
    upgrades: Card[];
    downgrades: Card[];
    modify: (card: Card) => boolean | void;
}

declare interface SpellbookCard extends Card {
    school:
        | 'cantrip'
        | 'evocation'
        | 'necromancy'
        | 'abjuration'
        | 'conjuration'
        | 'enchantment'
        | 'transmutation'
        | 'wish';
}

/** One printing of a hero. `id` identifies the printing, `hero` the hero across printings. */
declare interface Hero {
    id: string;
    hero: string;
    edition: '1ed' | '2ed';
    name: string;
    class: string;
    icon: string;
    complexity: number;
    expansion: 'Core' | 'Devoted' | 'Defiant' | 'Wayward' | 'Renowned' | 'Arcane';
    stats: {
        attack: number | [number, number];
        defense: number | [number, number];
        initiative: number | [number, number];
        movement: number | [number, number];
        // 1st printing only
        initiator?: number;
        pusher?: number;
        brawler?: number;
        support?: number;
    };
    cards: Card[];
    spellbook?: SpellbookCard[];
    hasLore?: boolean;
    hasAdvice?: boolean;
}

declare interface HeroRecord {
    name: string;
    cards: Card[];
}

declare interface FaqRecord {
    q: string;
    a: string;
    ref: string[];
}

declare module 'virtual:pwa-register/vue' {
    export interface RegisterSWOptions {
        immediate?: boolean;
        onNeedRefresh?: () => void;
        onOfflineReady?: () => void;
        onRegisteredSW?: (url: string, registration: ServiceWorkerRegistration | undefined) => void;
        onRegisterError?: (error: unknown) => void;
    }

    export function useRegisterSW(options?: RegisterSWOptions): {
        updateServiceWorker: (reloadPage?: boolean) => Promise<void>;
    };
}
