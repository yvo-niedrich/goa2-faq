<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
    defineProps<{
        name?: string;
        complexity?: number;
        badge?: string;
        badgeColor?: string;
        path: string;
        height?: number;
        animate?: boolean;
        inline?: boolean;
        onClick?: () => void;
    }>(),
    { height: 200, animate: true, inline: true }
);

const f = 293 / 387;

const fs = computed(() => {
    return Math.min(2, Math.max(0.75, props.height / ((props.name?.length ?? 0) >= 12 ? 210 : 180)))
})

function handleClick() {
    if (props.onClick) {
        props.onClick();
    }
}

</script>

<template>
    <div class="hero-icon" :class="{ animate, inline, pointer: !!onClick }" @click="handleClick"
        :style="{ backgroundImage: `url(${path})`, height: `${height}px`, width: `${height * f}px`, fontSize: `${fs}rem`, '--badge-color': badgeColor }">
        <div class="icon-container-left">
            <slot />
        </div>
        <div v-if="complexity" class="hero-complexity">
            <template v-for="index in complexity" :key="index">&starf;</template>
        </div>
        <div v-if="name" class="name-overlay" :class="{ 'has-badge': !!badge }">
            <div class="name-overlay-text">{{ name }}</div>
            <div v-if="badge" class="name-overlay-badge">{{ badge }}</div>
        </div>
    </div>
</template>


<style lang="scss" scoped>
.hero-icon {
    position: relative;
    clip-path: polygon(22% 0%, 100% 0%, 78% 100%, 0% 100%);

    mask-image: url('data:image/svg+xml,<svg version="1.0" xmlns="http://www.w3.org/2000/svg" width="220pt" height="290pt" viewBox="0 0 220 290"><polygon points="48.4,0 220,0 171.6,290 0,290" style="fill:%23000000;stroke:none;" /></svg>');
    mask-size: contain;
    mask-repeat: no-repeat;
    mask-position: center;

    pointer-events: all;

    transition-duration: .5s;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;


    &.inline {
        display: inline-block;
    }

    &.pointer {
        cursor: pointer;
    }

    .icon-container-left {
        position: absolute;
        top: 4px;
        left: 23.5%;
        line-height: 0;
    }

    .name-overlay,
    .name-overlay-text {
        display: flex;
        justify-content: center;
    }

    .hero-complexity {
        user-select: none;
        transition: .5s ease-out;
        position: absolute;
        top: 0;
        right: 4%;
        opacity: .75;

        line-height: 1em;
        color: gold;
        text-shadow: 1px 1px 6px #000;
        text-shadow: -1px -1px 0 #333, 1px -1px 0 #333, -1px 1px 0 #333, 1px 1px 0 #333, 2px 2px 6px #000;
        font-size: .9em;
    }

    .name-overlay {
        flex-direction: column;
        padding-top: 40%;
        padding-right: 10%;
        height: 100%;

        user-select: none;
    }

    .name-overlay-text {
        font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;

        transition-duration: 1s;
        padding: .2em 0;
        align-items: center;
        font-weight: bold;
        color: #dfdfdf;
        background-color: rgba(0, 0, 0, .65);
        text-shadow: #000 0 0 8px;
        border-top: 1px solid rgba(255, 255, 255, .5);
        border-bottom: 1px solid rgba(255, 255, 255, .5);
    }

    .name-overlay-badge {
        --tone: var(--badge-color, #dfdfdf);

        align-self: center;
        display: inline-flex;
        align-items: center;
        gap: .35em;
        margin-top: .35em;
        padding: .05em .65em .05em .5em;
        font-size: .65em;
        font-weight: bold;
        line-height: 1.5;
        letter-spacing: .06em;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--tone) 35%, #fff);
        background-color: color-mix(in srgb, var(--tone) 22%, rgba(0, 0, 0, .8));
        border: 1px solid color-mix(in srgb, var(--tone) 70%, transparent);
        border-radius: 1em;
        box-shadow: 0 1px 4px rgba(0, 0, 0, .6);
        user-select: none;

        &::before {
            content: '';
            width: .55em;
            height: .55em;
            border-radius: 50%;
            background-color: var(--tone);
        }
    }

    .name-overlay.has-badge .name-overlay-text {
        border-bottom-color: color-mix(in srgb, var(--badge-color, #fff) 70%, transparent);
    }

    &.animate:hover .name-overlay-text {
        color: #fff;
        background-color: rgba(0, 0, 0, .75);
        border-top: 1px solid rgba(255, 255, 255, .8);
        border-bottom: 1px solid rgba(255, 255, 255, .8);
        box-shadow: 0px 0px .75em 1.25em rgba(0, 0, 0, .5);
    }
}
</style>
