<script setup>
defineProps({
    pageHeading: Boolean,
    prices: {
        type: Array,
        required: true
    }
})
</script>

<template>
    <section class="prices container" aria-labelledby="prices-heading">
        <div class="lg:w-2/3 bg-white p-4 sm:p-8 m-auto">
            <component :is="pageHeading ? 'h1' : 'h2'" id="prices-heading" class="prices__heading">
                Стоимость ремонта
            </component>
            <dl aria-describedby="prices-note">
                <div
                    v-for="price in prices"
                    :key="price.id"
                    class="flex flex-wrap items-baseline justify-between gap-x-4 py-4 first:pt-0 border-slate-500 border-b border-dotted"
                >
                    <dt>{{ price.label }}</dt>
                    <dd>{{ price.value }}</dd>
                </div>
            </dl>
            <p id="prices-note" class="prices__note flex flex-col">
                <span>При расчёте стоимости ремонта учитывается форма повреждения, его размер, состояние и&nbsp;место расположения на&nbsp;стекле.</span>
                <span>Но, в&nbsp;итоге, у&nbsp;нас вы&nbsp;платите не&nbsp;за&nbsp;&laquo;миллиметры размера или капли клея&raquo;, вы&nbsp;платите за&nbsp;безопасность стекла своего автомобиля&nbsp;&mdash; за&nbsp;прочность, прозрачность и&nbsp;долговечность ремонта.</span>
            </p>
            <!-- <span class="text-sm text-gray-400 mt-1 block"><b>Скидка -25%</b> на второй скол.</span>
            <span class="text-sm text-gray-400 mt-1 block"><b>Скидка -10%</b> автоледи и пенсионерам.</span> -->
        </div>
    </section>
</template>

<style lang="scss" scoped>
.prices {
    @include reading-text;

    &__heading {
        @include reading-heading;
        margin-top: 0;
    }

    &__note {
        max-width: 48rem;
        font-size: 1rem;
        margin-top: 1em;
        gap: 1em;
    }
}
</style>
