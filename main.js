import { createApp } from 'vue';
import app from '/app.vue';
import router from './router';
import '/src/css/atoms/__atoms.css';

createApp(app)
    .use(router)
    .mount('#app')