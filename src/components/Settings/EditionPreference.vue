<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/stores/app';
import { editions } from '@/types/Edition';

const store = useAppStore();
const { preferredEdition, heroEditions } = storeToRefs(store);
const chosenCount = computed(() => Object.keys(heroEditions.value).length);
</script>

<template>
    <div class="edition-preference">
        <h3>{{ $t('app.settings.edition') }}</h3>
        <div class="edition-options" role="radiogroup" :aria-label="$t('app.settings.edition')">
            <label v-for="edition in editions" :key="edition" :class="{ active: preferredEdition === edition }">
                <input type="radio" :value="edition" v-model="preferredEdition" />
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
            cursor: pointer;
            padding: .25em 1em;
            border: 1px solid var(--color-border);
            border-radius: 2em;
            transition: .2s ease;

            input {
                display: none;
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
