<template>
  <button
    type="button"
    class="buy-btn h4"
    :class="[`buy-btn--${status}`]"
    :disabled="status !== 'idle'"
    @click="handleClick"
  >
    <span v-if="status !== 'idle'" class="buy-btn__icon" aria-hidden="true">
      <svg
        v-if="status === 'processing'"
        class="buy-btn__spinner"
        viewBox="0 0 24 24"
        width="15"
        height="15"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-dasharray="42"
          stroke-dashoffset="14"
        />
      </svg>

      <img
        v-else-if="status === 'in_cart'"
        src="../assets/icons/feather_check.svg"
        width="16"
        height="16"
        alt=""
        aria-hidden="true"
      />
    </span>
    <span class="buy-btn__label">{{ label }}</span>
  </button>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";
import type { BuyStatus } from "../types";

export default defineComponent({
  name: "BuyButton",
  props: {
    status: {
      type: String as PropType<BuyStatus>,
      default: "idle",
      validator: (v: string) =>
        ["idle", "processing", "in_cart"].includes(v),
    },
  },
  computed: {
    label(): string {
      switch (this.status) {
        case "processing":
          return "Обрабатывается…";
        case "in_cart":
          return "В корзине";
        default:
          return "Купить";
      }
    },
  },
  methods: {
    handleClick(): void {
      if (this.status === "idle") {
        this.$emit("buy");
      }
    },
  },
});
</script>

<style scoped>
.buy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  min-height: 48px;
  border: none;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.buy-btn__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.buy-btn--idle {
  background: var(--color-btn-normal);
  color: var(--color-btn-normal-text);
}

.buy-btn--idle:hover {
  background: var(--color-btn-hover);
}

.buy-btn--processing {
  background: var(--color-btn-disabled);
  color: var(--color-btn-disabled-text);
  cursor: default;
}

.buy-btn--in_cart {
  background: var(--color-btn-cart);
  color: var(--color-btn-cart-text);
  cursor: default;
}

.buy-btn__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.buy-btn__spinner {
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
