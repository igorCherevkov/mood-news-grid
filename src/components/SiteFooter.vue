<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <nav class="site-nav">
        <a
          v-for="item in navItems"
          :key="item"
          class="site-nav__link h5"
          href="#"
          >{{ item }}</a
        >
      </nav>

      <div class="site-footer__contacts">
        <a class="site-footer__contact h5" href="tel:+78125555555">
          <img
            src="../assets/icons/phone.svg"
            width="16"
            height="16"
            alt=""
            aria-hidden="true"
          />
          +7 (812) 555-55-55
        </a>
        <span class="site-footer__contact h5">
          <img
            src="../assets/icons/geo.svg"
            width="16"
            height="16"
            alt=""
            aria-hidden="true"
          />
          г. Санкт-Петербург, ул. Ефимова, 3
        </span>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SiteFooter",
  data() {
    return {
      navItems: ["Каталог", "Доставка", "Оплата", "Контакты", "О компании"],
    };
  },
});
</script>

<style scoped>
.site-footer {
  background: var(--color-footer-bg);
  border-top: 1px solid var(--color-border);
  margin-top: 48px;
}

.site-footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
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

.site-footer__contacts {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

.site-footer__contact {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text);
  white-space: nowrap;
}

@media (max-width: 1200px) {
  .site-nav {
    gap: 30px;
    padding: 0;
  }

  .site-footer__inner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 360px) {
  .site-nav,
  .site-footer__contacts {
    gap: 12px;
  }

  .site-nav__link,
  .site-footer__contact {
    font-size: 12px;
  }
}
</style>
