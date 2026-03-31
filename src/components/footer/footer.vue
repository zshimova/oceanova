<script setup>
	import { computed } from 'vue';
	const currentYear = computed(() => new Date().getFullYear());
</script>
<template>
	<footer class="footer">
		<div class="center-wrap">
			<div class="footer__content">
				<div class="footer__brand">
					<img
						src="/img/oceanova-logo.png"
						alt="Oceanova logo"
						loading="lazy"
						class="footer__logo"
					/>
					<p class="footer__description">
						Oceanova<br>Молодая команда с опытом работы в международных перевозках с 2021 года. Организуем доставку грузов авиа, морем, авто и ЖД транспортом. Работаем на результат, чтобы вы возвращались к нам снова.
					</p>
				</div>
			</div>
			<div class="footer__bottom">
				<div class="footer__bottom grid-row">
					<div class="footer__bottom-text --first --column-4">
						© 2025-{{ currentYear }}  ООО "Оушен Нова"
					</div>
					<div class="footer__bottom-text --second --column-6">
						<router-link to="/policy/">Политика конфиденциальности</router-link>
						<!-- <router-link to="/cookie/">Использование cookie</router-link> -->
					</div>
				</div>
			</div>
		</div>
	</footer>
</template>
<style src="./__footer.css" lang="css"></style>
