<script setup lang="ts">
import image1 from '~/assets/images/index/1.webp';
import image2 from '~/assets/images/index/2.webp';
import image3 from '~/assets/images/index/3.webp';
import image4 from '~/assets/images/index/4.webp';
import image5 from '~/assets/images/index/5.webp';
import image6 from '~/assets/images/index/6.webp';
import image7 from '~/assets/images/index/7.webp';
import image8 from '~/assets/images/index/8.webp';
import image9 from '~/assets/images/index/9.webp';
import image10 from '~/assets/images/index/10.webp';
import image11 from '~/assets/images/index/11.webp';
import image12 from '~/assets/images/index/12.webp';
import image13 from '~/assets/images/index/13.webp';
import image14 from '~/assets/images/index/14.webp';

const photos = [
    { src: image1, alt: 'Скол с расходящимися трещинами. После ремонта остались тонкие следы.' },
    { src: image2, alt: 'Круглый скол на стекле с нитями обогрева. После ремонта след скола почти незаметен.' },
    { src: image3, alt: 'Звездообразный скол с длинными лучами. После ремонта на стекле остались слабые следы.' },
    { src: image4, alt: 'Круглый скол с мутным центром. После ремонта виден тонкий контур.' },
    { src: image5, alt: 'Крупный скол с сетью трещин. После ремонта видны тонкие линии.' },
    { src: image6, alt: 'Скол с множеством трещин. После ремонта видны тонкие следы.' },
    { src: image7, alt: 'Круглый скол с нитями обогрева. После ремонта след скола почти незаметен.' },
    { src: image8, alt: 'Звездообразный скол с длинными лучами. После ремонта на стекле остались слабые следы.' },
    { src: image9, alt: 'Круглый скол с мутным центром. После ремонта виден тонкий контур.' },
    { src: image10, alt: 'Крупный скол с сетью трещин. После ремонта видны тонкие линии.' },
    { src: image11, alt: 'Скол с расходящимися трещинами. После ремонта остались тонкие следы.' },
    { src: image12, alt: 'Круглый скол на стекле с нитями обогрева. После ремонта след скола почти незаметен.' },
    { src: image13, alt: 'Звездообразный скол с длинными лучами. После ремонта на стекле остались слабые следы.' },
    { src: image14, alt: 'Круглый скол с мутным центром. После ремонта виден тонкий контур.' },
];
const activePhoto = ref<(typeof photos)[number] | null>(null);
const swiperReady = shallowRef(false);
const a11y = {
    itemRoleDescriptionMessage: 'слайд',
    slideLabelMessage: '{{index}} из {{slidesLength}}',
    paginationBulletMessage: 'Показать фото {{index}}',
};

onMounted(async () => {
    try {
        const { register } = await import('swiper/element/bundle');
        register();
        swiperReady.value = true;
    } catch (error) {
        console.error('Не удалось загрузить слайдер галереи.', error);
    }
});
</script>

