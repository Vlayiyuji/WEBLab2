<script setup>
import {computed,ref,watch} from 'vue';
import {RouterLink,useRouter} from 'vue-router';
import {Heart,Search,X} from 'lucide-vue-next';
import {mockProducts} from '../data/mockProducts';
import {useWishlistStore} from '../stores/wishlistStore';
import {useSearchStore} from '../stores/searchStore';
const wishlist=useWishlistStore(),search=useSearchStore(),router=useRouter(),text=ref(''),open=ref(false);
const suggestions = computed(() => {
  const value = text.value.trim().toLowerCase();

  if (!value) return [];

  const found = mockProducts
    .map(p => {
      const title = p.title.toLowerCase();
      const category = p.category.toLowerCase();
      const description = p.description.toLowerCase();

      // Позиция совпадения в названии
      const titleIndex = title.indexOf(value);

      // Позиция совпадения в категории и описании
      const otherIndex = (category + ' ' + description).indexOf(value);

      return {
        ...p,
        priority:
          titleIndex === 0 ? 1 :
          titleIndex > 0 ? 2 :
          otherIndex >= 0 ? 3 : 4
      };
    })
    .filter(p => p.priority < 4)
    .sort((a, b) => a.priority - b.priority);

  if (found.length === 0) {
    return [{
      id: 'not-found',
      title: 'Ничего не найдено',
      isPlaceholder: true
    }];
  }

  return found.slice(0, 5);
});
let timer;

watch(text, () => {
  clearTimeout(timer);

  if (!text.value.trim()) {
    open.value = false;
    return;
  }

  open.value = true;
});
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

    <input
      v-model="text"
      @focus="open=true"
      placeholder="Поиск товаров..."
      aria-label="Поиск товаров"
    >

    <button
      v-if="text"
      type="button"
      @click="text='';submit('')"
    >
      <X :size="16"/>
    </button>
  </form>

  <div
    v-if="open && (suggestions.length || (!text && search.history.length))"
    class="suggestions"
  >

    <!-- Подсказки товаров -->
    <template v-if="text.trim()">

      <template v-for="p in suggestions" :key="p.id">

        <!-- Обычный товар -->
        <button
          v-if="!p.isPlaceholder"
          type="button"
          @click="text=p.title;submit(p.title)"
        >
          {{ p.title }}
          <small>{{ p.price }} ₽</small>
        </button>

        <!-- Специальный элемент -->
        <div
          v-else
          class="no-results"
        >
          {{ p.title }}
        </div>

      </template>

    </template>

    <!-- История поиска -->
    <template v-else-if="search.history.length">

      <p class="history-title">История поиска</p>

      <div
        v-for="h in search.history"
        :key="h"
        class="history-row"
      >
        <button @click="text=h;submit(h)">
          {{ h }}
        </button>

        <button @click="search.removeFromHistory(h)">
          ×
        </button>
      </div>

      <button
        class="clear-history"
        @click="search.clearHistory()"
      >
        Очистить всю историю
      </button>

    </template>
  </div>
</div>
<RouterLink to="/wishlist" class="wishlist-link" aria-label="Избранное">
  <Heart :size="21"/>
  <span v-if="wishlist.count" class="count">
    {{ wishlist.count }}
  </span>
</RouterLink>
</div>
</header>
</template>

<style scoped>
.no-results {
  display: block;
  width: 100%;
  padding: 12px 14px;
  color: #888;
  text-align: center;
  font-size: 13px;
  cursor: default;
  user-select: none;
}
</style>