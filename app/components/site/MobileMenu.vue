<script setup lang="ts">
import { mapLink, pageLinks, repairLinks, studyLinks } from '~/utils/siteNavigation';

defineProps<{ home?: boolean }>();
const emit = defineEmits<{ navigate: [] }>();
const route = useRoute();
const isMounted = shallowRef(false);
const isMapActive = computed(() => isMounted.value && route.path.replace(/\/$/, '') + route.hash === mapLink.href);

onMounted(() => {
    // URL fragments are only available in the browser.
    isMounted.value = true;
});
</script>

<template>
    <nav class="mobile-menu flex" :class="{ 'mobile-menu--home': home }" aria-label="Основная навигация">
        <div>
            <h2 class="mobile-menu__title">Ремонт автостёкол в&nbsp;Орле</h2>
            <p class="mobile-menu__subtitle">Легковые, грузовые, автобусы</p>
            <ul role="list">
                <li v-for="link in repairLinks" :key="link.href">
                    <nuxt-link
                        :to="link.href"
                        :aria-current-value="isMounted && link.href === '/' + route.hash ? 'location' : 'false'"
                        class="mobile-menu__link"
                        @click="emit('navigate')"
                    >
                        {{ link.label }}
                    </nuxt-link>
                </li>
            </ul>
        </div>

        <div>
            <h2 class="mobile-menu__title">Обучение ремонту автостёкол</h2>
            <p class="mobile-menu__subtitle">С нуля до&nbsp;профи</p>
            <ul role="list">
                <li v-for="link in studyLinks" :key="link.href">
                    <nuxt-link
                        :to="link.href"
                        class="mobile-menu__link"
                        :class="{ 'is-current-section': route.path.startsWith(link.href + '/') }"
                        @click="emit('navigate')"
                    >
                        {{ link.label }}
                    </nuxt-link>
                </li>
            </ul>
        </div>

        <div class="mobile-menu__pages">
            <nuxt-link
                v-for="link in pageLinks"
                :key="link.href"
                :to="link.href"
                :aria-current-value="isMapActive ? 'false' : 'page'"
                class="mobile-menu__link"
                :class="{ 'is-current-section': route.path.startsWith(link.href + '/') && !isMapActive }"
                @click="emit('navigate')"
            >
                {{ link.label }}
            </nuxt-link>
            <nuxt-link
                :to="mapLink.href"
                :aria-current-value="isMapActive ? 'location' : 'false'"
                class="mobile-menu__link"
                @click="emit('navigate')"
            >
                {{ mapLink.label }}
            </nuxt-link>
        </div>

        <common-socials class="mobile-menu__socials" />
    </nav>
</template>

<style lang="scss" scoped>
.mobile-menu {
    flex-direction: column;
    align-items: center;
    min-height: var(--mobile-menu-min-height, calc(100svh - var(--header-height)));
    gap: clamp(1.25rem, 4dvh, 2.5rem);
    padding: clamp(2rem, 6dvh, 4rem) 1.25rem max(1.5rem, env(safe-area-inset-bottom));
    background:
        linear-gradient(rgb(0 10 34 / 82%), rgb(0 10 34 / 22%)),
        #061c43 url('/images/index/intro-bg.webp') center top / cover;
    color: white;
    font-size: 1.125rem;
    text-align: center;

    &--home {
        position: relative;
        isolation: isolate;
        background:
            linear-gradient(rgb(0 10 34 / 35%) 48%, rgb(0 10 34 / 12%) 76%, rgb(0 10 34 / 45%)),
            #365e94 url('/images/index/menu-mountain.webp') 20% 78% / cover;

        &::before {
            content: '';
            position: absolute;
            inset: -8rem 0 auto;
            height: 16rem;
            z-index: -1;
            pointer-events: none;
            background: linear-gradient(
                transparent,
                rgb(24 61 120 / 30%) 25%,
                #183d78 50%,
                rgb(24 61 120 / 30%) 75%,
                transparent
            );
        }

        .mobile-menu__socials {
            padding-top: 4.5rem;
        }
    }

    &__title {
        font-family: inherit;
        font-weight: 700;
        font-size: clamp(1.125rem, 5vw, 1.5rem);
        text-transform: uppercase;
        text-wrap: balance;
        line-height: 1.35;
        color: var(--brand-red);
    }

    &__subtitle {
        margin: .375rem 0 .5rem;
        color: #d5e2fa;
        font-size: 1rem;
    }

    &__pages {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    &__link {
        @include site-menu-link;
        display: inline-flex;
        align-items: center;
    }

    &__socials {
        margin-top: auto;
        filter: invert(1);
    }

    @media (height < 680px) {
        gap: 1rem;
        padding-top: 1.25rem;
    }

    @media (forced-colors: active) {
        background-image: none;
    }
}
</style>
