<script setup>
import {computed,ref,watch} from 'vue';
import {useRoute,useRouter} from 'vue-router';
import {CATEGORIES,mockProducts} from '../data/mockProducts';
import ProductCard from '../components/ProductCard.vue';
import {useFilterStore} from '../stores/filterStore';
import {useSearchStore} from '../stores/searchStore';
const route=useRoute(),router=useRouter(),filters=useFilterStore(),search=useSearchStore(),limit=ref(8),gridMode=ref('grid'),query=computed(()=>String(route.query.q ?? search.query ?? '').trim().toLowerCase());
watch(()=>route.query.category,v=>{filters.categories=v?[String(v)]:[]},{immediate:true});
watch(()=>route.query.q,v=>{search.setQuery(v ? String(v) : '');
limit.value=8},{immediate:true});
const filtered=computed(()=>{let a=mockProducts.filter(p=>(!filters.categories.length||filters.categories.includes(p.category))&&(!query.value||(p.title+' '+p.description+' '+p.category).toLowerCase().includes(query.value)));
if(filters.sort==='rating')a.sort((x,y)=>y.rating-x.rating);
else if(filters.sort==='price-asc')a.sort((x,y)=>x.price-y.price);
else if(filters.sort==='price-desc')a.sort((x,y)=>y.price-x.price);
else a.sort((x,y)=>y.popularity-x.popularity);
return a}),visible=computed(()=>filtered.value.slice(0,limit.value));
function toggle(c) {
  filters.toggleCategory(c);

  limit.value = 8;

  router.replace({
    query: {
      ...route.query,
      category: filters.categories.length === 1 ? filters.categories[0] : undefined,
    },
  });

}
function resetSearch() {
  search.setQuery('');

  limit.value = 8;

  router.push({ path: '/catalog', query: route.query.category ? { category: route.query.category } : {} });

}
</script>
<template>
<section class="page-container catalog-page">
<div class="page-title">
<p class="eyebrow">Найди свой лут</p>
<h1>Каталог товаров</h1>
<p>Блоки, инструменты и редкие предметы из Minecraft.</p>
</div>
<div class="catalog-toolbar">
<div class="category-filters">
<label v-for="c in CATEGORIES" :key="c">
<input type="checkbox" :checked="filters.categories.includes(c)" @change="toggle(c)">{{c}}</label>
</div>
<div class="sort-tools">
<label>Сортировка <select v-model="filters.sort">
<option value="popularity">Популярность</option>
<option value="rating">Рейтинг</option>
<option value="price-asc">Цена: по возрастанию</option>
<option value="price-desc">Цена: по убыванию</option>
</select>
</label>
<span>{{filtered.length}} товаров</span>
<button class="grid-toggle hidden lg:inline-flex" type="button" @click="gridMode = gridMode === 'grid' ? 'list' : 'grid'">{{gridMode === 'grid' ? '▦ Сетка' : '☷ Список'}}</button>
</div>
</div>
<p v-if="query" class="search-result">Результаты поиска: «{{route.query.q}}» <button @click="resetSearch">Сбросить</button>
</p>
<div v-if="visible.length" class="product-grid" :class="{ 'product-grid--list': gridMode === 'list' }">
<ProductCard v-for="(p,i) in visible" :key="p.id" :product="p" :index="i"/>
</div>
<div v-else class="empty-state">
<h2>Ничего не найдено</h2>
<p>Попробуйте изменить запрос или фильтры.</p>
</div>
<div v-if="visible.length<filtered.length" class="load-more">
<button class="primary-button" @click="limit*=2">Показать ещё ({{Math.min(limit,filtered.length)}} из {{filtered.length}})</button>
</div>
</section>
</template>
