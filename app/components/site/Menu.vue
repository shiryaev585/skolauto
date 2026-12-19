<script setup lang="ts">
import { pageLinks, repairLinks, studyLink } from '~/utils/siteNavigation';

const route = useRoute();
const repairs = useTemplateRef<HTMLElement>('repairs');
const repairButton = useTemplateRef<HTMLButtonElement>('repairButton');
const isRepairOpen = shallowRef(false);
const isMounted = shallowRef(false);

function dismissOutside(event: Event) {
    if (event.target instanceof Node && !repairs.value?.contains(event.target)) {
        isRepairOpen.value = false;
    }
}

function dismissWithKeyboard() {
    if (!isRepairOpen.value) return;
    isRepairOpen.value = false;
    repairButton.value?.focus();
}

onMounted(() => {
    // URL fragments are only available in the browser.
    isMounted.value = true;
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    onScopeDispose(() => {
        document.removeEventListener('pointerdown', dismissOutside);
        document.removeEventListener('focusin', dismissOutside);
    });
});
</script>

<template>
    <nav
        class="site-menu"
        aria-label="Основная навигация"
        @keydown.esc="dismissWithKeyboard"
    >
        <div ref="repairs" class="site-menu__repairs">
            <button
                ref="repairButton"
                class="site-menu__primary flex items-center gap-2"
                :class="{ 'is-current-section': route.path === '/' }"
                type="button"
                aria-controls="repair-links"
                :aria-expanded="isRepairOpen"
                @click="isRepairOpen = !isRepairOpen"
            >
                Ремонт автостёкол
                <img src="~/assets/icons/chevron-down.svg" alt="" width="20" height="20" :class="{ 'rotate-180': isRepairOpen }" />
            </button>
            <ul v-show="isRepairOpen" id="repair-links" class="site-menu__list" role="list">
                <li v-for="link in repairLinks" :key="link.href">
                    <nuxt-link
                        :to="link.href"
                        :aria-current-value="isMounted && link.href === '/' + route.hash ? 'location' : 'false'"
                        class="site-menu__link"
                        @click="isRepairOpen = false"
                    >
                        {{ link.label }}
                    </nuxt-link>
                </li>
            </ul>
        </div>

        <nuxt-link :to="studyLink.href" class="site-menu__primary inline-flex items-center">
            {{ studyLink.label }}
        </nuxt-link>

        <nuxt-link
            v-for="link in pageLinks"
            :key="link.href"
            :to="link.href"
            class="site-menu__primary inline-flex items-center"
            :class="{ 'is-current-section': route.path.startsWith(link.href + '/') }"
        >
            {{ link.label }}
        </nuxt-link>
    </nav>
</template>

<style lang="scss" scoped>
.site-menu {
    align-items: center;
    gap: clamp(1.25rem, 2.5vw, 2.5rem);

    &__primary,
    &__link {
        @include site-menu-link;
    }

    &__link {
        display: inline-flex;
        align-items: center;
    }

    &__primary {
        font-family: $font-heading;
        font-size: .875rem;
        letter-spacing: .04em;
        text-transform: uppercase;

        &:hover img,
        &.is-current-section img {
            opacity: .5;
        }
    }

    &__repairs {
        position: relative;
        display: flex;
        align-items: center;
        height: var(--header-height);
    }

    &__list {
        position: absolute;
        top: 100%;
        left: -1.5rem;
        width: 17rem;
        max-height: calc(100dvh - var(--header-height));
        overflow-y: auto;
        padding: .75rem 1.5rem;
        background: #f8fafc;
        box-shadow: 0 .75rem 2rem rgb(6 28 67 / 16%);
    }

    @media (min-width: 1280px) {
        &__primary {
            font-size: 1rem;
            letter-spacing: .075em;
        }
    }
}
</style>
