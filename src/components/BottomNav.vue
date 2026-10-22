<script setup>
import {RouterLink} from 'vue-router';
import {Home,LayoutGrid,Heart,Info} from 'lucide-vue-next'
</script>
<template>
<nav class="bottom-nav">
<RouterLink to="/">
<Home :size="20"/>Главная</RouterLink>
<RouterLink to="/catalog">
<LayoutGrid :size="20"/>Каталог</RouterLink>
<RouterLink to="/wishlist">
<Heart :size="20" aria-label="Избранное"/>
</RouterLink>
<RouterLink to="/about">
<Info :size="20"/>О нас</RouterLink>
</nav>
</template>
