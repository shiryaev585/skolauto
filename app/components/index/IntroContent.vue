<script setup lang="ts">
const phoneHref = computed(() => contacts.phone.type + contacts.phone.value?.replace(/[()\-\s]/g, ''));
const addressHref = computed(() => contacts.address.href);
</script>

<template>
    <div class="intro__content container relative z-[1] w-full flex-col justify-between">
        <div class="intro__contacts">
            <p class="intro__brand uppercase">Профи Гласс</p>
            <address class="intro__address not-italic flex flex-col items-start">
                <a :href="addressHref" target="_blank" rel="noopener noreferrer" class="link-hover">
                    {{ contacts.address.value }}<span class="sr-only"> (на карте, в новой вкладке)</span>
                </a>
                <a :href="phoneHref" class="intro__phone link-hover underline underline-offset-4">
                    {{ contacts.phone.value }}
                </a>
            </address>
        </div>

        <div class="intro__message self-end text-right">
            <h1 id="intro-heading" class="intro__heading uppercase">
                <span class="intro__heading-first">Высшая лига</span>
                <span class="block">ремонта автостёкол</span>
            </h1>
            <p class="intro__tagline italic">
                … когда Ремонт не&nbsp;ремесло, а&nbsp;точная прикладная Наука.
            </p>
        </div>

        <ul role="list" class="intro__benefits flex flex-col">
            <li>
                <span class="block">придаём</span>
                <span class="block">
                    <span aria-hidden="true">✨&nbsp;</span>ПРОЧНОСТЬ трещинам до&nbsp;30&nbsp;МРа
                </span>
            </li>
            <li class="intro__benefit-offset self-end">
                <span class="block">возвращаем</span>
                <span class="block">
                    <span aria-hidden="true">✨&nbsp;</span>ПРОЗРАЧНОСТЬ сколам до&nbsp;98%
                </span>
            </li>
        </ul>

        <p class="intro__guarantee self-center text-center">
            Официальная ГАРАНТИЯ на&nbsp;ремонт
            <span class="underline underline-offset-4">сколов и&nbsp;трещин&nbsp;— <span class="whitespace-nowrap">1&nbsp;год</span></span>
        </p>
    </div>
</template>

<style scoped lang="scss">
.intro {
    &__content {
        @include reading-text(inherit);
        padding-block: 2rem 4rem;
    }

    &__brand {
        @include reading-heading(inherit);
        margin-top: 0;
    }

    &__address {
        gap: .25rem;
    }

    &__phone {
        color: #8eafff;
    }

    &__message {
        width: 100%;
        max-width: 48rem;
        margin-top: 2.5rem;
    }

    &__heading {
        @include reading-title(var(--brand-red));
        font-family: inherit;
    }

    &__heading-first {
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: .15em;
    }

    &__tagline {
        max-width: 35ch;
        margin-left: auto;
    }

    &__benefits {
        width: min(100%, 44rem);
        gap: 1em;
        margin-top: 1em;
    }

    &__benefit-offset {
        max-width: 92%;
    }

    &__guarantee {
        margin-top: 2.5rem;
        color: var(--brand-red);
    }

    @media (width < 1024px) {
        &__contacts {
            text-shadow: 0 1px 4px #061c43;
        }

        &__address,
        &__guarantee {
            text-wrap: balance;
        }
    }

    @media (min-width: 768px) {
        &__content {
            padding-top: 4rem;
        }
    }

    @media (min-width: 1024px) {
        &__message {
            position: relative;
            isolation: isolate;
            text-shadow: 0 1px 5px #020e28;

            &::before {
                content: '';
                position: absolute;
                inset: -55% -4rem;
                z-index: -1;
                background: radial-gradient(ellipse closest-side, rgb(1 15 43 / 70%) 16%, transparent);
                pointer-events: none;
            }
        }
    }
}
</style>
