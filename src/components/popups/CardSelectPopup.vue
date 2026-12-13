<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import HeroCard from '../HeroCard.vue';

const props = defineProps<{
    cards: Card[],
    /** What the choice is for, e.g. "Upgrade" */
    title: string,
    /** The card being replaced */
    from: string,
    select: (card: Card) => boolean | null | void
    close: () => boolean | null | void
}>()

// Opened only when mounted, so the enter transition plays.
const isOpen = ref(false);
const popupRef = ref<HTMLElement | null>(null);
const lastFocused = document.activeElement as HTMLElement | null;

function choice(c: Card) {
    props.select(c);
    props.close();
}

function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
        event.stopPropagation();
        props.close();
    }
}

onMounted(async () => {
    isOpen.value = true;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeydown);
    await nextTick();
    popupRef.value?.focus();
});

onBeforeUnmount(() => {
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown);
    lastFocused?.focus?.();
});
</script>

<template>
    <Teleport to="body">
        <Transition name="card-select" appear>
            <div v-if="isOpen" class="card-select-overlay" @click.self="close">
                <div ref="popupRef" class="card-select-popup" role="dialog" aria-modal="true"
                    :aria-label="`${title}: ${from}`" tabindex="-1">
                    <button class="close-btn" @click="close" :aria-label="$t('app.button.close')"
                        :title="$t('app.button.close')">×</button>

                    <div class="card-select-header">
                        <span class="card-select-eyebrow">{{ title }}</span>
                        <span class="card-select-from">{{ from }}</span>
                    </div>

                    <div class="card-select-scroll">
                        <div class="card-select-options">
                            <div v-for="card in cards" :key="card.id" class="card-select-record">
                                <HeroCard :card="card" />
                                <button type="button" class="card-select-button" @click="() => choice(card)"
                                    :aria-label="`${$t('app.button.select')}: ${card.name}`">
                                    {{ $t('app.button.select') }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style lang="scss" scoped>
.card-select-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 900;
}

/* Same frame as the FAQ popup */
.card-select-popup {
    background: linear-gradient(0deg, var(--color-background-mute) 30%, var(--color-background) 90%);
    margin: 0 1.5em 0 1.15em;
    border-radius: 1em;
    border: 1px solid var(--color-border-hover);

    box-shadow:
        inset 2px 2px 5px #000,
        inset -2px -2px 5px #000,
        2px 2px 10px 1px #000,
        -2px -2px 10px 1px #000;

    padding: 1em 1.25em;
    max-width: 800px;
    width: 92%;
    max-height: 90vh;
    position: relative;
    display: flex;
    flex-direction: column;

    &:focus {
        outline: none;
    }

    @media (max-width: 520px) {
        font-size: .9em;
        width: 95%;
        padding: 1em .75em;
    }

    .close-btn {
        position: absolute;
        top: -0.65em;
        right: -0.65em;

        transition: .5s ease-out;
        cursor: pointer;

        outline: 0;
        border: 1px solid var(--color-border-hover);
        background-color: var(--color-background-soft);
        color: var(--color-text-muted);
        text-shadow: 0 0 1px #000000;

        font-weight: bold;
        font-size: 1.8em;
        /* a wide pill: an easier target than the old square-ish badge */
        padding: 0.05em 0.7em 0.15em 0.7em;
        border-radius: 1em;
        box-shadow: 0 0 8px #000000;
        z-index: 1;
        line-height: 1em;

        &:hover {
            color: var(--color-text);
            background-color: var(--color-background-mute);
            border: 1px solid var(--color-border-highlight);
        }
    }
}

.card-select-header {
    flex: none;
    display: flex;
    flex-direction: column;
    gap: .1em;
    padding: 0 2em .6em 0;
    margin-bottom: .8em;
    border-bottom: 1px solid var(--color-border-shadow);

    .card-select-eyebrow {
        font-size: .8em;
        letter-spacing: .08em;
        text-transform: uppercase;
        color: var(--color-text-muted);
        line-height: 1.2;
    }

    .card-select-from {
        font-family: 'ModestoPoster', serif;
        font-size: 1.5em;
        line-height: 1.2;
        color: var(--color-heading-bright);
    }
}

.card-select-scroll {
    overflow-y: auto;
    overscroll-behavior: contain;
    flex: 1;
    scrollbar-width: thin;
    scrollbar-color: var(--color-border) transparent;
}

/* The options side by side where they fit, so branches can be compared at a glance. */
.card-select-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(275px, 100%), 1fr));
    gap: 1em;
}

.card-select-record {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: .75em;

    .hero-card-wrapper {
        flex: auto;
        width: 100%;
        min-width: 0;
        margin: .5em 0 0 0;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.65);
    }
}

.card-select-button {
    padding: .4em 2.5em;
    color: var(--color-text);
    background: var(--color-background-mute);
    border: 1px solid var(--color-border);
    border-radius: 2em;
    font-size: 1rem;
    cursor: pointer;
    transition: border-color .2s ease-out, color .2s ease-out;

    &:hover {
        color: var(--color-heading-bright);
        border-color: var(--color-border-hover);
    }

    &:active {
        transform: scale(0.97);
    }
}

.card-select-enter-active,
.card-select-leave-active {
    transition: opacity .18s ease-out;

    .card-select-popup {
        transition: transform .18s ease-out;
    }
}

.card-select-enter-from,
.card-select-leave-to {
    opacity: 0;

    .card-select-popup {
        transform: translateY(1.5em) scale(.97);
    }
}
</style>
