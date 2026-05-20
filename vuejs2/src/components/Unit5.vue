<template>
    <div>
        <h1>event handling</h1>
        <button v-on:click="increament">count : {{ count }}</button>
        <button @click="count++">count : {{ count }}</button>
        <button @click="greet(' vid')">greet</button>
    </div>
</template>
<script setup>
import {ref} from 'vue';
const count =ref(0);
const name =ref('')
function increament(){
    count.value++;
}
function greet(name){
    alert ("hello" + name)
}
</script>
