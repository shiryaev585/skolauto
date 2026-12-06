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
    <section class="container" aria-labelledby="prices-heading">
        <div class="lg:w-2/3 bg-white p-4 sm:p-8 m-auto">
            <component :is="pageHeading ? 'h1' : 'h2'" id="prices-heading" class="heading text-3xl">Стоимость ремонта</component>
            <dl aria-describedby="prices-note">
                <div
                    v-for="price in prices"
                    :key="price.id"
                    class="flex flex-wrap items-baseline justify-between gap-x-4 py-4 border-slate-500 border-b border-dotted"
                >
                    <dt class="text-gray-600 text-lg">{{ price.label }}</dt>
                    <dd class="text-xl">{{ price.value }}</dd>
                </div>
            </dl>
            <p id="prices-note" class="text-md text-gray-600 mt-8 flex flex-col gap-1">
                <span>При расчёте стоимости ремонта учитывается форма повреждения, его размер, состояние и&nbsp;место расположения на&nbsp;стекле.</span>
                <span>Но, в&nbsp;итоге, у&nbsp;нас вы&nbsp;платите не&nbsp;за&nbsp;&laquo;миллиметры размера или капли клея&raquo;, вы&nbsp;платите за&nbsp;безопасность стекла своего автомобиля&nbsp;&mdash; за&nbsp;прочность, прозрачность и&nbsp;долговечность ремонта.</span>
            </p>
            <!-- <span class="text-sm text-gray-400 mt-1 block"><b>Скидка -25%</b> на второй скол.</span>
            <span class="text-sm text-gray-400 mt-1 block"><b>Скидка -10%</b> автоледи и пенсионерам.</span> -->
        </div>
    </section>
</template>
