<script setup lang="ts">
const props = defineProps<{
    title: string;
    headingId: string;
}>();

const formOrigin = 'https://formdesigner.ru';
const frame = useTemplateRef<HTMLIFrameElement>('frame');
const frameHeight = ref<number>();

function registerFrame() {
    frame.value?.contentWindow?.postMessage(JSON.stringify({
        type: 'register',
        data: { id: props.headingId, url: location.origin + location.pathname, referrer: '' },
    }), formOrigin);
}

function resizeFrame(event: MessageEvent) {
    if (event.origin !== formOrigin || event.source !== frame.value?.contentWindow || typeof event.data !== 'string') return;

    try {
        const message = JSON.parse(event.data);
        const height = message?.data?.height;
        if (message?.type === props.headingId && Number.isFinite(height) && height > 0) {
            frameHeight.value = Math.ceil(height);
        }
    } catch {
        // Ignore unrelated messages from the embedded page.
    }
}

onMounted(() => {
    window.addEventListener('message', resizeFrame);
    onScopeDispose(() => window.removeEventListener('message', resizeFrame));
    // The cross-origin frame may already have loaded before Vue attached @load.
    if (frame.value?.contentDocument === null) registerFrame();
});
</script>

<template>
    <section class="contact-form" :aria-labelledby="headingId">
        <h2 :id="headingId">{{ title }}</h2>
        <p>Оставьте имя и телефон, и мы вам перезвоним.</p>
        <div
            class="contact-form__viewport mt-4 w-full max-w-[600px]"
            :style="frameHeight ? { '--frame-height': frameHeight + 'px' } : undefined"
        >
            <iframe
                ref="frame"
                src="https://formdesigner.ru/form/iframe/248343"
                title="Заказать обратный звонок в ProfiGlass"
                loading="lazy"
                class="block w-full"
                @load="registerFrame"
            ></iframe>
        </div>
    </section>
</template>

<style scoped lang="scss">
.contact-form {
    @include reading-text;
    container-type: inline-size;

    h2 {
        @include reading-heading;
        margin-top: 0;
    }

    &__viewport {
        --fallback-height: 333px;
        --footer-height: 25px;
        height: calc(var(--frame-height, var(--fallback-height)) - var(--footer-height));
        overflow: clip;

        @include xs-down {
            --fallback-height: 374px;
        }

        // The FormDesigner footer wraps to two lines on narrow screens.
        @container (max-width: 310px) {
            --footer-height: 38px;
        }

        iframe {
            height: var(--frame-height, var(--fallback-height));
        }
    }
}
</style>
