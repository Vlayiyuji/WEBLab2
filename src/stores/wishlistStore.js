import {defineStore} from 'pinia';
import {ref,computed,watch} from 'vue';
export const useWishlistStore=defineStore('wishlist',()=>{const items=ref([]);
    try{items.value=JSON.parse(localStorage.getItem('mineshop-wishlist')||'[]')}catch{};
    watch(items,v=>localStorage.setItem('mineshop-wishlist',JSON.stringify(v)),{deep:true});const count=computed(()=>items.value.length);
    function addToWishlist(p){if(!isInWishlist(p.id))items.value.push(p)}
    function removeFromWishlist(id){items.value=items.value.filter(p=>p.id!==id)}
    function clearWishlist(){items.value=[]}
    function isInWishlist(id){return items.value.some(p=>p.id===id)}
    return{items,count,addToWishlist,removeFromWishlist,clearWishlist,isInWishlist}})
