<template>
    <footer class="w-full bg-slate-300 flex items-center mt-auto py-5">
        <div class="container relative flex flex-wrap justify-between items-center gap-4">
            <nuxt-link to="/" aria-label="Профи Гласс — главная страница" class="block w-20 sm:w-28">
                <ui-logo class="w-full" />
            </nuxt-link>
            <common-socials />
            <nuxt-link class="link-hover" to="/privacy">Политика обработки персональных данных</nuxt-link>
        </div>
    </footer>
</template>
