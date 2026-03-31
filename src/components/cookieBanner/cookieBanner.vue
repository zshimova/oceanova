<script setup>
import { ref, onMounted } from "vue";

const showCookie = ref(false);
const COOKIE_NAME = "cookie_consent";
const COOKIE_LIFETIME = 365;

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);

  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/; SameSite=Lax; Secure`;
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

// Яндекс Метрика
function loadMetrika() {
  if (window.ym) return;

  const script = document.createElement("script");
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  script.async = true;

  document.head.appendChild(script);

  window.ym =
    window.ym ||
    function () {
      (window.ym.a = window.ym.a || []).push(arguments);
    };

  window.ym.l = Date.now();

  // наш ID метрики
  window.ym(107257833, "init", {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true
  });
}

// проверка cookie
onMounted(() => {
  const consent = getCookie(COOKIE_NAME);

  if (!consent) {
    showCookie.value = true;
    return;
  }

  if (consent === "all") {
    loadMetrika();
  }
});

function acceptAll() {
  setCookie(COOKIE_NAME, "all", COOKIE_LIFETIME);

  loadMetrika();

  showCookie.value = false;
}

function acceptNecessary() {
  setCookie(COOKIE_NAME, "necessary", COOKIE_LIFETIME);

  showCookie.value = false;
}
</script>
<template>
  <div v-if="showCookie" class="cookie">
    <div class="center-wrap">
      <div class="cookie__container">
        <p class="cookie__container-p">
          Мы используем файлы cookie для корректной работы сайта. Аналитические
          cookie (Яндекс.Метрика) используются только с вашего согласия.
          Подробнее в
          <router-link to="/policy/">Политике конфиденциальности</router-link>.
        </p>
        <div class="cookie-btns">
          <button @click="acceptAll">Принять всё</button>
          <button @click="acceptNecessary">Только необходимые</button>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="css" src="./__cookieBanner.css"></style>
