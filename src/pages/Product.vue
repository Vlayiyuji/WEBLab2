<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
import { ArrowLeft, Heart, Trash2, Star } from 'lucide-vue-next'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Navigation } from 'swiper/modules'
import { getProductById } from '../data/mockProducts'
import { useWishlistStore } from '../stores/wishlistStore'

const route = useRoute(),
  router = useRouter(),
  wishlist = useWishlistStore(),
  product = computed(() => getProductById(route.params.id)),
  saved = computed(() => product.value && wishlist.isInWishlist(product.value.id)),
  modules = [Pagination, Navigation]

function back() {
  if (window.history.length > 1) router.back()
  else router.push('/catalog')
}

// 🔑 Сохраняем id товара перед уходом со страницы
onBeforeRouteLeave(() => {
  if (product.value) {
    sessionStorage.setItem('mineshop:lastProductId', product.value.id)
  }
})
</script>

<template>
  <section v-if="product" class="page-container product-page">
    <nav class="breadcrumbs">
      <RouterLink to="/">Главная</RouterLink> ›
      <RouterLink :to="{ path: '/catalog', query: { category: product.category } }">
        {{ product.category }}
      </RouterLink>
      › <span>{{ product.title }}</span>
    </nav>

    <button class="secondary-button back-button" @click="back">
      <ArrowLeft :size="16" /> Назад
    </button>

    <div class="product-detail">
      <div class="detail-gallery">
        <Swiper
          :modules="modules"
          :pagination="{ clickable: true }"
          navigation
          class="product-gallery"
        >
          <SwiperSlide v-for="img in product.images" :key="img">
            <img :src="img" :alt="product.title" />
          </SwiperSlide>
        </Swiper>
      </div>

      <div class="detail-info">
        <p class="category">{{ product.category }}</p>
        <h1>{{ product.title }}</h1>
        <p class="detail-rating">
          <Star fill="currentColor" :size="17" />
          {{ product.rating.toFixed(1) }}
          <span>· Популярность {{ product.popularity }}</span>
        </p>
        <p class="detail-description">{{ product.description }}</p>
        <strong class="detail-price">
          {{ product.price.toLocaleString('ru-RU') }} ₽
        </strong>
        <button
          class="primary-button"
          @click="
            saved
              ? wishlist.removeFromWishlist(product.id)
              : wishlist.addToWishlist(product)
          "
        >
          <Trash2 v-if="saved" :size="18" />
          <Heart v-else :size="18" />
          {{ saved ? 'Удалить из избранного' : 'В избранное' }}
        </button>
      </div>
    </div>
  </section>

  <section v-else class="page-container">
    <h1>Товар не найден</h1>
    <RouterLink to="/catalog" class="text-link">Вернуться в каталог</RouterLink>
  </section>
</template>