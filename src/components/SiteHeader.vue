<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <nav class="site-nav">
        <a
          v-for="item in navItems"
          :key="item"
          class="site-nav__link h5"
          href="#"
          >{{ item }}</a
        >
      </nav>

      <search-bar :value="value" @input="$emit('input', $event)" />
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import SearchBar from "./SearchBar.vue";

export default defineComponent({
  name: "SiteHeader",
  components: { SearchBar },
  props: {
    value: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      navItems: ["Каталог", "Доставка", "Оплата", "Контакты", "О компании"],
    };
  },
});
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 28px;
  padding-bottom: 28px;
  flex-wrap: wrap;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 48px;
  flex-wrap: wrap;
  padding-left: 96px;
}

.site-nav__link {
  color: var(--color-text);
  white-space: nowrap;
}

.site-nav__link:hover {
  color: var(--color-btn-cart);
}

@media (max-width: 1200px) {
  .site-nav {
    gap: 30px;
    padding: 0;
  }

  .site-header__inner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .site-nav {
    width: 100%;
    gap: 16px;
  }
}

@media (max-width: 360px) {
  .site-nav {
    gap: 12px;
  }
  .site-nav__link {
    font-size: 12px;
  }
}
</style>
