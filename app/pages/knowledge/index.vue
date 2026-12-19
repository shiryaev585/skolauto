<script setup lang="ts">
const { data: articles, error } = await useAsyncData('knowledge', () =>
    queryCollection('knowledge').select('path', 'title', 'description', 'image').all(),
);
if (error.value) throw error.value;

const title = 'База знаний | Профи Гласс';
const description = 'Статьи о физике разрушения автостекла и ремонте сколов и трещин.';
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' });
</script>

<template>
    <div class="page container pb-16">
        <h1 class="section-heading text-center text-[#172944] mt-8 lg:mt-12 mb-6 lg:mb-10">База знаний</h1>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <KnowledgeArticleCard
                v-for="(article, index) in articles"
                :key="article.path"
                :article="article"
                :featured="index === 0"
            />
        </div>
    </div>
</template>
