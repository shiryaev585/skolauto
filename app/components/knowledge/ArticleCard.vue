<script setup lang="ts">
import type { KnowledgeCollectionItem } from '@nuxt/content';

defineProps<{
    article: Pick<KnowledgeCollectionItem, 'path' | 'title' | 'description' | 'image'>;
    featured: boolean;
}>();
</script>

<template>
    <NuxtLink
        :to="article.path"
        no-prefetch
        class="article-card"
        :class="{
            'article-card--featured': featured,
            'article-card--fracture': featured && !article.image,
        }"
    >
        <img v-if="article.image" :src="article.image" class="article-card__image" alt="" />
        <div class="article-card__body">
            <h2>{{ article.title }}</h2>
            <p>{{ article.description }}</p>
            <span class="article-card__action">
                Читать статью
                <svg aria-hidden="true" width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="var(--brand-red)" stroke-width="1.8">
                    <path d="M1 8H24M17 1l7 7-7 7" />
                </svg>
            </span>
        </div>
    </NuxtLink>
</template>

<style lang="scss" scoped>
.article-card {
    display: flex;
    flex-direction: column;
    border: 1px solid #dbe3ec;
    background: white;
    color: #172944;

    &:hover {
        border-color: #8194ab;
    }

    &__image {
        width: 100%;
        aspect-ratio: 2;
        object-fit: contain;
        background: #edf4fb;
    }

    &__body {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 1.5rem;

        h2 {
            font-size: 1.625rem;
            line-height: 1.25;
            text-wrap: balance;
        }

        p {
            margin: .75rem 0 1.5rem;
            color: var(--text-color);
        }
    }

    &__action {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: .75rem;
        margin-top: auto;
    }

    &--featured {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        grid-column: 1 / -1;
        flex-direction: row-reverse;
        border: none;
        color: white;
        background: radial-gradient(ellipse 52% 145% at 76% 51%, #245582, #102d51 54%, #081d3d);

        .article-card__image {
            width: 40%;
        }

        .article-card__body {
            margin-right: auto;
            max-width: 62%;
            padding: clamp(2rem, 4vw, 3.5rem);
            justify-content: center;

            h2 {
                font-weight: 400;
                font-size: clamp(1.75rem, 3.25vw, 2.875rem);
            }

            p {
                color: #e0eafa;
                font-size: clamp(1rem, 1.5vw, 1.1875rem);
                max-width: 29em;
                margin-bottom: 2rem;
            }
        }

        .article-card__action {
            margin-top: 0;
            justify-content: flex-start;
            font-weight: bold;
        }
    }

    &--fracture::before {
        content: '';
        position: absolute;
        inset: 0 0 0 42%;
        z-index: -1;
        background: url('/images/knowledge/fracture.svg') center / cover;
        mask-image: linear-gradient(90deg, transparent, black 32%);
    }

    @media (max-width: 639px) {
        &--fracture {
            &::before {
                inset: -1.5rem -18% auto auto;
                width: 75%;
                height: 12.5rem;
                mask-image: radial-gradient(ellipse 48% 49% at 54% 46%, black 5%, transparent);
            }

            h2 {
                max-width: 68%;
            }
        }

        &--featured {
            flex-direction: column;

            .article-card__image {
                width: 100%;
            }

            .article-card__body {
                max-width: 100%;
                padding: 1.5rem;
            }
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        svg {
            transition: transform .2s;
        }

        &:hover svg {
            transform: translateX(4px);
        }
    }
}
</style>
