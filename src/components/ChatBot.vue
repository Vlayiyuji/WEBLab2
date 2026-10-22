<script setup>
import {ref} from 'vue';
import {X,Send} from 'lucide-vue-next';
defineEmits(['close']);
const input=ref(''),messages=ref([{from:'bot',text:'Здравствуйте! Я могу предоставить информацию о доставке, оплате, возврате и контактах магазина.'}]);
function send(){const text=input.value.trim();
if(!text)return;
messages.value.push({from:'user',text});
const rules=[[/(?<![\p{L}\p{N}_])доставка(?![\p{L}\p{N}_])/iu,'После оформления заказа приобретённый предмет автоматически поступает на указанный игровой аккаунт. Срок обработки заказа составляет от нескольких минут до 24 часов.'],[/(?<![\p{L}\p{N}_])оплата(?![\p{L}\p{N}_])/iu,'Оплата производится при оформлении заказа доступным на сайте способом. Статус заказа отображается после подтверждения оплаты.'],[/(?<![\p{L}\p{N}_])возврат(?![\p{L}\p{N}_])/iu,'Если возникла проблема с заказом, обратитесь в службу поддержки в течение 14 дней после покупки. Мы проверим обращение и сообщим доступные варианты решения.'],[/(?<![\p{L}\p{N}_])контакт(?:ы)?(?![\p{L}\p{N}_])/iu,'Пишите на shop@mineshop.ru или звоните +7 (963) 217-09-54.']];
messages.value.push({from:'bot',text:rules.find(([re])=>re.test(text))?.[1]||'Пожалуйста, уточните вопрос по одной из тем: доставка, оплата, возврат или контакты.'});
input.value=''}
</script>
<template>
<div class="chat-overlay" @click.self="$emit('close')">
<section class="chat-window">
<header>
<strong>Помощник MineShop</strong>
<button @click="$emit('close')" aria-label="Закрыть чат">
<X/>
</button>
</header>
<div class="chat-messages">
<p v-for="(m,i) in messages" :key="i" :class="m.from">{{m.text}}</p>
</div>
<form @submit.prevent="send">
<input v-model="input" placeholder="Ваш вопрос...">
<button aria-label="Отправить">
<Send :size="18"/>
</button>
</form>
</section>
</div>
</template>
