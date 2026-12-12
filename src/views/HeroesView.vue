<script setup lang="ts">
import { computed, watchEffect } from 'vue';
import { heroes, printings } from '@/data/heroes'
import router from '@/router';
import { useAppStore } from '@/stores/app';
import { parseEdition } from '@/types/Edition';
import HeroOverview from '@/components/HeroOverview.vue';
import HeroSelection from '@/components/HeroSelection.vue';

const props = defineProps<{ hero?: string; edition?: string; }>();
const store = useAppStore();

watchEffect(() => {
    if (!props.hero) return;
    if (printings[props.hero]) {
        // A pinned printing the hero doesn't have: show the URL of what is actually displayed.
        const pinned = parseEdition(props.edition);
        if (props.edition && !(pinned && printings[props.hero][pinned])) {
            router.replace({ name: 'heroes', params: { hero: props.hero } });
        }
        return;
    }
    // Printing IDs (`ari1ed`) are not part of the URL: redirect them to hero + printing.
    const h = heroes[props.hero];
    if (h) {
        router.replace({ name: 'heroes', params: { hero: h.hero, edition: h.edition } });
    }
});

const selectedHero = computed(() => {
    if (!props.hero || !printings[props.hero]) return null;
    // An edition in the URL pins the printing without remembering it.
    const pinned = parseEdition(props.edition);
    return (pinned && printings[props.hero][pinned]) || store.heroFor(props.hero);
});

</script>

<template>
    <div class="hero-overview">
        <Transition :name="'slide-' + (selectedHero ? 'left' : 'right')">
            <div class="overview-selection" v-if="!selectedHero">
                <HeroSelection :onClick="(h) => router.push({ name: 'heroes', params: { hero: h.hero } })" />
            </div>

            <div class="overview-details" v-else>
                <HeroOverview :hero="selectedHero" />
            </div>
        </Transition>
    </div>
</template>

<style lang="scss">
.hero-overview {
    --animation-transition-time: .5s;

    position: relative;

    &>* {
        width: 100%;
    }

    .search-bar {
        width: 32em;
        max-width: 80%;
        margin: 0 auto 1em auto;
        text-align: center;
    }

    .overview-details.slide-right-leave-active,
    .overview-selection.slide-left-leave-active {
        position: absolute;
        transition: all var(--animation-transition-time) ease-out,
            opacity .25s ease-out .15s;

    }


    .slide-left-enter-active,
    .slide-right-enter-active,
    .slide-left-leave-active,
    .slide-right-leave-active {
        transition: all var(--animation-transition-time) ease-out;
        min-height: 25vw;
    }

    .slide-left-enter-from {
        opacity: 0;
        transform: translateX(105%);
    }

    .slide-left-leave-to {
        opacity: 0;
        transform: translateX(-105%);
    }

    .slide-right-enter-from {
        opacity: 0;
        transform: translateX(-105%);
    }

    .slide-right-leave-to {
        opacity: 0;
        transform: translateX(105%);
    }


}
</style>
