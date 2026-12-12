<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/stores/app';
import { editions } from '@/types/Edition';

const store = useAppStore();
const { preferredEdition, effectiveEdition, heroEditions } = storeToRefs(store);
const chosenCount = computed(() => Object.keys(heroEditions.value).length);
</script>

<template>
    <div class="edition-preference">
        <h3>{{ $t('app.settings.edition') }}</h3>
        <div class="edition-options" role="radiogroup" :aria-label="$t('app.settings.edition')">
            <label v-for="edition in editions" :key="edition" :class="{ active: effectiveEdition === edition }">
                <input type="radio" name="preferred-edition" :value="edition"
                    :checked="effectiveEdition === edition" @change="preferredEdition = edition" />
                {{ $t(`app.edition.${edition}`) }}
            </label>
        </div>
        <p class="edition-hint">{{ $t('app.settings.edition.hint') }}</p>
        <button v-if="chosenCount > 0" type="button" class="edition-reset" @click="store.resetHeroEditions">
            {{ $t('app.settings.edition.reset', { n: chosenCount }) }}
        </button>
    </div>
</template>

<style lang="scss" scoped>
.edition-preference {
    width: 50em;
    max-width: 85%;
    margin: 1.5em auto;
    padding: .75em 1em;
    border: 1px solid var(--color-border);
    border-radius: .75em;
    box-shadow: 0 0 4px var(--color-background-mute);

    h3 {
        margin: 0 0 .5em 0;
    }

    .edition-options {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: .5em;

        label {
            position: relative;
            cursor: pointer;
            padding: .25em 1em;
            border: 1px solid var(--color-border);
            border-radius: 2em;
            transition: .2s ease;

            /* visually hidden, but still reachable by keyboard and screen readers */
            input {
                position: absolute;
                opacity: 0;
                width: 1px;
                height: 1px;
                margin: 0;
            }

            &:has(input:focus-visible) {
                outline: 2px solid var(--color-border-highlight);
                outline-offset: 2px;
            }

            &:hover {
                border-color: var(--color-border-hover);
            }

            &.active {
                color: var(--color-heading-bright);
                background: var(--color-background-softer);
                border-color: var(--color-border-hover);
            }
        }
    }

    .edition-hint {
        margin: .75em 0 0 0;
        font-size: .9em;
        color: var(--color-text-muted);
    }

    .edition-reset {
        margin-top: .75em;
        padding: .25em 1em;
        color: var(--color-text);
        background: var(--color-background-mute);
        border: 1px solid var(--color-border);
        border-radius: 2em;
        cursor: pointer;

        &:hover {
            border-color: var(--color-border-hover);
        }
    }
}
</style>
