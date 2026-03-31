import { ref } from "vue";

export function useFormValidation(initialForm) {
  const form = ref({ ...initialForm });

  const errors = ref(
    Object.keys(initialForm).reduce((acc, key) => {
      acc[key] = "";
      return acc;
    }, {})
  );

  const touched = ref(
    Object.keys(initialForm).reduce((acc, key) => {
      acc[key] = false;
      return acc;
    }, {})
  );

  const validators = {
    name: (v) => (v.trim() ? "" : "Введите имя"),

    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : "Некорректный email",

    phone: (v) =>
      v.replace(/\D/g, "").length >= 11
        ? ""
        : "Некорректный телефон",

    message: (v) => (v.trim() ? "" : "Введите сообщение"),

    checkbox: (v) => (v ? "" : "Нужно согласие")
  };

  const validateField = (field) => {
    errors.value[field] = validators[field](form.value[field]);
  };

  const validateAll = () => {
    Object.keys(form.value).forEach(validateField);
    return Object.values(errors.value).every((e) => !e);
  };

  const touchField = (field) => {
    touched.value[field] = true;
    validateField(field);
  };

  const touchAll = () => {
    Object.keys(touched.value).forEach((k) => {
      touched.value[k] = true;
    });
  };

  return {
    form,
    errors,
    touched,
    validateField,
    validateAll,
    touchField,
    touchAll
  };
}