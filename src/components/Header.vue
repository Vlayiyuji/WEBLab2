<script setup>
import {computed,ref,watch} from 'vue';
import {RouterLink,useRouter} from 'vue-router';
import {Heart,Search,X} from 'lucide-vue-next';
import {mockProducts} from '../data/mockProducts';
import {useWishlistStore} from '../stores/wishlistStore';
import {useSearchStore} from '../stores/searchStore';
const wishlist=useWishlistStore(),search=useSearchStore(),router=useRouter(),text=ref(''),open=ref(false);
const suggestions=computed(()=>text.value.trim().length>=2?mockProducts.filter(p=>(p.title+' '+p.category+' '+p.description).toLowerCase().includes(text.value.toLowerCase())).slice(0,5):[]);
let timer;
watch(text,()=>{clearTimeout(timer);
timer=setTimeout(()=>{if(text.value.trim().length>=2)open.value=true},300)});
function submit(q = text.value) {
  const value = q.trim();

  open.value = false;

  if (!value) {
    text.value = '';

    search.setQuery('');

    router.push({ path: '/catalog' });

    return;

  }
  search.setQuery(value);

  search.addToHistory(value);

  router.push({ path: '/catalog', query: { q: value } });

}
</script>
<template>
<header class="site-header">
<div class="header-inner">
<RouterLink to="/" class="brand">
<span class="brand-mark">M</span>
<span>MineShop</span>
</RouterLink>
<nav class="desktop-nav">
<RouterLink to="/catalog">Каталог</RouterLink>
<RouterLink to="/about">О нас</RouterLink>
</nav>
<div class="search-wrap">
<form class="search-form" @submit.prevent="submit()">
<Search :size="18"/>
<input v-model="text" @focus="open=true" placeholder="Поиск товаров..." aria-label="Поиск товаров">
<button v-if="text" type="button" @click="text='';submit('')">
<X :size="16"/>
</button>
</form>
<div v-if="open&&(suggestions.length||search.history.length)" class="suggestions">
<button v-for="p in suggestions" :key="p.id" @click="text=p.title;submit(p.title)">{{p.title}} <small>{{p.price}} ₽</small>
</button>
<p v-if="!text&&search.history.length" class="history-title">История поиска</p>
<div v-if="!text" v-for="h in search.history" :key="h" class="history-row">
<button @click="text=h;submit(h)">{{h}}</button>
<button @click="search.removeFromHistory(h)">×</button>
</div>
<button v-if="!text&&search.history.length" class="clear-history" @click="search.clearHistory()">Очистить всю историю</button>
</div>
</div>
<RouterLink to="/wishlist" class="wishlist-link" aria-label="Избранное">
<Heart :size="21"/>
<span v-if="wishlist.count" class="count">{{wishlist.count}}</span>
</RouterLink>
</div>
</header>
</template>
