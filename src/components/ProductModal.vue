<template>
  <transition name="modal-fade">
    <div v-if="product" class="modal-overlay" @click.self="$emit('close')">
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        :aria-label="product.title"
      >
        <button
          class="modal__close"
          type="button"
          aria-label="Закрыть"
          @click="$emit('close')"
        >
          &times;
        </button>

        <div class="modal__content">
          <div class="modal__media">
            <image-slider :images="product.images" :alt="product.title" />
          </div>

          <div class="modal__info">
            <div class="modal__body">
              <h2 class="modal__title h1">{{ product.title }}</h2>
              <p class="modal__artist h5">{{ product.artist }}</p>
              <p class="modal__description h5">{{ product.description }}</p>

              <p v-if="!product.available" class="modal__sold-note h3">
                Продана на аукционе
              </p>
            </div>

            <div v-if="product.available" class="modal__footer">
              <div class="modal__price">
                <span v-if="product.oldPrice" class="modal__old-price h6">
                  {{ formatPrice(product.oldPrice) }} $
                </span>
                <span class="modal__price-value h1">
                  {{ formatPrice(product.price) }} $
                </span>
              </div>
              <buy-button :status="status" @buy="$emit('buy', product.id)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";

import ImageSlider from "./ImageSlider.vue";
import BuyButton from "./BuyButton.vue";
import { formatPrice } from "../utils/format";
import type { BuyStatus, Product } from "../types";

export default defineComponent({
  name: "ProductModal",
  components: { ImageSlider, BuyButton },
  props: {
    product: {
      type: Object as PropType<Product | null>,
      default: null,
    },
    status: {
      type: String as PropType<BuyStatus>,
      default: "idle",
    },
  },
  watch: {
    product(value: Product | null) {
      if (value) {
        document.addEventListener("keydown", this.onKeydown);
        document.body.style.overflow = "hidden";
      } else {
        document.removeEventListener("keydown", this.onKeydown);
        document.body.style.overflow = "";
      }
    },
  },
  beforeDestroy() {
    document.removeEventListener("keydown", this.onKeydown);
    document.body.style.overflow = "";
  },
  methods: {
    formatPrice,

    onKeydown(e: KeyboardEvent): void {
      if (e.key === "Escape") {
        this.$emit("close");
      }
    },
  },
});
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(27, 22, 18, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.modal {
  position: relative;
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-modal);
  padding: 24px;
}

.modal__close {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: 18px;
  line-height: 1;
  color: var(--color-text);
  transition: border-color 0.15s ease, color 0.15s ease,
    background-color 0.15s ease;
}

.modal__close:hover {
  border-color: var(--color-btn-cart);
  color: var(--color-btn-cart);
}

.modal__content {
  display: flex;
  gap: 48px;
}

.modal__media {
  display: flex;
  align-items: center;
  flex: 1 1 50%;
  min-width: 0;
}

.modal__info {
  flex: 1 1 50%;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.modal__body {
  min-width: 0;
}

.modal__footer {
  margin-top: auto;
  padding-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.modal__title {
  padding-right: 36px;
  color: var(--color-text);
}

.modal__artist {
  margin-top: 6px;
  color: var(--color-text);
}

.modal__description {
  margin-top: 18px;
  color: var(--color-text);
}

.modal__price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
}

.modal__old-price {
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.modal__price-value {
  color: var(--color-text);
}

.modal__sold-note {
  margin-top: 18px;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .modal {
    padding: 22px;
  }

  .modal__content {
    flex-direction: column;
    gap: 20px;
    padding-top: 24px;
  }

  .modal__media,
  .modal__info {
    flex: 0 0 auto;
  }

  .modal__media {
    width: 100%;
    max-width: 320px;
    margin: 0 auto;
  }

  .modal__title {
    padding-right: 0;
  }

  .modal__footer {
    padding-top: 18px;
  }
}

@media (max-width: 360px) {
  .modal-overlay {
    padding: 8px;
  }

  .modal {
    padding: 16px;
  }
}
</style>
