import {createApp} from 'vue';
import {createPinia} from 'pinia';
import App from './App.vue';
import router from './router';
import './styles/index.css';
import 'swiper/css';import 'swiper/css/pagination';
import 'swiper/css/navigation';
createApp(App).use(createPinia()).use(router).mount('#app')
