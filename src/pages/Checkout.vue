<script setup>
import {ref} from 'vue';

const sent=ref(false),form=ref({name:'',email:'',phone:'',address:''});

function submit(){sent.value=true}
</script>

<template>
<section class="page-container checkout-page">
<p class="eyebrow">Оформление заказа</p>
<h1>Оформление заказа</h1>

<form class="checkout-form" @submit.prevent="submit">
<label>Имя<input v-model="form.name" required>
</label>
<label>Email<input v-model="form.email" type="email" required>
</label>
<label>Телефон<input v-model="form.phone" type="tel" required>
</label>
<label>Адрес<textarea v-model="form.address" rows="3" required>
</textarea>
</label>
<button class="primary-button">Проверить форму</button>
<p v-if="sent" class="success-message">Данные проверены.</p>
</form>
</section>
</template>