<template>
    <div class="container">
        <section aria-labelledby="results-heading">
            <h2 id="results-heading" class="section-heading">Результат ремонта</h2>
            <ul class="inner-top-offset list-disc pl-7 text-md">
                <li>Прозрачность стекла в&nbsp;месте ремонта сколов восстанавливается до&nbsp;98%.</li>
                <li>Прочность трещин после ремонта приближается к&nbsp;прочности целого стекла.</li>
                <li>Долговечность ремонта сколов и&nbsp;трещин автостекол&nbsp;&mdash; от&nbsp;15&nbsp;лет.</li>
                <li>Процент рекламаций по&nbsp;ремонту длинных трещин (до&nbsp;60-80см.), за&nbsp;год, с&nbsp;учётом их&nbsp;гарантийного обслуживания&nbsp;&mdash; не&nbsp;более 0,2%.</li>
            </ul>
        </section>

        <section class="section-top-offset" aria-labelledby="repair-examples">
            <h2 id="repair-examples" class="section-heading">Примеры ремонта</h2>
            <div class="inner-top-offset">
                <swiper-container
                    v-if="swiperReady"
                    :slides-per-view="1"
                    :space-between="15"
                    :loop="true"
                    :watch-slides-progress="true"
                    :a11y="a11y"
                    :pagination="{ clickable: true, bulletElement: 'button' }"
                    :breakpoints="{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1280: { slidesPerView: 4 },
                    }"
                >
                    <swiper-slide v-for="(photo, i) in photos" :key="i">
                        <button
                            type="button"
                            class="photo-button block w-full hover:opacity-90"
                            aria-haspopup="dialog"
                            aria-controls="photo-dialog"
                            @click="activePhoto = photo"
                        >
                            <span class="sr-only">Увеличить фото {{ i + 1 }}. </span>
                            <img :src="photo.src" :alt="photo.alt" loading="lazy" class="h-96 object-cover w-full" />
                        </button>
                    </swiper-slide>
                </swiper-container>
                <ul v-else role="list" aria-label="Фотографии ремонта" class="flex gap-4 overflow-x-auto">
                    <li v-for="(photo, i) in photos" :key="i" class="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 shrink-0">
                        <a :href="photo.src"><img :src="photo.src" :alt="photo.alt" loading="lazy" class="h-96 w-full object-cover" /></a>
                    </li>
                </ul>
            </div>

            <site-popup
                id="photo-dialog"
                :open="activePhoto !== null"
                aria-label="Увеличенная фотография ремонта"
                class="photo-dialog w-fit bg-white"
                @close="activePhoto = null"
            >
                <div v-if="activePhoto" class="relative w-fit mx-auto">
                    <img :src="activePhoto.src" :alt="activePhoto.alt" class="photo-dialog-image" />
                    <span class="photo-label photo-label-before">до ремонта</span>
                    <span class="photo-label">после ремонта</span>
                </div>
            </site-popup>

            <!-- <p class="text-md mt-6">
                Убедиться в&nbsp;правильности выбора сервиса по&nbsp;ремонту автостекол вам поможет официальная гарантия от&nbsp;ПРОФИ ГЛАСС на&nbsp;ремонт сколов и&nbsp;трещин на&nbsp;срок 1&nbsp;год.
            </p> -->
        </section>
    </div>
</template>

<style scoped>
.photo-dialog {
    --photo-dialog-padding: 0rem;
    padding: var(--photo-dialog-padding);
}

@media (min-width: 768px) {
    .photo-dialog {
        --photo-dialog-padding: 3.5rem;
    }
}

.photo-dialog-image {
    max-height: min(75dvh, calc(100dvh - 1rem - 2 * var(--photo-dialog-padding)));
}

.photo-label {
    position: absolute;
    bottom: .625rem;
    left: .875rem;
    color: white;
    font-size: .875rem;
    font-weight: 700;
    line-height: 1.25;
    text-shadow: 0 1px 3px rgb(0 0 0 / 75%);
}

.photo-label-before {
    bottom: calc(50% + .625rem);
}

swiper-slide:not(.swiper-slide-visible) {
    visibility: hidden;
}

.photo-button:focus-visible {
    outline: 3px solid white;
    outline-offset: -5px;
    box-shadow: none;
}

.photo-button:focus-visible img {
    outline: 3px solid #1d4ed8;
    outline-offset: -8px;
}

swiper-container::part(pagination) {
    position: static;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding-block: .5rem;
}

swiper-container::part(bullet),
swiper-container::part(bullet-active) {
    box-sizing: border-box;
    width: 24px;
    height: 24px;
    margin: 0;
    opacity: 1;
    border: 8px solid transparent;
    border-radius: 50%;
    background: #475569 content-box;
}

swiper-container::part(bullet-active) {
    border-width: 5px;
    background-color: #1e293b;
}

swiper-container::part(bullet):focus-visible,
swiper-container::part(bullet-active):focus-visible {
    outline: 3px solid #1d4ed8;
    outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
    swiper-container::part(wrapper) {
        transition-duration: .01ms !important;
    }
}

@media (forced-colors: active) {
    swiper-container::part(bullet),
    swiper-container::part(bullet-active) {
        forced-color-adjust: none;
        background-color: ButtonText;
    }

    swiper-container::part(bullet-active) {
        background-color: Highlight;
    }
}
</style>
