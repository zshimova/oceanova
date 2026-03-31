<script setup>
import { useRouter, useRoute } from 'vue-router';
const route = useRoute();
const router = useRouter();
const goBack = () => {
    router.push('/');
}
</script>
<template>
  <div id="error" class="error center-wrap">
    <h1 class="error__title">404</h1>
    <p class="error__text">Страница {{ route.fullPath }} не существует</p>
    <button @click="goBack" class="error__btn">На главную</button>
  </div>
</template>
<style lang="css" src="./__error.css"></style>
