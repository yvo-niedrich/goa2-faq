<script setup lang="ts">
import { useViewport } from '@/viewport';
import { computed } from 'vue';
import HeroStat from './HeroStat.vue';
import HeroIcon from './icons/HeroIcon.vue';
import HeroDescription from './HeroDescription.vue';
import CollapsibleSection from './CollapsibleSection.vue';
import { useAppStore } from '@/stores/app';

const props = defineProps<{ hero: Hero; portraitMin?: number; level?: number }>();
const { isMobile, isTablet, isDesktop, isMobileHorizontal, isMobileVertical } = useViewport();
const app = useAppStore();
// Only mention the printing when it differs from the one the user prefers.
const otherEdition = computed(() => props.hero.edition !== app.effectiveEdition);
const hasDescription = computed(() => props.hero.hasAdvice || props.hero.hasLore);
const portraitHeight = computed(() => Math.max(props.portraitMin ?? 0, (() => {
    if (isDesktop.value) return 350;
    if (isTablet.value) return 300;
    if (isMobileHorizontal.value) return 200;
    return 150;
})()));
</script>

<template>
    <div class="hero-portrait">
        <HeroIcon :height="portraitHeight" :name="hero.name" :path="hero.icon" :complexity="hero.complexity">
            <template v-slot:default>
                <slot name="actions" />
            </template>
        </HeroIcon>
        <div>
            <h2>
                <span class="hero-class">{{ $t(hero.class) }}</span>
                <span v-if="!!level" class="hero-level">{{ level }}</span>
                <span v-if="!isMobileVertical" class="hero-expansion">
                    {{ $t(hero.expansion) }}<template v-if="otherEdition"> &middot;
                        <span class="hero-edition" :style="{ color: `var(--color-edition-${hero.edition})` }">{{ $t(`app.edition.${hero.edition}.short`) }}</span></template>
                </span>
            </h2>
            <div class="hero-stats">
                <HeroStat :name="$t('app.stat.attack')" :value="hero.stats.attack" />
                <HeroStat :name="$t('app.stat.defense')" :value="hero.stats.defense" />
                <HeroStat :name="$t('app.stat.initiative')" :value="hero.stats.initiative" />
                <HeroStat :name="$t('app.stat.movement')" :value="hero.stats.movement" />
            </div>
            <div class="hero-description" v-if="(isDesktop || isTablet) && hasDescription">
                <HeroDescription :hero="hero" />
            </div>
        </div>

        <CollapsibleSection v-if="isMobile && hasDescription" class="hero-description-collapsible"
            :title="$t('app.hero.about')">
            <HeroDescription :hero="hero" />
        </CollapsibleSection>
    </div>
</template>

<style lang="scss">
.hero-portrait {
    transition: .25s ease-out;
    background: linear-gradient(0deg, var(--color-background-highlight) 30%, var(--color-background-mute) 90%);
    margin: 2px;
    border-radius: 1em;
    border: 1px solid #000;
    box-shadow: 0 0 1px #CCC;

    padding: 1em;

    display: grid;
    grid-template-columns: auto 1fr;

    @media (max-width: 720px) {
        font-size: .85em;
    }

    @media (max-width: 500px) {
        padding: 0.6em .75em;
    }

    h2 {
        position: relative;
        border-bottom: 1px solid gray;

        @media (max-width: 720px) {
            margin-top: -.2em;
        }

        .hero-class {
            /* sits on the light-blue panel, so it needs weight and a shadow to stay legible */
            color: var(--color-heading-bright);
            font-style: italic;
            font-weight: 400;
            padding-left: .75em;
            text-shadow: 0 1px 3px rgba(0, 0, 0, .85);
        }

        .hero-level {
            padding-left: 1em;
            font-weight: bold;
            font-size: .6em;
            color: var(--color-heading-bright);
            text-shadow: 0 1px 3px rgba(0, 0, 0, .85);

            text-align: right;

            @media (max-width: 500px) {
                padding-left: .5em;
            }

            &::before {
                content: '(LVL ';
            }

            &::after {
                content: ')';
            }
        }

        .hero-expansion {
            position: absolute;
            right: 0;
            bottom: .35em;
            font-size: .7em;
            line-height: 1.5;
            letter-spacing: .04em;
            text-transform: uppercase;
            color: var(--color-text);
            background: rgba(0, 0, 0, .35);
            border: 1px solid rgba(255, 255, 255, .18);
            border-radius: 1em;
            padding: 0 .75em;
        }

        .hero-edition {
            text-transform: none;
        }

        .hero-complexity {
            position: absolute;
            top: 0em;
            right: .5em;


            color: yellow;
            text-shadow: 0 0 2px #000;
            font-size: 1.25em;
            line-height: 1em;

            @media (max-width: 500px) {
                right: 0;
                font-size: 1.1em;
            }
        }


    }

    .hero-stats {
        transition: .5 ease-out;
        margin: 1em 2em;
        display: grid;
        grid-template-columns: 1fr 1fr;
        column-gap: 10%;

        @media (max-width: 1180px) {
            margin: .75em 1.5em;
            column-gap: 7.5%;
        }


        @media (max-width: 920px) {
            margin: .75em .5em;
            column-gap: 3%;
        }

        @media (max-width: 720px) {
            grid-template-columns: 1fr;
            margin: .5em .25em;
        }
    }

    .hero-description-collapsible {
        /* sits under both the portrait and the stats */
        grid-column: 1 / -1;
        margin-top: .75em;

        hr {
            width: 95%;
            border: 0;
            height: 2px;
            margin: .75em auto;
            background-image: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0));
        }

        .hero-advice ul {
            margin: 0;
            padding-left: 1.2em;
        }
    }

    .hero-description {

        background-color: rgba(0, 0, 0, 0.5);
        border: 1px solid var(--color-border);
        border-radius: 1em;
        padding: .75em;

        @media (max-width: 1020px) {

            hr,
            .hero-lore {
                display: none;
            }
        }

        hr {
            width: 95%;
            border: 0;
            height: 2px;
            background-image: linear-gradient(to right, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0));
        }

    }
}
</style>
