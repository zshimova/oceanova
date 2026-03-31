<script setup>
import clockIcon from '../icons/clockIcon.vue';
import moneyIcon from '../icons/moneyIcon.vue';
import headphonesIcon from '../icons/headphonesIcon.vue';
import locationIcon from '../icons/locationIcon.vue';



const iconsComponents = {
  clock: clockIcon,
  money: moneyIcon,
  headphones: headphonesIcon,
  location: locationIcon,
};

const features = [
	{
		id: 1,
		icon: 'clock', 
		title: 'Реакция 24/7, без выходных',
		subtitle: 'Не нужно ждать ответа на заявку сутками. Мы на связи в мессенджерах и почте. Решаем вопросы здесь и сейчас.'
	},
	{
		id: 2,
		icon: 'money',
		title: 'Подбор маршрута под ваш бюджет',
		subtitle: 'Ищем лучший вариант по цене и срокам под вашу задачу. Прозрачный тариф без скрытых комиссий.'
	},
	{
		id: 3,
		icon: 'headphones',
		title: 'Всё под ключ',
		subtitle: 'Таможня, разрешения, сертификаты, страховка - поможем оформить всё, что нужно, чтобы груз не застрял на границе.'
	},
	{
		id: 4,
		icon: 'location',
		title: 'Мультимодальные решения', 
		subtitle: 'Не привязаны к одному виду транспорта. Проанализируем ваш груз и предложим альтернативный маршрут, если это снизит стоимость без ущерба для сроков доставки.'
	}
	];
	const gallery = [
		{
			id: 1,
			src: '/img/train.png',
			alt: 'ЖД доставка'
		},
		{
			id: 2,
			src: '/img/sea.png',
			alt: 'Морская доставка'
		},
		{
			id: 3,
			src: '/img/auto.png',
			alt: 'Автодоставка'
		},
		{
			id: 4,
			src: '/img/plane.png',
			alt: 'Авиадоставка'
		}
	]
</script>
<template>
	<section id="features" class="features">
		<div class="center-wrap">
			<h2 class="features__title">Почему мы?</h2>
			<p class="features__description">Перевозим сложные грузы так, как удобно вам.</p>
			<p class="features__description">Мы - молодая команда опытных логистов. Нам не нужно "кормить" большой офис и поддерживать статус-кво. Наша задача - доказать вам, что логистика может быть простой и честной.</p>
			<div class="features__img-container">
				<ul class="features__list">
					<li class="features__item" v-for="feature in features" :key="feature.id">
						<span class="features__item-icon">
							<component :is="iconsComponents[feature.icon]"></component>
						</span>
						<div class="features__item-content">
							<h4 class="features__item-title">{{ feature.title }}</h4>
							<p class="features__item-description">{{ feature.subtitle }}</p>
						</div>
					</li>
				</ul>
				<div class="features__gallery">
					<div class="features__gallery-cont" v-for="item in gallery">
						<!-- <NuxtPicture class="features__gallery-image" 
							:key="item.id" 
							:src="item.src" 
							:alt="item.alt" 
							loading="lazy">
						</NuxtPicture> -->
						<img class="features__gallery-image" 
							:key="item.id" 
							:src="item.src" 
							:alt="item.alt" 
							loading="lazy">
						</img>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
<style src="./__features.css" lang="css"></style>
