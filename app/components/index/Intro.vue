<script setup lang="ts">
import IntroContent from './IntroContent.vue';
import MobileMenu from '../site/MobileMenu.vue';
</script>

<template>
    <section class="intro relative grid text-white" aria-labelledby="intro-heading">
        <nuxt-img
            class="intro__background absolute inset-0 hidden w-full h-full object-cover object-top lg:block"
            src="/images/index/intro-bg.webp"
            alt=""
            loading="eager"
            fetchpriority="high"
        />

        <IntroContent class="hidden lg:flex" />

        <!-- <IntroContent class="flex lg:hidden" /> -->
        <MobileMenu heading="h1" class="lg:hidden" />
    </section>
</template>

<style scoped lang="scss">
.intro {
    min-height: calc(100svh - var(--header-height));
    background: #061c43;
    font-family: $font-main;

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
