<script setup>
import {ref} from 'vue';
import {RouterView} from 'vue-router';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import BottomNav from './components/BottomNav.vue';
import ChatBot from './components/ChatBot.vue';
import {useScrollPosition} from './hooks/useScrollPosition';
const y=useScrollPosition(),chatOpen=ref(false);
function top(){window.scrollTo({top:0,behavior:'smooth'})}
</script>
<template>
<Header/>
<main class="pb-20 md:pb-0">
<RouterView/>
</main>
<Footer/>
<BottomNav/>
<button v-if="y>300" class="to-top" @click="top" aria-label="Наверх">↑</button>
<button class="chat-launch" @click="chatOpen=true" aria-label="Открыть чат">?</button>
<ChatBot v-if="chatOpen" @close="chatOpen=false"/>
</template>
