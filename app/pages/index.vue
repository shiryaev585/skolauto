<script lang="ts" setup>
import type { MetaObject } from 'nuxt/schema';
import MobileMenu from '~/components/site/MobileMenu.vue';
import { prices } from '~/utils';

const faq = [
    {
        id: 1,
        question: 'Что сделать до ремонта?',
        answers: ['Машину не мойте, стекло не мочите, и не протирайте, по возможности сохраните повреждение сухим.']
    },
    {
        id: 2,
        question: 'В чем наше основное преимущество или выгода?',
        answers: ['В том, что повреждения, отремонтированные в нашей мастерской, будут иметь необходимую прочность и прозрачность, стекло приобретет длительную сохранность, ремонт будет сделан по доступной цене.', 'Вы получите реальную гарантию и послеремонтное сопровождение.']
    },
    {
        id: 3,
        question: 'Как долго длится ремонт?',
        answers: ['Ремонт свежих и сухих сколов и трещин занимает 1,5-2,0 часа.', 'Ремонт мокрых или сложных сколов и трещин 2-3 часа.', 'Ремонт грязных или длинных трещин от 3 часов.', 'Оптимальное время ремонта можно согласовать в момент осмотра повреждения.']
    }
];

const head: MetaObject = {
    title: 'ProfiGlass | Ремонт автостёкол в Орле',
    meta: [
        { name: 'description', content: 'Профессиональный ремонт трещин и сколов на вашем автомобиле в Орле. Устранение повреждений на лобовых стеклах автомобиля. Записаться на ремонт или обучение ремонту автостекла можно на нашем сайте или по телефону +7(910)303-14-55' },
        { property: 'og:title', content: 'ProfiGlass | Ремонт автостёкол в Орле' },
        { property: 'og:description', content: 'Профессиональный ремонт трещин и сколов на вашем автомобиле в Орле. Устранение повреждений на лобовых стеклах автомобиля. Записаться на ремонт или обучение ремонту автостекла можно на нашем сайте или по телефону +7(910)303-14-55' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.profiglass.com.ru' },
        { property: 'og:locale', content: 'ru_RU' },
    ],
};

useHead(head);
</script>

<template>
    <div class="page mb-16">
        <index-intro />
        <MobileMenu class="lg:hidden" home />

        <div class="home-content">
            <section class="container" aria-labelledby="what-we-repair">
                <h2 id="what-we-repair">Что ремонтируем</h2>
                <p>Сервис ПРОФИ ГЛАСС с&nbsp;2008г. проводит ремонт автостекол&nbsp;&mdash; сколов и&nbsp;трещин различной формы, размеров, состояний и&nbsp;мест расположения:</p>
                <ul class="list-disc">
                    <li>простых и&nbsp;сложных сколов, коротких и&nbsp;длинных трещин;</li>
                    <li>новых и&nbsp;старых, чистых и&nbsp;грязных;</li>
                    <li>в&nbsp;наружном и&nbsp;внутреннем слое стекла;</li>
                    <li>на&nbsp;лобовых, боковых, задних стеклах, стеклянных люках и&nbsp;панорамных крышах авто;</li>
                    <li>на&nbsp;бронированных автостеклах.</li>
                </ul>

                <p>Сервис ПРОФИ ГЛАСС обслуживает все категории автотранспорта:</p>
                <ul class="list-disc">
                    <li>легковые автомобили;</li>
                    <li>грузовые автомобили;</li>
                    <li>автобусы и&nbsp;круизные лайнеры;</li>
                    <li>тяжёлые грузовики и&nbsp;траки.</li>
                </ul>
            </section>

            <index-result />

            <div class="container home-content__guarantee">
                <p>
                    Убедиться в&nbsp;правильности выбора сервиса по&nbsp;ремонту автостекол вам поможет <b>официальная гарантия</b> от&nbsp;ПРОФИ ГЛАСС на&nbsp;ремонт сколов и&nbsp;трещин на&nbsp;срок 1&nbsp;год.
                </p>

                <p class="font-bold">
                    Где другие предлагают только замену, мы&nbsp;делаем ремонт и&nbsp;даем гарантию.
                </p>
            </div>

            <common-prices class="mt-10" :prices="prices" />

            <index-faq :faq="faq" />

            <!-- <common-form class="section-top-offset" title="Связаться с нами" embedded /> -->

            <section aria-labelledby="contacts-heading">
                <h2 id="contacts-heading" class="container">Контакты</h2>
                <common-contacts-info />
                <div class="container mt-[1em]">
                    <nuxt-link to="/contacts#map" class="inline-flex items-center min-h-11 underline underline-offset-4 link-hover">
                        Карта проезда
                    </nuxt-link>
                </div>
            </section>

            <!-- <index-posts-carousel class="section-top-offset" /> -->
        </div>
    </div>
</template>

<style lang="scss" scoped>
.home-content {
    @include reading-text;

    :deep(section > h2) {
        @include reading-heading;
        margin-inline: auto;
    }

    p, :deep(details p), :deep(.list-disc) {
        max-width: 48rem;
    }

    :deep(.list-disc) {
        margin-block: 1em;
        padding-left: 1.5em;
    }

    &__guarantee {
        margin-top: 1em;

        p + p {
            margin-top: 1em;
        }
    }

    :deep(address > div) {
        margin-bottom: 1em;
        row-gap: 0;
    }

    :deep(address a), :deep(address span) {
        font-size: inherit;
        line-height: inherit;
    }
}
</style>
