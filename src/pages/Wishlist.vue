<script setup>
import {useRouter} from 'vue-router';
import {ArrowLeft,Trash2} from 'lucide-vue-next';
import {useWishlistStore} from '../stores/wishlistStore';
import ProductCard from '../components/ProductCard.vue';
const wishlist=useWishlistStore(),router=useRouter();
function back(){if(window.history.length>1)router.back();
else router.push('/catalog')}
</script>
<template>
<section class="page-container wishlist-page">
<div class="section-heading">
<div>
<p class="eyebrow">Твои находки</p>
<h1>Избранное <span class="muted">({{wishlist.count}})</span>
</h1>
</div>
<button class="secondary-button" @click="back">
<ArrowLeft :size="16"/> Назад</button>
</div>
<div v-if="wishlist.items.length" class="wishlist-actions">
<button class="danger-button" @click="wishlist.clearWishlist()">
<Trash2 :size="16"/> Очистить всё избранное</button>
</div>
<div v-if="wishlist.items.length" class="product-grid">
<ProductCard v-for="(p,i) in wishlist.items" :key="p.id" :product="p" :index="i"/>
</div>
<div v-else class="empty-state">
<div class="empty-icon">♡</div>
<h2>Пока ничего нет</h2>
<p>Добавляйте понравившиеся блоки и предметы, чтобы не потерять их.</p>
<RouterLink to="/catalog" class="primary-button">Перейти в каталог</RouterLink>
</div>
</section>
</template>
