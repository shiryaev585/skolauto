export const articleSorts = {
    default: 'По умолчанию',
    title: 'По алфавиту',
    shortest: 'Сначала короткие',
};

export type ArticleSort = keyof typeof articleSorts;

const pluralRules = new Intl.PluralRules('ru');

export const articleCount = (count: number, accusative = false) => {
    const form = pluralRules.select(count);
    if (form === 'one') return count + (accusative ? ' статью' : ' статья');
    return count + (form === 'few' ? ' статьи' : ' статей');
};
