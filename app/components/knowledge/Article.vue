<script setup lang="ts">
import type { KnowledgeCollectionItem } from '@nuxt/content';

const props = defineProps<{ article: KnowledgeCollectionItem }>();
const headings = computed(() => props.article.body.toc?.links);
const activeHeading = shallowRef(headings.value?.[0]?.id);
const articleElement = useTemplateRef<HTMLElement>('articleElement');

const updateActiveHeading = (): void => {
    const links = headings.value;
    if (!links?.length) return;

    // Keep the reading line near the top even when several short sections fit on screen.
    const readingLine = Math.min(280, Math.max(96, window.innerHeight / 3));
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let active = links[0];
    if (atBottom && window.scrollY > 0) {
        active = links[links.length - 1];
    } else {
        for (const link of links) {
            const heading = document.getElementById(link.id);
            if (!heading) continue;
            if (heading.getBoundingClientRect().top > readingLine) break;
            active = link;
        }
    }
    activeHeading.value = active?.id;
}

onMounted(() => {
    if (!articleElement.value || !headings.value?.length) return;

    const observer = new ResizeObserver(updateActiveHeading);
    observer.observe(articleElement.value);
    window.addEventListener('scroll', updateActiveHeading, { passive: true });
    window.addEventListener('resize', updateActiveHeading);
    updateActiveHeading();

    onScopeDispose(() => {
        observer.disconnect();
        window.removeEventListener('scroll', updateActiveHeading);
        window.removeEventListener('resize', updateActiveHeading);
    });
});
</script>

<template>
    <div class="reading">
        <article ref="articleElement" class="reading__article">
            <h1 class="reading__title">{{ article.title }}</h1>
            <img
                v-if="article.image"
                :src="article.image"
                :alt="article.imageAlt || ''"
                class="w-full max-h-[28rem] object-contain bg-slate-100 mb-6"
            />
            <ContentRenderer :value="article" class="reading__text" />
            <KnowledgeDiscussion />
        </article>
        <nav v-if="headings?.length" aria-label="В этой статье" class="reading__contents hidden lg:block">
            <h2 class="text-xl mb-4">В этой статье</h2>
            <a
                v-for="heading in headings"
                :key="heading.id"
                :href="`#${heading.id}`"
                :aria-current="activeHeading === heading.id ? 'location' : undefined"
            >
                {{ heading.text }}
            </a>
        </nav>
    </div>
</template>

<style lang="scss" scoped>
.reading {
    display: flex;
    align-items: flex-start;
    gap: 6%;
    color: #172944;

    &__article {
        width: 100%;
        max-width: 48rem;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    &__title {
        @include reading-title;
    }

    &__contents {
        position: sticky;
        top: calc(var(--header-height) + 2rem);
        flex: 0 0 25%;
        margin-top: 5rem;

        a {
            display: block;
            border-left: 2px solid #dce5ef;
            padding: .625rem 0 .625rem 1rem;
            line-height: 1.45;
            color: #465873;

            &:hover, &:focus-visible, &[aria-current="location"] {
                color: #172944;
            }

            &[aria-current="location"] {
                border-color: var(--brand-red);
            }
        }
    }

    &__text {
        @include reading-text;

        :deep(p) {
            margin-bottom: 1em;
        }

        :deep(h2), :deep(h3) {
            @include reading-heading;
        }

        :deep(p > em:only-child) {
            font-weight: bold;
        }

        :deep(blockquote) {
            margin-top: 1.3em;
            padding: 1em 1.15em;
            border-left: 3px solid var(--brand-red);
            background: #edf2f8;

            p:last-child {
                margin-bottom: 0;
            }
        }

        :deep(ul), :deep(ol) {
            margin: 1em 0;
            padding-left: 1.5em;
            list-style: revert;
        }

        :deep(p a), :deep(li a) {
            text-decoration: underline;
            text-underline-offset: .2em;
        }
    }
}
</style>
