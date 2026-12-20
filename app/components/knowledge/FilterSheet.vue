<script setup lang="ts">
import { articleCount } from '~/utils/knowledge';

defineProps<{ activeCount: number; resultCount: number }>();
const emit = defineEmits<{ open: []; reset: []; apply: [] }>();
const sheet = useTemplateRef<HTMLDialogElement>('sheet');
let startY = 0;

const open = () => {
    emit('open');
    sheet.value?.showModal();
};

const startSwipe = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    startY = event.clientY;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
};

const moveSwipe = (event: PointerEvent) => {
    if (!(event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) return;
    const distance = Math.max(0, event.clientY - startY);
    sheet.value?.style.setProperty('translate', `0 ${distance}px`);
};

const endSwipe = (event: PointerEvent) => {
    if (!(event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) return;
    sheet.value?.style.removeProperty('translate');
    if (event.type === 'pointerup' && event.clientY - startY > 60) sheet.value?.close();
};

const apply = () => {
    sheet.value?.close();
    emit('apply');
};

onMounted(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
        if (desktop.matches) sheet.value?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    onScopeDispose(() => desktop.removeEventListener('change', closeOnDesktop));
});
</script>

<template>
    <div class="knowledge-dock lg:hidden">
        <button type="button" class="primary" aria-haspopup="dialog" @click="open">
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
                <path d="M3 6h4m4 0h10M3 17h10m4 0h4M7 3v6h4V3zM13 14v6h4v-6z" />
            </svg>
            Фильтры и сортировка
            <span v-if="activeCount" class="bg-rose-700 text-sm rounded-full min-w-6 leading-6">{{ activeCount }}</span>
        </button>
    </div>

    <dialog ref="sheet" class="filter-sheet" aria-labelledby="filter-title" @click.self="sheet?.close()">
        <div class="flex flex-col max-h-[90dvh]">
            <div class="sheet-header">
                <div
                    class="swipe"
                    aria-hidden="true"
                    @pointerdown="startSwipe"
                    @pointermove="moveSwipe"
                    @pointercancel="endSwipe"
                    @pointerup="endSwipe"
                ></div>
                <h2 id="filter-title">Фильтры и сортировка</h2>
                <UiCloseBtn autofocus @click="sheet?.close()" />
            </div>
            <div class="overflow-y-auto overscroll-contain px-5 py-5">
                <slot />
            </div>
            <div class="actions">
                <button type="button" class="primary" @click="apply">
                    <span aria-live="polite">Показать {{ articleCount(resultCount, true) }}</span>
                </button>
                <button type="button" class="text-slate-600 min-h-11 w-full" @click="emit('reset')">Сбросить</button>
            </div>
        </div>
    </dialog>
</template>

<style lang="scss" scoped>
.knowledge-dock {
    position: fixed;
    inset: auto 0 0;
    z-index: 5;
    padding: 1.5rem 1.25rem calc(1rem + env(safe-area-inset-bottom));
    background: linear-gradient(transparent, #f8fafc 40%);
    pointer-events: none;
}

@media (width < 1024px) {
    :global(main:has(.knowledge-dock) + footer) {
        padding-bottom: calc(6.5rem + env(safe-area-inset-bottom));
    }
}

.primary {
    @apply flex items-center justify-center gap-2.5 w-full min-h-[50px] font-bold text-white rounded pointer-events-auto;
    background: #122e50;
}

.filter-sheet {
    @apply fixed inset-x-0 bottom-0 top-auto mx-auto mb-0 p-0 border-0 w-full max-w-xl rounded-t-2xl bg-white;
    max-height: 90dvh;
    color: var(--text-color);
    overflow: hidden;

    &::backdrop {
        background: rgb(8 23 43 / 48%);
    }
}

.sheet-header {
    @apply relative px-5 pt-7 pr-14;

    h2 {
        font-size: clamp(1.25rem, 6vw, 1.5rem);
    }

    .close-btn {
        @apply top-5 bg-transparent;
    }
}

.swipe {
    @apply absolute inset-0 flex justify-center pt-2.5 touch-none cursor-grab;

    &::before {
        content: '';
        @apply w-11 h-1 bg-slate-300 rounded-full;
    }
}

.actions {
    @apply flex flex-col gap-2 mx-5 border-t border-slate-200 pt-4;
    padding-bottom: calc(1rem + env(safe-area-inset-bottom));
}

@media (prefers-reduced-motion: no-preference) {
    .filter-sheet[open] {
        animation: slide-up .22s ease-out;
    }

    @keyframes slide-up {
        from { transform: translateY(100%); }
    }
}
</style>
