import {createRouter,createWebHistory} from 'vue-router';
import Home from '../pages/Home.vue';
import Catalog from '../pages/Catalog.vue';
import Product from '../pages/Product.vue';
import Wishlist from '../pages/Wishlist.vue';
import Checkout from '../pages/Checkout.vue';
import About from '../pages/About.vue';
export default createRouter({history:createWebHistory(),routes:[{path:'/',component:Home},
    {path:'/catalog',component:Catalog},{path:'/product/:id',component:Product},
    {path:'/wishlist',component:Wishlist},{path:'/checkout',component:Checkout},
    {path:'/about',component:About},{path:'/cart',redirect:'/wishlist'}],
    scrollBehavior(to,from,saved){return saved||{top:0}}})
