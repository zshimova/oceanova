<script setup>
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();

const breadcrumbs = computed(() => {
  if (route.meta.breadcrumbs) {
    return route.meta.breadcrumbs;
  }

  if (route.name === "not-found") {
    return [{ title: "Главная", path: "/" }, { title: route.fullPath }];
  }

  return [];
});
</script>

<template>
  <nav v-if="breadcrumbs.length">
    <span v-for="(item, i) in breadcrumbs" :key="i">
      <router-link
        v-if="item.path && i !== breadcrumbs.length - 1"
        :to="item.path"
      >
        {{ item.title }}
      </router-link>

      <span v-else>
        {{ item.title }}
      </span>

      <span v-if="i < breadcrumbs.length - 1"> / </span>
    </span>
  </nav>
</template>
<style lang="css" src="./__breadcrumbs.css"></style>