<script setup>
import {computed} from 'vue';
import {RouterLink} from 'vue-router';
import {Swiper,SwiperSlide} from 'swiper/vue';
import {Pagination} from 'swiper/modules';
import {Heart,Trash2,Star} from 'lucide-vue-next';
import {useWishlistStore} from '../stores/wishlistStore';
const props=defineProps({product:Object,index:{type:Number,default:0}}),wishlist=useWishlistStore(),saved=computed(()=>wishlist.isInWishlist(props.product.id)),modules=[Pagination]
</script>
<template>
<article class="product-card animate-fadeIn" :style="{animationDelay:Math.min(index,10)*35+'ms'}">
<RouterLink :to="'/product/'+product.id" target="_blank" rel="noopener noreferrer" class="card-image-link">
<Swiper :modules="modules" :pagination="{clickable:true}" :allow-touch-move="true" class="product-gallery product-gallery--card">
<SwiperSlide v-for="img in product.images" :key="img">
<img :src="img" :alt="product.title" loading="lazy">
</SwiperSlide>
</Swiper>
</RouterLink>
<div class="card-body">
<p class="category">{{product.category}}</p>
<RouterLink :to="'/product/'+product.id" target="_blank" rel="noopener noreferrer" class="card-title">{{product.title}}</RouterLink>
<p class="description">{{product.description}}</p>
<div class="card-meta">
<strong>{{product.price.toLocaleString('ru-RU')}} ₽</strong>
<span>
<Star :size="15" fill="currentColor"/> {{product.rating.toFixed(1)}}</span>
</div>
<button class="wishlist-button" :class="{saved}" @click="saved?wishlist.removeFromWishlist(product.id):wishlist.addToWishlist(product)">
<Trash2 v-if="saved" :size="16"/>
<Heart v-else :size="16"/>{{saved?'Удалить из избранного':'В избранное'}}</button>
</div>
</article>
</template>
