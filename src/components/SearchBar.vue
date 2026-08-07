<template>
  <form class="search-bar" role="search" @submit.prevent="submit">
    <input
      v-model="draft"
      class="search-bar__input h5"
      type="text"
      placeholder="Поиск по названию картины"
      aria-label="Поиск по названию картины"
    />
    <button class="search-bar__button h4" type="submit">Найти</button>
  </form>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SearchBar",
  props: {
    value: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      draft: this.value,
    };
  },
  watch: {
    value(applied: string) {
      this.draft = applied;
    },
  },
  methods: {
    submit(): void {
      this.$emit("input", this.draft.trim());
    },
  },
});
</script>

<style scoped>
.search-bar {
  display: flex;
  align-items: stretch;
  width: 100%;
  max-width: 400px;
}

.search-bar__input {
  flex: 1;
  min-width: 0;
  height: 46px;
  border: 1px solid var(--color-border);
  border-right: none;
  background: var(--color-bg);
  color: var(--color-text);
  padding: 0 16px;
  outline: none;
  transition: border-color 0.15s ease;
}

.search-bar__input::placeholder {
  color: var(--color-text-muted);
}

.search-bar__input:focus {
  border-color: var(--color-text);
}

.search-bar__button {
  flex-shrink: 0;
  height: 46px;
  padding: 0 36px;
  border: none;
  background: var(--color-btn-normal);
  color: var(--color-btn-normal-text);
  transition: background-color 0.15s ease;
}

.search-bar__button:hover {
  background: var(--color-btn-hover);
}

@media (max-width: 480px) {
  .search-bar {
    max-width: 100%;
  }

  .search-bar__button {
    padding: 0 16px;
  }
}

@media (max-width: 360px) {
  .search-bar__input,
  .search-bar__button {
    height: 42px;
  }
}
</style>
