<script setup>
import CookieBanner from "@/components/cookieBanner/cookieBanner.vue";
import DefaultLayout from "/src/layouts/default.vue";
import Breadcrumbs from "@/components/breadcrumbs/breadcrumbs.vue";
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <DefaultLayout>
    <div class="breadcrumbs center-wrap">
      <Breadcrumbs v-if="route.meta.breadcrumbs?.length > 1" />
    </div>
    <router-view />
  </DefaultLayout>
  <CookieBanner />
</template>
