<script setup>
import { ref, onMounted } from "vue";
import IMask from "imask";
import { useFormValidation } from "@/composables/useFormValidation";

const phoneInput = ref(null);
let mask = null;

const formSent = ref(false);

const {
  form,
  errors,
  touched,
  touchField,
  validateAll,
  touchAll
} = useFormValidation({
  name: "",
  email: "",
  phone: "",
  message: "",
  checkbox: false
});

// MASK
onMounted(() => {
  if (phoneInput.value) {
    mask = IMask(phoneInput.value, {
      mask: "+{7} (000) 000-00-00"
    });

    mask.on("accept", () => {
      form.value.phone = mask.value;
    });
  }
});

// SUBMIT
const submit = async () => {
  touchAll();

  if (!validateAll()) return;

  try {
    const formData = new FormData();

    formData.append("name", form.value.name);
    formData.append("email", form.value.email);
    formData.append("phone", form.value.phone);
    formData.append("message", form.value.message);
    formData.append("checkbox", form.value.checkbox);

    const response = await fetch("/php/sendmail.php", {
      method: "POST",
      body: formData
    });

    const result = await response.text();

    if (result === "OK") {
      formSent.value = true;
    } else {
      console.error("Ошибка:", result);
      alert("Ошибка отправки формы");
    }
  } catch (e) {
    console.error(e);
    alert("Ошибка сети");
  }
};

</script>

<template>
  <div id="form" class="callback-form">
    <div class="center-wrap">
      <div class="callback-form__container">

        <div class="callback-form__text">
          <h3>Оставьте заявку</h3>
          <p>Мы свяжемся с вами и подскажем, с чего лучше начать.</p>
        </div>

        <form v-if="!formSent" @submit.prevent="submit" class="form">

          <!-- NAME -->
          <div class="form__item name" :class="{ 'is-error': errors.name && touched.name }">
            <label for="name">Имя</label>
            <input
              id="name"
              v-model="form.name"
              name="name"
              placeholder="Ваше имя"
              autocomplete="name"
              @blur="touchField('name')"
            />
            <span class="error-text" v-if="errors.name && touched.name">
              {{ errors.name }}
            </span>
          </div>

          <!-- EMAIL -->
          <div class="form__item mail" :class="{ 'is-error': errors.email && touched.email }">
            <label for="email">E-mail</label>
            <input
              id="email"
              type="email"
              name="email"
              v-model="form.email"
              placeholder="email@example.com"
              autocomplete="email"
              @blur="touchField('email')"
            />
            <span class="error-text" v-if="errors.email && touched.email">
              {{ errors.email }}
            </span>
          </div>

          <!-- PHONE -->
          <div class="form__item phone" :class="{ 'is-error': errors.phone && touched.phone }">
            <label for="phone">Телефон</label>
            <input
              ref="phoneInput"
              id="phone"
              type="tel"
              name="phone"
              placeholder="+7 (999) 999-99-99"
              autocomplete="tel"
              @blur="touchField('phone')"
            />
            <span class="error-text" v-if="errors.phone && touched.phone">
              {{ errors.phone }}
            </span>
          </div>

          <!-- MESSAGE -->
          <div class="form__item message" :class="{ 'is-error': errors.message && touched.message }">
            <label for="message">Сообщение</label>
            <textarea
              id="message"
              name="message"
              v-model="form.message"
              placeholder="Расскажите подробнее"
              @blur="touchField('message')"
            ></textarea>
            <span class="error-text" v-if="errors.message && touched.message">
              {{ errors.message }}
            </span>
          </div>

          <!-- BUTTON -->
          <div class="form__submit-btn">
            <button type="submit">
              <span>Оставить заявку</span>
            </button>
          </div>

          <!-- CHECKBOX -->
          <div class="form__item --checkbox" :class="{ 'is-error': errors.checkbox && touched.checkbox }">
            <label class="checkbox">
              <input
              name="checkbox"
                type="checkbox"
                v-model="form.checkbox"
                @change="touchField('checkbox')"
              />

              <div class="checkbox__inner">
                <div class="checkbox__trigger"></div>

                <span class="checkbox__label">
                  Я даю согласие на обработку моих персональных данных, указанных в форме, в соответствии с
                  <router-link to="/policy/" @click.stop>Политикой конфиденциальности</router-link>
                </span>
              </div>
            </label>

            <span class="error-text" v-if="errors.checkbox && touched.checkbox">
              {{ errors.checkbox }}
            </span>
          </div>

        </form>
      </div>

      <div id="success" v-if="formSent">
        <p class="success_p">Спасибо! Ваша заявка принята</p>
      </div>
    </div>
  </div>
</template>

<style src="./__callbackForm.css"></style>