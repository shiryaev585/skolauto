<script lang="ts" setup>
defineProps<{ visitInfoId?: string }>();

const phoneHref = computed(() => contacts.phone.type + contacts.phone.value?.replace(/(\()|(\)|(-))/g, ''));
// const emailHref = computed(() => contacts.email.type + contacts.email.value);
const addressHref = computed(() => contacts.address.href);
</script>

<template>
    <address class="contacts-info container not-italic">
        <div class="flex flex-col lg:flex-row gap-x-4 items-baseline mb-[1em]">
            <span class="w-28">Телефон:</span>
            <a :href="phoneHref" class="link-hover">{{ contacts.phone.value }}</a>
        </div>
        <div class="flex flex-col lg:flex-row gap-x-4 items-baseline mb-[1em]">
            <span class="w-28">Адрес:</span>
            <a :href="addressHref" target="_blank" rel="noopener noreferrer" class="link-hover">
                {{ contacts.address.value }}<span class="sr-only"> (на карте, в новой вкладке)</span>
            </a>
        </div>
        <span :id="visitInfoId">Заезд справа от&nbsp;мойки самообслуживания (территория бывшего АТП). Ежедневно с&nbsp;09-00 до&nbsp;21-00, кроме Воскресения.</span>
    </address>
</template>

<style lang="scss" scoped>
.contacts-info {
    @include reading-text;
}
</style>
