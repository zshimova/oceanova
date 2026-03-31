<script setup>
import planeIcon from "../icons/planeIcon.vue";
import lorryIcon from "../icons/lorryIcon.vue";
import shipIcon from "../icons/shipIcon.vue";
import trainIcon from "../icons/trainIcon.vue";

const iconsComponents = {
  plane: planeIcon,
  lorry: lorryIcon,
  ship: shipIcon,
  train: trainIcon
};

const content = [
  {
    id: 1,
    icon: "plane",
    title: "Авиаперевозки",
    subtitle:
      "Срочная доставка грузов авиатранспортом в любую точку мира за 24-72 часа. Когда срочно нужно доставить образцы и/или коммерческий груз."
  },
  {
    id: 2,
    icon: "lorry",
    title: "Автоперевозки",
    subtitle:
      "Наземные грузоперевозки по России и странам СНГ. <br>Доставка сборных грузов и целых фур по России, Европе и СНГ. Тенты, рефрижераторы, открытые площадки - найдём машину под ваш товар в течение нескольких часов."
  },
  {
    id: 3,
    icon: "ship",
    title: "Морские перевозки",
    subtitle:
      "Контейнерные грузоперевозки. <br>Работаем с FCL и LCL. Специализируемся на доставке грузов из стран Азии и Средиземноморья в ключевые порты РФ. Обеспечим самый выгодный и надёжный способ транспортировки для больших партий товара."
  },
  {
    id: 4,
    icon: "train",
    title: "Ж/Д перевозки",
    subtitle:
      "Контейнерные грузоперевозки. <br>Работаем с FCL и LCL. Оптимальный вариант для регулярных поставок из Китая в Россию."
  }
];

// const getIconColor = (item) => {
//   const colors = {
//     'ship': '#0066cc',
//     'plane': '#00a859', 
//     'lorry': '#ff6b00',
//     'train': '#8a2be2'
//   }
//   return colors[item.icon] || '#666666'
// }
</script>

<template>
  <section class="activities">
    <div class="center-wrap">
      <div class="activities__header">
        <h2 class="activities__title">Наши направления</h2>
        <p class="activities__description">
          Комплексные логистические решения<br />на всех видах транспорта
        </p>
      </div>
      <div class="activities__list">
        <div
          v-for="item in content"
          :key="item.id"
          class="activities__list-item"
        >
          <div class="activities__item-icon">
            <!-- <NuxtIcon :name="`${item.icon}`"/> -->
            <!-- <img :src="`./icons/${item.icon}.svg`" /> -->
            <component :is="iconsComponents[item.icon]"/>
          </div>
          <div class="activities__item-content">
            <h3 class="activities__item-title">{{ item.title }}</h3>
            <p class="activities__item-description" v-html="item.subtitle"></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style src="./__activities.css" lang="css"></style>
