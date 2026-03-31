<script setup>
    const experienceYears = () => {
        const currentYear = new Date().getFullYear();
        const startYear = 2021;
        return currentYear - startYear;
    };

    const btns = [
        {   id: 1,
            text: 'Оставить заявку',
            link: 'form'
        },
        {   id: 2,
            text: 'Подробнее о работе с нами',
            link: 'features'
        }
    ];

    const scrollToElement = (id) => {
        const element = document.getElementById(id);
        if(element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
</script>
<template>
    <section class="hero">
        <div class="center-wrap">
            <div class="hero__content">
				<p class="hero__text">Авиа, Море, Авто и ЖД - доставим любой груз из любой точки мира. <br>Работаем с 2025 года, но с опытом команды более {{experienceYears()}} лет.</p>
			</div>
			<div class="hero__btns">
                <button class="hero__btn" v-for="btn in btns" :key="btn.id" @click="scrollToElement(btn.link)">{{ btn.text }}</button>
			</div>
        </div>
        <div class="hero__blur"></div>
    </section>
</template>
<style src="./__hero.css" lang="css"></style>