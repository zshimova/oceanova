<script setup>
import { RouterLink } from 'vue-router'
import MailIcon from '@/icons/email.svg?component'
</script>

<template>
  <header class="header">
    <div class="header__wrapper center-wrap">
      <router-link to="/" class="header__logo-link">
        <img
          src="/img/oceanova-logo.png"
          alt="Oceanova logo"
          class="header__logo"
        />
        <h1 class="header__title">Oceanova</h1>
      </router-link>
      <div class="header__contacts">
        <a href="mailto:logistics@oceanova.com" aria-label="Написать на почту Oceanova" class="header__email">
          <MailIcon class="header__icon" />
          <span>logistics@oceanova.com</span>
        </a>
      </div>
    </div>
  </header>
</template>

<style src="./__header.css" lang="css"></style>
