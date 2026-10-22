<script setup>
import {computed} from 'vue';

import {RouterLink} from 'vue-router';

import ProductCard from '../components/ProductCard.vue';

import {mockProducts} from '../data/mockProducts';

import {useScrollPosition} from '../hooks/useScrollPosition';
const y = useScrollPosition();

const featured = computed(() => {
  const maxPopularity = Math.max(...mockProducts.map((product) => product.popularity ?? 0));

  return mockProducts.filter((product) => (product.popularity ?? 0) === maxPopularity);

});
</script>

<template>
<div>
<section class="home-banner">
<div class="banner-glow" :style="{transform:'translateY('+y*.2+'px)'}">
</div>
<div class="banner-content">
<p class="eyebrow">Мы открыты 24/7</p>
<h1>MineShop</h1>
<p>Блоки, руда, броня и редкости Minecraft.</p>
<RouterLink to="/catalog" class="primary-button">Исследовать каталог 
</RouterLink>
</div>
<div class="banner-cube">
</div>
</section>
<section class="page-container">
<div class="section-heading">
<div>
<p class="eyebrow">Выбор шахтёра</p>
<h2>Популярные товары</h2>
</div>
<RouterLink to="/catalog" class="text-link">Весь каталог</RouterLink>
</div>
<div class="product-grid">
<ProductCard v-for="(p,i) in featured" :key="p.id" :product="p" :index="i"/>
</div>
</section>
</div>
</template>
