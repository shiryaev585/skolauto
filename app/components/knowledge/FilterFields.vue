<script setup lang="ts">
import { articleSorts, type ArticleSort } from '~/utils/knowledge';

defineProps<{ counts: Map<string, number> }>();
const topics = defineModel<string[]>('topics', { required: true });
const sort = defineModel<ArticleSort>('sort', { required: true });
</script>

<template>
    <div class="flex-wrap items-center justify-between gap-3">
        <fieldset v-if="counts.size" class="min-w-0">
            <legend class="field-title">Темы</legend>
            <div class="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap">
                <button
                    type="button"
                    class="topic hidden lg:flex"
                    :aria-pressed="!topics.length"
                    @click="topics = []"
                >
                    Все
                </button>
                <label v-for="[topic, count] in counts" :key="topic" class="topic flex">
                    <input v-model="topics" type="checkbox" class="sr-only" :value="topic" />
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M4 13l5 5L20 6" />
                    </svg>
                    {{ topic }}
                    <span class="text-sm opacity-80">{{ count }}</span>
                </label>
            </div>
        </fieldset>

        <label class="sorting block lg:ml-auto">
            <span class="field-title">Сортировка</span>
            <span class="relative block">
                <svg class="left-3" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
                    <path d="M7 3v18m-4-4 4 4 4-4M13 5h8m-8 6h6m-6 6h4" />
                </svg>
                <select v-model="sort" class="w-full min-h-11 rounded border border-slate-300 bg-white pl-10 pr-9 appearance-none cursor-pointer hover:border-slate-500">
                    <option v-for="(label, value) in articleSorts" :key="value" :value="value">{{ label }}</option>
                </select>
                <svg class="right-3" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </span>
        </label>
    </div>
</template>

<style lang="scss" scoped>
.field-title {
    @apply block mb-2 font-heading text-xl lg:sr-only;
}

.topic {
    @apply cursor-pointer min-h-11 items-center justify-center gap-1.5 rounded border border-slate-300 bg-white px-2 lg:px-3 hover:border-slate-500;
    overflow-wrap: anywhere;

    &:has(:focus-visible) {
        outline: 2px solid #1d4ed8;
        outline-offset: 2px;
    }

    &[aria-pressed="true"], &:has(:checked) {
        background: #122e50;
        border-color: #122e50;
        color: white;
    }

    input:not(:checked) + svg {
        display: none;
    }
}

.sorting {
    @apply lg:w-56;

    svg {
        @apply absolute top-1/2 -translate-y-1/2 pointer-events-none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        fill: none;
    }
}

@media (width < 1024px) {
    fieldset + .sorting {
        @apply mt-5 border-t border-slate-200 pt-4;
    }
}
</style>
