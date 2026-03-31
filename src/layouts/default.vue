<script setup>
import Header from "../components/header/header.vue";
import Footer from "../components/footer/footer.vue";
</script>

<template>
  <Header />
  <main>
    <slot />
  </main>
  <Footer />
</template>
