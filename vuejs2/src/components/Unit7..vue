<template>
    <div>
        <h1>key midifier </h1>
        <input  v-model="enterText" @keypress.enter="keyEnter" type="text">
        <p>{{ enterText }}</p>
        <input @keydown.up="keyup" type="text"
        @keydown.down="Keydown"
        @keydown.left="keylef">
        <p>{{ position }}</p>
    </div>
</template>

<script setup>
import {ref} from 'vue'

   const position =ref(0)
   let enterText =ref('')
   function keyEnter(){
    alert("enter pressend: " +enterText.value)
   }
   function keyup(){
    position.value++
   }
   function keydown(){
    position.value--
   }
   function keylef(){
    position.value -=10
   }
</script>