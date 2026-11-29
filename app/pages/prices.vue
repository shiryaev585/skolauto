<template>
    <div class="page">
        <common-prices class="section-top-offset" :prices="prices" page-heading />
    </div>
</template>

<script lang="ts" setup>
import type { MetaObject } from 'nuxt/schema';
import { prices } from '~/utils';

const head: MetaObject = {
    title: 'ProfiGlass | Ремонт автостёкол в Орле | Цены',
    meta: [
        { name: 'description', content: 'Профессиональный ремонт трещин и сколов на вашем автомобиле в Орле. Устранение повреждений на лобовых стеклах автомобиля. Записаться на ремонт или обучение ремонту автостекла можно на нашем сайте или по телефону +7(910)303-14-55' },
        { property: 'og:title', content: 'ProfiGlass | Ремонт автостёкол в Орле | Цены' },
        { property: 'og:description', content: 'Профессиональный ремонт трещин и сколов на вашем автомобиле в Орле. Устранение повреждений на лобовых стеклах автомобиля. Записаться на ремонт или обучение ремонту автостекла можно на нашем сайте или по телефону +7(910)303-14-55' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.profiglass.com.ru' },
        { property: 'og:locale', content: 'ru_RU' },
    ],
};

useHead(head);
</script>
