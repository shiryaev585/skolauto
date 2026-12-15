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

        <section class="container section-top-offset flex flex-col gap-6" aria-labelledby="what-we-repair">
            <h2 id="what-we-repair" class="section-heading">Что ремонтируем</h2>
            <div class="flex flex-col md:flex-row justify-between gap-6">
                <div class="flex flex-col gap-6">
                    <div class="flex flex-col">
                        <span class="text-md">Сервис ПРОФИ ГЛАСС с&nbsp;2008г. проводит ремонт автостекол&nbsp;&mdash; сколов и&nbsp;трещин различной формы, размеров, состояний и&nbsp;мест расположения:</span>
                        <ul class="list-disc pl-7 text-md">
                            <li>простых и&nbsp;сложных сколов, коротких и&nbsp;длинных трещин;</li>
                            <li>новых и&nbsp;старых, чистых и&nbsp;грязных;</li>
                            <li>в&nbsp;наружном и&nbsp;внутреннем слое стекла;</li>
                            <li>на&nbsp;лобовых, боковых, задних стеклах, стеклянных люках и&nbsp;панорамных крышах авто;</li>
                            <li>на&nbsp;бронированных автостеклах.</li>
                        </ul>
                    </div>

                    <div class="flex flex-col">
                        <span class="text-md">Сервис ПРОФИ ГЛАСС обслуживает все категории автотранспорта:</span>
                        <ul class="list-disc pl-7 text-md">
                            <li>легковые автомобили;</li>
                            <li>грузовые автомобили;</li>
                            <li>автобусы и&nbsp;круизные лайнеры;</li>
                            <li>тяжёлые грузовики и&nbsp;траки.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <index-result class="section-top-offset" />

        <div class="container section-top-offset flex flex-col gap-2">
            <p>
                Убедиться в&nbsp;правильности выбора сервиса по&nbsp;ремонту автостекол вам поможет <b>официальная гарантия</b> от&nbsp;ПРОФИ ГЛАСС на&nbsp;ремонт сколов и&nbsp;трещин на&nbsp;срок 1&nbsp;год.
            </p> 

            <p class="font-bold">
                Где другие предлагают только замену, мы&nbsp;делаем ремонт и&nbsp;даем гарантию.
            </p>
        </div>

        <common-prices class="section-top-offset" :prices="prices" />

        <index-faq class="section-top-offset" :faq="faq" />

        <!-- <common-form class="section-top-offset" title="Связаться с нами" embedded /> -->

        <section class="section-top-offset" aria-labelledby="contacts-heading">
            <h2 id="contacts-heading" class="container section-heading">Контакты</h2>
            <common-contacts-info class="inner-top-offset" />
            <div class="container mt-4">
                <nuxt-link to="/contacts#map" class="inline-flex items-center min-h-11 text-xl underline underline-offset-4 link-hover">
                    Карта проезда
                </nuxt-link>
            </div>
        </section>

        <!-- <index-posts-carousel class="section-top-offset" /> -->
    </div>
</template>
