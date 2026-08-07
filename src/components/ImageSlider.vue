<template>
  <div class="slider">
    <div
      class="slider__viewport"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchEnd"
    >
      <div class="slider__track" :style="trackStyle">
        <div v-for="(src, idx) in images" :key="idx" class="slider__slide">
          <img
            :src="src"
            :alt="`${alt} — фото ${idx + 1}`"
            draggable="false"
          />
        </div>
      </div>
    </div>

    <div v-if="images.length > 1" class="slider__controls">
      <button
        class="slider__nav"
        type="button"
        aria-label="Предыдущее изображение"
        @click="prev"
      >
        ‹
      </button>

      <div class="slider__dots">
        <button
          v-for="n in images.length"
          :key="n"
          class="slider__dot"
          :class="{ 'slider__dot--active': n - 1 === current }"
          type="button"
          :aria-label="`Перейти к изображению ${n}`"
          @click="goTo(n - 1)"
        ></button>
      </div>

      <button
        class="slider__nav"
        type="button"
        aria-label="Следующее изображение"
        @click="next"
      >
        ›
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";

type DragAxis = "x" | "y" | null;

export default defineComponent({
  name: "ImageSlider",
  props: {
    images: {
      type: Array as PropType<string[]>,
      required: true,
    },
    alt: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      current: 0,
      dragX: 0,
      dragging: false,
      startX: 0,
      startY: 0,
      axis: null as DragAxis,
    };
  },
  computed: {
    trackStyle(): Record<string, string | undefined> {
      return {
        transform: `translateX(calc(${-this.current * 100}% + ${
          this.dragX
        }px))`,

        transition: this.dragging ? "none" : undefined,
      };
    },
  },
  watch: {
    images() {
      this.current = 0;
      this.resetDrag();
    },
  },
  methods: {
    next(): void {
      this.current = (this.current + 1) % this.images.length;
    },
    prev(): void {
      this.current =
        (this.current - 1 + this.images.length) % this.images.length;
    },
    goTo(idx: number): void {
      this.current = idx;
    },
    onTouchStart(e: TouchEvent): void {
      if (this.images.length < 2) {
        return;
      }
      const touch = e.touches[0];
      this.startX = touch.clientX;
      this.startY = touch.clientY;
      this.axis = null;
      this.dragX = 0;
      this.dragging = true;
    },
    onTouchMove(e: TouchEvent): void {
      if (!this.dragging) {
        return;
      }
      const touch = e.touches[0];
      const dx = touch.clientX - this.startX;
      const dy = touch.clientY - this.startY;

      if (!this.axis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
          return;
        }
        this.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }

      if (this.axis === "y") {
        return;
      }

      this.dragX = dx;
    },
    onTouchEnd(): void {
      if (!this.dragging) {
        return;
      }

      if (this.axis === "x" && Math.abs(this.dragX) >= 40) {
        if (this.dragX < 0) {
          this.next();
        } else {
          this.prev();
        }
      }

      this.resetDrag();
    },
    resetDrag(): void {
      this.dragging = false;
      this.dragX = 0;
      this.axis = null;
    },
  },
});
</script>

<style scoped>
.slider__viewport {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--color-bg-alt);
  aspect-ratio: 1 / 1;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.slider__track {
  display: flex;
  height: 100%;
  transition: transform 0.3s ease;
}

.slider__slide {
  flex: 0 0 100%;
  height: 100%;
}

.slider__slide img {
  width: 100%;
  height: 100%;
  object-fit: fill;
  -webkit-user-drag: none;
}

.slider__controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 12px;
}

.slider__nav {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, border-color 0.15s ease,
    color 0.15s ease;
}

.slider__nav:hover {
  border-color: var(--color-btn-cart);
  color: var(--color-btn-cart);
}

.slider__nav:focus-visible,
.slider__dot:focus-visible {
  outline: 2px solid var(--color-btn-cart);
  outline-offset: 2px;
}

.slider__dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.slider__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: none;
  background: var(--color-border);
  cursor: pointer;
  padding: 0;
}

.slider__dot--active {
  background: var(--color-btn-normal);
}
</style>
