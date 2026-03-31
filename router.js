import { createRouter, createWebHistory } from "vue-router";

import Main from "./pages/main.vue";
import Policy from "./pages/policy.vue";
import Error from "./pages/error.vue";

const routes = [
  {
    path: "/",
    name: "main",
    component: Main,
    meta: {
      title: "Oceanova",
      description: "Oceanova - логистика под ключ. Авиа, авто, ж/д, морская доставка грузов."
    }
  },
  {
    path: "/policy",
    name: "policy",
    component: Policy,
    meta: {
      title: "Политика конфиденциальности",
      description: "Oceanova. Политика обработки персональных данных.",
      breadcrumbs: [
        { title: "Главная", path: "/" },
        { title: "Политика конфиденциальности", path: "/policy" }
      ]
    }
  },
  {
  path: "/:pathMatch(.*)*",
  name: "not-found",
  component: Error,
  meta: {
    title: "Oceanova",
    description: "Ошибка 404"
  }
}
];

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior() {
    return { top: 0 };
  }
});

/* SEO обновление */
router.afterEach((to) => {

  const defaultTitle = "Oceanova"
  const defaultDescription = "Логистическая компания Oceanova"

  document.title = to.meta.title || defaultTitle

  let description = document.querySelector('meta[name="description"]')

  if (!description) {
    description = document.createElement("meta")
    description.name = "description"
    document.head.appendChild(description)
  }

  description.content = to.meta.description || defaultDescription
})

export default router;
