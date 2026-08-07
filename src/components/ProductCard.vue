<template>
  <li
    class="product-card"
    :class="{ 'product-card--sold': !product.available }"
  >
    <button
      class="product-card__media"
      type="button"
      :aria-label="`Подробнее: ${product.title}`"
      @click="$emit('open', product)"
    >
      <img :src="product.images[0]" :alt="product.title" loading="lazy" />
    </button>

    <div class="product-card__container">
      <div class="product-card__body">
        <h3 class="product-card__title h2" @click="$emit('open', product)">
          {{ product.title }}
        </h3>
        <p class="product-card__artist h2">{{ product.artist }}</p>
      </div>

      <div class="product-card__footer">
        <template v-if="product.available">
          <div class="product-card__price">
            <span v-if="product.oldPrice" class="product-card__old-price h6"
              >{{ formatPrice(product.oldPrice) }} $</span
            >
            <span class="product-card__price-value h3"
              >{{ formatPrice(product.price) }} $</span
            >
          </div>
          <buy-button :status="status" @buy="$emit('buy', product.id)" />
        </template>
        <p v-else class="product-card__sold-note h3">Продана на аукционе</p>
      </div>
    </div>
  </li>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";

import BuyButton from "./BuyButton.vue";
import { formatPrice } from "../utils/format";
import type { BuyStatus, Product } from "../types";

export default defineComponent({
  name: "ProductCard",
  components: { BuyButton },
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
    status: {
      type: String as PropType<BuyStatus>,
      default: "idle",
    },
  },
  methods: { formatPrice },
});
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
  list-style: none;
}

.product-card__container {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid var(--color-border);
  padding: 24px;
}

.product-card__media {
  display: block;
  width: 100%;
  border: none;
  padding: 0;
  background: var(--color-bg-alt);
  cursor: pointer;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.2s ease;
}

.product-card__media:hover {
  box-shadow: var(--shadow-card-hover);
}

.product-card__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: fill;
  transition: transform 0.3s ease;
}

.product-card__media:hover img {
  transform: scale(1.03);
}

.product-card__body {
  min-width: 0;
}

.product-card__title {
  cursor: pointer;
}

.product-card__title:hover {
  color: var(--color-btn-cart);
}

.product-card__artist {
  margin-top: 4px;
}

.product-card__footer {
  margin-top: auto;
  padding-top: 23px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-card__price {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.product-card__old-price {
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.product-card__price-value {
  color: var(--color-text);
}

.product-card__footer .buy-btn {
  flex: 0 0 auto;
  width: 118px;
  padding: 0 8px;
}

.product-card__sold-note {
  display: flex;
  align-items: center;
  min-height: 48px;
  color: var(--color-text-muted);
}

.product-card--sold .product-card__media {
  opacity: 0.55;
  filter: grayscale(0.3);
}

.product-card--sold .product-card__title,
.product-card--sold .product-card__artist {
  color: var(--color-text-muted);
}

.product-card--sold .product-card__title:hover {
  color: var(--color-text-muted);
}

.product-card__media:focus-visible,
.product-card__title:focus-visible {
  outline: 2px solid var(--color-btn-cart);
  outline-offset: 2px;
}

@media (max-width: 480px) {
  .product-card__body {
    padding-top: 16px;
  }

  .product-card__footer {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding-top: 12px;
  }

  .product-card__price {
    flex-direction: row;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 8px;
  }

  .product-card__footer .buy-btn {
    width: 100%;
    text-align: center;
    padding: 12px;
  }
}
</style>
