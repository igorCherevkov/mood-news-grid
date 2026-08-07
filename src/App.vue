<template>
  <div class="app">
    <site-header v-model="query" />

    <main class="container app__main">
      <h1 class="app__heading h1">Картины эпохи Возрождения</h1>

      <ul v-if="filteredProducts.length" class="product-grid">
        <product-card
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          :status="getStatus(product.id)"
          @open="openModal"
          @buy="buy"
        />
      </ul>
    </main>

    <site-footer />

    <product-modal
      :product="activeProduct"
      :status="activeProduct ? getStatus(activeProduct.id) : 'idle'"
      @close="closeModal"
      @buy="buy"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import ProductCard from "./components/ProductCard.vue";
import ProductModal from "./components/ProductModal.vue";
import products from "./data/products";
import type { BuyStatus, Product, StatusMap } from "./types";

const STORAGE_KEY = "banki-shop:cart-state";
const PROCESSING_DELAY = 2000;

export default defineComponent({
  name: "App",
  components: { SiteHeader, SiteFooter, ProductCard, ProductModal },
  data() {
    return {
      products,
      query: "",
      statuses: {} as StatusMap,
      activeProduct: null as Product | null,
    };
  },
  computed: {
    filteredProducts(): Product[] {
      const q = this.query.trim().toLowerCase();

      if (!q) return this.products;

      return this.products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.artist.toLowerCase().includes(q),
      );
    },
  },
  created() {
    this.loadStatuses();
  },
  methods: {
    getStatus(id: number): BuyStatus {
      return this.statuses[id] || "idle";
    },

    buy(id: number): void {
      const product = this.products.find((p) => p.id === id);
      if (!product || !product.available) return;
      if (this.getStatus(id) !== "idle") return;

      this.$set(this.statuses, id, "processing");
      this.persistStatuses();

      window.setTimeout(() => {
        this.$set(this.statuses, id, "in_cart");
        this.persistStatuses();
      }, PROCESSING_DELAY);
    },

    openModal(product: Product): void {
      this.activeProduct = product;
    },

    closeModal(): void {
      this.activeProduct = null;
    },

    loadStatuses(): void {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw) as StatusMap;

        Object.keys(saved).forEach((id) => {
          if (saved[Number(id)] === "in_cart") {
            this.$set(this.statuses, Number(id), "in_cart");
          }
        });
      } catch {}
    },

    persistStatuses(): void {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.statuses));
      } catch {}
    },
  },
});
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

@supports (min-height: 100dvh) {
  .app {
    min-height: 100dvh;
  }
}

.app__main {
  flex: 1 0 auto;
  padding-top: 45px;
  padding-bottom: 24px;
}

.app__heading {
  color: var(--color-text);
  margin-bottom: 39px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 32px 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}

@media (max-width: 1280px) {
  .product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 990px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 16px;
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
}
</style>
