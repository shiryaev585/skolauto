<script setup lang="ts">
import { articleCount, articleSorts, type ArticleSort } from '~/utils/knowledge';

const { data: articles, error } = await useAsyncData('knowledge', () =>
    queryCollection('knowledge')
        .order('featured', 'DESC')
        .order('order', 'ASC')
        .order('path', 'ASC')
        .select('path', 'title', 'description', 'image', 'topics', 'wordCount')
        .all(),
);
if (error.value) throw error.value;

const defaultFilters = (): { topics: string[]; sort: ArticleSort } => {
    return { topics: [], sort: 'default' };
};

const filters = useState('knowledge-filters', defaultFilters);
const draft = ref(defaultFilters());
const activeCount = computed(() => filters.value.topics.length + Number(filters.value.sort !== 'default'));

const topicCounts = computed(() => {
    const counts = new Map<string, number>();
    for (const article of articles.value ?? []) {
        for (const topic of new Set(article.topics)) {
            counts.set(topic, (counts.get(topic) ?? 0) + 1);
        }
    }
    return counts;
});

const matchingArticles = (topics: string[]) => {
    return (articles.value ?? []).filter(article =>
        !topics.length || topics.some(topic => article.topics?.includes(topic)),
    );
};

const results = computed(() => {
    const { topics, sort } = filters.value;
    const matches = matchingArticles(topics);
    if (sort === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    if (sort === 'shortest') matches.sort((a, b) => (a.wordCount ?? 0) - (b.wordCount ?? 0));
    return matches;
});

const applyFilters = () => {
    filters.value = draft.value;
    window.scrollTo(0, 0);
};

const title = 'База знаний | Профи Гласс';
const description = 'Статьи о физике разрушения автостекла и ремонте сколов и трещин.';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' });
</script>

<template>
    <div class="page container pb-16">
        <div class="section-top-offset flex items-baseline gap-4 mb-6">
            <h1>База знаний</h1>
            <span class="text-sm text-slate-600 tabular-nums" role="status">{{ articleCount(results.length) }}</span>
        </div>

        <KnowledgeFilterFields
            v-model:topics="filters.topics"
            v-model:sort="filters.sort"
            :counts="topicCounts"
            class="hidden lg:flex mb-6"
        />
        <div v-if="activeCount" class="flex flex-wrap gap-2 mb-4 lg:hidden">
            <button
                v-for="topic in filters.topics"
                :key="topic"
                class="applied"
                :aria-label="'Убрать тему «' + topic + '»'"
                @click="filters.topics = filters.topics.filter(item => item !== topic)"
            >
                {{ topic }}
            </button>
            <button
                v-if="filters.sort !== 'default'"
                class="applied"
                aria-label="Вернуть сортировку по умолчанию"
                @click="filters.sort = 'default'"
            >
                {{ articleSorts[filters.sort] }}
            </button>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <KnowledgeArticleCard
                v-for="(article, index) in results"
                :key="article.path"
                :article="article"
                :featured="!activeCount && index === 0"
            />
        </div>

        <KnowledgeFilterSheet
            :active-count="activeCount"
            :result-count="matchingArticles(draft.topics).length"
            @open="draft = { topics: [...filters.topics], sort: filters.sort }"
            @reset="draft = defaultFilters()"
            @apply="applyFilters"
        >
            <KnowledgeFilterFields
                v-model:topics="draft.topics"
                v-model:sort="draft.sort"
                :counts="topicCounts"
            />
        </KnowledgeFilterSheet>
    </div>
</template>

<style lang="scss" scoped>
h1 {
    @include reading-title;
    margin-bottom: 0;
}

.applied {
    @apply flex items-center gap-2 bg-slate-200 rounded px-3 min-h-11 text-sm;

    &::after {
        content: '×';
        font-size: 1.25rem;
    }
}
</style>
