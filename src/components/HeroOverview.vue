<script setup lang="ts">
import { computed } from 'vue';
import HeroPortrait from './HeroPortrait.vue';
import HeroActionButton from './HeroActionButton.vue';
import CardColorColumns from './CardColorColumns.vue';
import { useCompanionStore } from '@/stores/companion';
import router from '@/router';
import { RouterLink } from 'vue-router';
import { editionsOf } from '@/data/heroes';
import { useAppStore } from '@/stores/app';
import type { Edition } from '@/types/Edition';

const props = defineProps<{ hero: Hero; }>();
const store = useCompanionStore();
const isFavorite = computed(() => store.id === props.hero.id)

function setFavorite(h: Hero) {
    store.reset();
    store.id = h.id;
    router.push({ name: 'player' })
}

function unsetFavorite() {
    store.reset();
}

const app = useAppStore();
const heroEditions = computed(() => editionsOf(props.hero.hero));

// Remembers the printing for this hero and drops a printing pinned in the URL.
function showEdition(edition: Edition) {
    app.chooseEdition(props.hero.hero, edition);
    router.replace({ name: 'heroes', params: { hero: props.hero.hero } });
}

const cards = computed(() => props.hero.cards);
const spellbook = computed(() => props.hero.spellbook);

</script>

<template>
    <div>
        <div class="hero-overview-bar no-print">
            <RouterLink :to="{ name: 'heroes' }" class="btn-back">
                <span class="btn-back__arrow" aria-hidden="true">&#x2190;</span>
                {{ $t('app.button.back') }}
            </RouterLink>

            <div v-if="heroEditions.length > 1" class="edition-switch" role="group"
                :aria-label="$t('app.hero.edition')">
                <button v-for="edition in heroEditions" :key="edition" type="button"
                    :class="{ active: hero.edition === edition }" :aria-pressed="hero.edition === edition"
                    @click="showEdition(edition)">
                    {{ $t(`app.edition.${edition}`) }}
                </button>
            </div>
        </div>

        <HeroPortrait :hero="hero">
            <template v-slot:actions>
                <HeroActionButton icon="favorite" :active="isFavorite"
                    :label="$t(isFavorite ? 'app.hero.favorite.remove' : 'app.hero.favorite.add')"
                    @click="isFavorite ? unsetFavorite() : setFavorite(hero)" />
            </template>
        </HeroPortrait>

        <CardColorColumns :cards="cards" />

        <div v-if="spellbook && spellbook.length" class="spellbook-container">
            <CardColorColumns :cards="spellbook" />
        </div>
    </div>
</template>

<style lang="scss">
.hero-overview-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: .5em;
}

.edition-switch {
    display: inline-flex;
    margin: 0 .25em .5em 0;
    border: 1px solid var(--color-border-shadow);
    border-radius: 2em;
    overflow: hidden;
    font-size: .95em;

    button {
        padding: .35em .9em;
        line-height: 1.4;
        color: var(--color-text-muted);
        background: var(--color-background-mute);
        border: 0;
        cursor: pointer;
        transition: .2s ease;

        &+button {
            border-left: 1px solid var(--color-border-shadow);
        }

        &:hover {
            color: var(--color-text);
            background: var(--color-background-softer);
        }

        &.active {
            color: var(--color-heading-bright);
            background: var(--color-background-softer);
            font-weight: bold;
        }
    }
}

.btn-back {
    display: inline-flex;
    align-items: center;
    gap: .4em;

    margin: 0 0 .5em .25em;
    padding: .35em .9em .35em .7em;

    color: var(--color-text-muted);
    background: var(--color-background-mute);
    border: 1px solid var(--color-border-shadow);
    border-radius: 2em;
    font-size: .95em;
    line-height: 1.4;

    transition: .2s ease;

    .btn-back__arrow {
        transition: transform .2s ease;
        font-size: 1.1em;
        line-height: 1;
    }

    &:hover {
        color: var(--color-text);
        background: var(--color-background-softer);
        border-color: var(--color-border-hover);

        .btn-back__arrow {
            transform: translateX(-3px);
        }
    }
}

.spellbook-container {
    transition: .25s ease-out;
    background: linear-gradient(0deg, var(--color-background-mute) 0%, var(--color-background-highlight) 70%);
    margin: 2px;
    border-radius: 1em;
    border: 1px solid #000;
    box-shadow: 0 0 1px #CCC;

    padding: .5em 1em;
}

</style>
