<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination } from 'swiper/modules'
import { Heart, Trash2, Star, X, Eye } from 'lucide-vue-next'
import { useWishlistStore } from '../stores/wishlistStore'

const props = defineProps({
  product: Object,
  index: { type: Number, default: 0 },
})

const wishlist = useWishlistStore()
const saved = computed(() => wishlist.isInWishlist(props.product.id))
const modules = [Pagination]
const previewOpen = ref(false)

function openPreview() {
  previewOpen.value = true
}

function closePreview() {
  previewOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape') closePreview()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <article
   class="product-card animate-fadeIn"
   :data-product-id="product.id"
   :style="{ animationDelay: Math.min(index, 10) * 35 + 'ms' }"
  >
    <div class="card-image-link">
      <Swiper
        :modules="modules"
        :pagination="{ clickable: true }"
        :allow-touch-move="true"
        class="product-gallery product-gallery--card"
      >
        <SwiperSlide v-for="img in product.images" :key="img">
          <img :src="img" :alt="product.title" loading="lazy">
        </SwiperSlide>
      </Swiper>

      <button
        class="preview-trigger"
        type="button"
        @click="openPreview"
        :aria-label="'Быстрый просмотр: ' + product.title"
      >
        <Eye :size="17" />
        Быстрый просмотр
      </button>
    </div>

    <div class="card-body">
      <p class="category">{{ product.category }}</p>

      <RouterLink
       :to="'/product/' + product.id"
       class="card-title"
       @click="sessionStorage.setItem('mineshop:lastProductId', product.id)"
      >
        {{ product.title }}
      </RouterLink>

      <p class="description">{{ product.description }}</p>

      <div class="card-meta">
        <strong>{{ product.price.toLocaleString('ru-RU') }} ₽</strong>
        <span>
          <Star :size="15" fill="currentColor" />
          {{ product.rating.toFixed(1) }}
        </span>
      </div>

      <button
        class="wishlist-button"
        :class="{ saved }"
        type="button"
        @click="
          saved
            ? wishlist.removeFromWishlist(product.id)
            : wishlist.addToWishlist(product)
        "
      >
        <Trash2 v-if="saved" :size="16" />
        <Heart v-else :size="16" />
        {{ saved ? 'Удалить из избранного' : 'В избранное' }}
      </button>
    </div>
  </article>

  <Teleport to="body">
    <div
      v-if="previewOpen"
      class="product-preview-overlay"
      @click.self="closePreview"
    >
      <section
        class="product-preview-modal"
        role="dialog"
        aria-modal="true"
        :aria-label="'Предварительный просмотр: ' + product.title"
      >
        <button
          class="preview-close"
          type="button"
          aria-label="Закрыть просмотр"
          @click="closePreview"
        >
          <X :size="22" />
        </button>

        <div class="preview-image">
          <img
            :src="product.images[0]"
            :alt="product.title"
          />
        </div>

        <div class="preview-info">
          <p class="category">{{ product.category }}</p>
          <h2>{{ product.title }}</h2>

          <p class="preview-rating">
            <Star :size="17" fill="currentColor" />
            {{ product.rating.toFixed(1) }}
          </p>

          <p class="preview-description">
            {{ product.description }}
          </p>

          <strong class="preview-price">
            {{ product.price.toLocaleString('ru-RU') }} ₽
          </strong>

          <button
            class="wishlist-button"
            :class="{ saved }"
            type="button"
            @click="
              saved
                ? wishlist.removeFromWishlist(product.id)
                : wishlist.addToWishlist(product)
            "
          >
            <Trash2 v-if="saved" :size="17" />
            <Heart v-else :size="17" />
            {{ saved ? 'Удалить из избранного' : 'В избранное' }}
          </button>

          <RouterLink
            class="primary-button preview-details"
            :to="'/product/' + product.id"
            @click="closePreview"
          >
            Подробнее о товаре
          </RouterLink>
        </div>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.card-image-link {
  position: relative;
  display: block;
}

.preview-trigger {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: max-content;
  max-width: calc(100% - 20px);
  padding: 10px 14px;
  border: 1px solid #57534e;
  border-radius: 10px;
  background: #1c1917;
  color: #fff;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  transition: opacity .2s, background .2s;
}

.card-image-link:hover .preview-trigger,
.preview-trigger:focus-visible {
  opacity: 1;
}

.preview-trigger:hover {
  background: #047857;
}

.product-preview-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgb(0 0 0 / 75%);
  backdrop-filter: blur(5px);
  overflow-y: auto;
}

.product-preview-modal {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  width: min(760px, 100%);
  max-height: min(620px, 90vh);
  overflow-y: auto;
  border: 1px solid #44403c;
  border-radius: 18px;
  background: #1c1917;
  color: #fafaf9;
  box-shadow: 0 24px 80px rgb(0 0 0 / 50%);
}

.preview-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 5;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid #57534e;
  border-radius: 50%;
  background: #292524;
  color: #fff;
  cursor: pointer;
}

.preview-image {
  display: grid;
  place-items: center;
  min-height: 320px;
  padding: 30px;
  background: #292524;
}

.preview-image img {
  display: block;
  width: 100%;
  max-height: 400px;
  object-fit: contain;
}

.preview-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 36px 28px;
}

.preview-info h2 {
  margin: 0;
  font-size: clamp(20px, 3vw, 28px);
  line-height: 1.3;
}

.preview-rating {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  color: #fbbf24;
}

.preview-description {
  margin: 0;
  color: #d6d3d1;
  line-height: 1.7;
}

.preview-price {
  font-size: 26px;
  color: #34d399;
}

.preview-info .wishlist-button,
.preview-details {
  width: 100%;
  justify-content: center;
  text-align: center;
}

.preview-details {
  display: flex;
  align-items: center;
  text-decoration: none;
}

@media (hover: none) {
  .preview-trigger {
    opacity: 1;
  }
}

@media (max-width: 600px) {
  .product-preview-overlay {
    padding: 12px;
  }

  .product-preview-modal {
    grid-template-columns: minmax(0, 1fr);
    max-height: 88vh;
  }

  .preview-image {
    min-height: 190px;
    padding: 24px;
  }

  .preview-image img {
    max-height: 220px;
  }

  .preview-info {
    gap: 12px;
    padding: 22px;
  }
}
</style>
