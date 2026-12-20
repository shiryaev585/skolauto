<script setup lang="ts">
import IntroContent from './IntroContent.vue';
</script>

<template>
    <section class="intro relative grid text-white" aria-labelledby="intro-heading">
        <picture class="absolute inset-0">
            <source media="(min-width: 1024px)" srcset="/images/index/intro-bg-desktop.webp" />
            <nuxt-img
                class="intro__background w-full h-full object-cover object-top"
                src="/images/index/intro-bg.webp"
                alt=""
                loading="eager"
                fetchpriority="high"
            />
        </picture>

        <IntroContent class="flex" />
    </section>
</template>

<style scoped lang="scss">
.intro {
    min-height: calc(100svh - var(--header-height));
    background: #061c43;
    font-family: $font-main;

    @media (width < 768px) {
        &__background {
            object-position: 20% top;
            mask-image: linear-gradient(black, rgb(0 0 0 / 55%) 6rem, black 12rem);
        }
    }

    @media (forced-colors: active) {
        &__background {
            display: none;
        }
    }

    @media (min-width: 1024px) {
        min-height: 75vh;
    }
}
</style>
