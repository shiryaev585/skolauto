<template>
    <header class="header fixed top-0 left-0 w-full flex items-center bg-slate-200 z-10" @keydown.esc="closeMenu">
        <div class="container flex items-center justify-between">
            <nuxt-link to="/" aria-label="Профи Гласс — главная страница" @click="globalStore.toggleMenu(false)">
                <ui-logo class="w-36 sm:w-auto lg:w-40 xl:w-auto" />
            </nuxt-link>
            <div class="flex lg:hidden items-center gap-3">
                <a class="flex items-center justify-center w-11 h-11" :href="phoneHref" :aria-label="`Позвонить в Профи Гласс по номеру ${contacts.phone.value}`">
                    <PhoneIcon width="30" height="30" class="text-slate-800" />
                </a>
                <button
                    v-if="route.path !== '/'"
                    ref="menuButton"
                    type="button"
                    class="burger w-11 h-11 relative"
                    :aria-label="globalStore.isMenu ? 'Закрыть меню' : 'Открыть меню'"
                    :aria-expanded="globalStore.isMenu"
                    aria-controls="mobile-menu"
                    @click="globalStore.toggleMenu(!globalStore.isMenu)"
                >
                    <span :class="
                        ['block inset-x-1 h-1 bg-slate-800 absolute rounded-full transition-transform duration-300',
                        globalStore.isMenu ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-2']"></span>
                    <span :class="
                        ['block inset-x-1 h-1 bg-slate-800 absolute bottom-1/2 translate-y-1/2 rounded-full transition-opacity duration-300',
                        {'opacity-0': globalStore.isMenu}]"></span>
                    <span :class="
                        ['block inset-x-1 h-1 bg-slate-800 absolute rounded-full transition-transform duration-300',
                        globalStore.isMenu ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-2']"></span>
                </button>
            </div>

            <SiteMenu id="site-menu" class="hidden lg:ml-auto lg:flex" />

            <div v-if="route.path !== '/'" v-show="globalStore.isMenu" id="mobile-menu" class="header__mobile-menu lg:hidden">
                <MobileMenu @navigate="closeMenu" />
            </div>

            <div class="hidden lg:flex items-center gap-4 ml-6">
                <a class="link-hover whitespace-nowrap text-sm" :href="phoneHref">{{ contacts.phone.value }}</a>
                <button
                    type="button"
                    class="flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-slate-800 text-white transition-colors hover:bg-slate-700 focus-visible:outline-offset-2"
                    aria-label="Заказать звонок"
                    title="Заказать звонок"
                    aria-haspopup="dialog"
                    aria-controls="callback-dialog"
                    @click="globalStore.togglePopup(true)"
                >
                    <PhoneIcon width="18" height="18" />
                </button>
                <common-socials class="hidden xl:flex" />
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import MobileMenu from './MobileMenu.vue';
import SiteMenu from './Menu.vue';
import PhoneIcon from '../ui/PhoneIcon.vue';
import { useGlobalStore } from '~/stores/global';

const globalStore = useGlobalStore();
const route = useRoute();
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton');
const phoneHref = `tel:${contacts.phone.value.replace(/[^+\d]/g, '')}`;

function closeMenu() {
    if (!globalStore.isMenu) return;
    globalStore.toggleMenu(false);
    menuButton.value?.focus({ preventScroll: true });
}

onMounted(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => {
        if (desktop.matches) globalStore.toggleMenu(false);
    };

    desktop.addEventListener('change', onResize);
    onScopeDispose(() => desktop.removeEventListener('change', onResize));
});
</script>

<style scoped>
.header {
    height: var(--header-height);
}

.header__mobile-menu {
    --mobile-menu-min-height: 100%;
    position: absolute;
    inset: 100% 0 auto;
    height: calc(100dvh - var(--header-height));
    overflow-y: auto;
    overscroll-behavior: contain;
}
</style>
