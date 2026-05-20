<template>
    <div>
        <h1>v-if , v-else-if ,v-else</h1>
        <h2>these use for control condition in dom</h2>
        <div v-if="islogin"> welcome to back</div>
        <div v-else>please login</div>
        <span v-if="role=='admin'">admin dashbord</span>
        <span v-else-if="role=='super'">super admin dashbord</span>
        <span>viwe website</span>

    </div>
</template>
<script setup>
import {ref} from 'vue';
const islogin =ref(true)
const role=ref('user')
</script>

<style scoped>
   div{
   text-align: center;
   }
</style>>