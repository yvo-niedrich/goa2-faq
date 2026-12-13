<script setup lang="ts">
import { ref } from 'vue';

import { useViewport } from '@/viewport';
import CollapsibleSection from '@/components/CollapsibleSection.vue';
import HeroCard from '@/components/HeroCard.vue';
import CardSelectPopup from '@/components/popups/CardSelectPopup.vue';

defineProps<{ cards: HandCard[], ultimate?: Card }>();
// Only matters on narrow screens, where one card is shown at a time.
const focus = defineModel<number>('focus', { default: 0 });

// Matches the CSS breakpoint where the hand switches to tabs.
const { isMobile } = useViewport();

const choice = ref<null | { cards: Card[], select: HandCard['modify'], title: string, from: string }>(null);

function setNewCard(cards: Card[], select: HandCard['modify'], title: string, from: Card) {
    if (cards.length === 0) return;
    if (cards.length === 1) return select(cards[0]);

    choice.value = { cards, select, title, from: from.name };
}
</script>

<template>
    <div class="hand">
        <CardSelectPopup v-if="choice?.cards" :cards="choice.cards" :select="choice.select" :title="choice.title"
            :from="choice.from" :close="() => choice = null" />

        <div class="hand-tabs" role="tablist">
            <button v-for="(card, index) in cards" :key="index" type="button" role="tab" class="hand-tab"
                :class="[`color-${card.data.color}`, { active: index === focus }]" :aria-selected="index === focus"
                :aria-label="card.data.name" :title="card.data.name" @click="focus = index">
                {{ card.data.tier }}
            </button>
        </div>

        <div class="hand-cards">
            <div v-for="(card, index) in cards" :key="index" class="hand-slot" role="tabpanel"
                :class="{ 'is-focused': index === focus }">

                <HeroCard class="card" :card="card.data" />

                <div v-if="card.upgrades.length || card.downgrades.length" class="card-controls">
                    <button type="button" class="card-modification downgrade"
                        :disabled="card.downgrades.length === 0"
                        :title="$t('app.card.downgrade')" :aria-label="`${$t('app.card.downgrade')}: ${card.data.name}`"
                        @click="() => setNewCard(card.downgrades, card.modify, $t('app.card.downgrade'), card.data)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="5 7 12 12" fill="none">
                            <path d="M6 8L12 14L18 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M6 12L12 18L18 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                    <button type="button" class="card-modification upgrade"
                        :disabled="card.upgrades.length === 0"
                        :title="$t('app.card.upgrade')" :aria-label="`${$t('app.card.upgrade')}: ${card.data.name}`"
                        @click="() => setNewCard(card.upgrades, card.modify, $t('app.card.upgrade'), card.data)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="12" viewBox="5 5 12 12" fill="none">
                            <path d="M6 16L12 10L18 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                            <path d="M6 12L12 6L18 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Not held in hand: a passive unlocked late in the game, so it sits below the hand. -->
            <div v-if="ultimate" class="ultimate-slot">
                <!-- on phones the full card would push the spellbook far down -->
                <CollapsibleSection v-if="isMobile" class="ultimate-collapsible"
                    :title="`${$t('app.card-type.ultimate')}: ${ultimate.name}`">
                    <HeroCard class="card" :card="ultimate" />
                </CollapsibleSection>
                <HeroCard v-else class="card" :card="ultimate" />
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.hand {
    width: 100%;
    max-width: 1800px;
    margin: 0 auto;
    padding: .5rem 1rem;
}

/* Gold and silver centred above red, green and blue: each card spans two of six half-columns. */
.hand-cards {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 170px));
    justify-content: center;
    gap: .5rem;
}

.hand-slot {
    position: relative;
    display: flex;
    flex-direction: column;
    grid-column: span 2;
    /* room for the controls hanging off the card's bottom edge */
    padding-bottom: .9rem;

    &:first-child {
        grid-column: 2 / span 2;
    }
}

.ultimate-slot {
    display: flex;
    grid-column: 3 / span 2;
    margin-top: 1rem;
}

.card {
    flex: auto;
    min-width: 0;
    margin: 0;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.65);
}

/* a deeper footer, so the controls sit in the card's frame below the rules text */
.hand-slot .card {
    padding-bottom: 1.6rem;
}

.ultimate-collapsible {
    flex: auto;
}

.hand-tabs {
    display: none;
}

/* Narrow screens show one card at a time, picked by a coloured tab: one tap instead of swiping. */
@media (max-width: 767px) {
    .hand-tabs {
        display: flex;
        gap: .5rem;
        margin: .25rem 0 .5rem 0;
    }

    .hand-cards {
        grid-template-columns: minmax(0, 480px);
    }

    .hand-slot,
    .ultimate-slot {
        grid-column: auto !important;
    }

    .hand-slot:not(.is-focused) {
        display: none;
    }
}

.hand-tab {
    flex: 1;
    height: 2.25em;
    border-radius: .35em;
    border: 1px solid var(--color-border);
    opacity: .55;
    cursor: pointer;
    font-weight: bold;
    color: var(--color-heading-dark);
    transition: all .2s ease-in-out;

    &.active {
        opacity: 1;
        border-color: #000;
        box-shadow:
            0 0 0 1px var(--color-border-highlight),
            0 2px 6px rgba(0, 0, 0, .7);
        transform: translateY(-1px);
    }

    &.color-y {
        background-color: var(--color-card-y-primary);
    }

    &.color-s {
        background-color: var(--color-card-s-primary);
    }

    &.color-r {
        background-color: var(--color-card-r-primary);
    }

    &.color-g {
        background-color: var(--color-card-g-primary);
    }

    &.color-b {
        background-color: var(--color-card-b-primary);
    }
}

/* One small pill on the card's bottom edge, in the same place on every card. */
.card-controls {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    border: 1px solid #000;
    border-radius: .75rem;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(0, 0, 0, .6);
}

.card-modification {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 1.75rem;
    padding: 0;
    border: 0;
    cursor: pointer;
    color: var(--color-text);
    background: rgb(var(--color-background-highlight-rgb));
    transition: background .2s ease-out;

    & + & {
        border-left: 1px solid #000;
    }

    &:hover:not(:disabled) {
        background: rgba(var(--color-background-highlight-rgb), .6);
        color: #fff;
    }

    &:disabled {
        opacity: .35;
        cursor: default;
    }
}
</style>
