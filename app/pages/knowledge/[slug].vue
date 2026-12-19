<script setup lang="ts">
const path = `/knowledge/${useRoute().params.slug}`;
const { data: article, error } = await useAsyncData(path, () =>
    queryCollection('knowledge').path(path).first(),
);
if (error.value) throw error.value;
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Article not found' });

const { title, description } = article.value;
useSeoMeta({
    title: `${title} | Профи Гласс`,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'article',
});
</script>

<template>
    <div class="page container pb-8">
        <KnowledgeBackLink />
        <KnowledgeArticle v-if="article" :article="article" />
        <KnowledgeBackLink />
    </div>
</template>
