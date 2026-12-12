import { useStorage } from '@vueuse/core';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { defaultEdition, Edition, parseEdition } from '@/types/Edition';
import { resolve } from '@/data/heroes';

export const useAppStore = defineStore('app', () => {
    const filteredExpansions = useStorage<string[]>('goa2-faq.app.filter.exp', []);
    const selectionLayout = useStorage<'box' | 'complexity' | 'name'>('goa2-faq.app.layout', 'box');
    const preferredEdition = useStorage<Edition>('goa2-faq.app.edition', defaultEdition);
    // Only printings the user explicitly picked for a hero, by hero ID.
    const heroEditions = useStorage<Record<string, Edition>>('goa2-faq.app.edition.hero', {});
    const currentFaqCardId = ref<string | null>(null);
    const currentFaqCardName = ref<string | null>(null);

    function showFaq(cardId: string, cardName?: string) {
        currentFaqCardId.value = cardId;
        currentFaqCardName.value = cardName ?? null;
    }

    function closeFaq() {
        currentFaqCardId.value = null;
        currentFaqCardName.value = null;
    }

    // The stored value may be stale or hand-edited; this is the printing actually in effect.
    const effectiveEdition = computed(() => parseEdition(preferredEdition.value) ?? defaultEdition);

    /** The printing of a hero to show, following the user's per-hero choice and preference. */
    function heroFor(heroId: string): Hero | null {
        return resolve(heroId, effectiveEdition.value, parseEdition(heroEditions.value[heroId]));
    }

    /** Remembers a printing for a hero; picking the one shown anyway clears the choice. */
    function chooseEdition(heroId: string, edition: Edition) {
        const choices = { ...heroEditions.value };
        if (resolve(heroId, effectiveEdition.value)?.edition === edition) {
            delete choices[heroId];
        } else {
            choices[heroId] = edition;
        }
        heroEditions.value = choices;
    }

    function resetHeroEditions() {
        heroEditions.value = {};
    }

    return {
        filteredExpansions,
        preferredEdition,
        effectiveEdition,
        heroEditions,
        heroFor,
        chooseEdition,
        resetHeroEditions,
        selectionLayout,
        currentFaqCardId,
        currentFaqCardName,
        $showFaq: showFaq,
        $closeFaq: closeFaq,
    };
});
