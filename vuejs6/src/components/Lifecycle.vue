<template>
  <div>
    <h1>vue lifcyclae hook</h1>
    <p>count : {{ count }}</p>
    <button @click="increament">increament</button>
    <button @click="decreament">decreament</button>
  </div>
</template>

<script setup>
import {onMounted,onUnmounted,onUpdated,ref} from'vue';
const count =ref(0);
function increament(){
  count. value++
}
function decreament(){
  count. value--
}
console.log("set: compoent is besing created ");

onMounted(()=>{
  console.log("onMounted: compoentn is now in dom");
  
})
onUpdated(()=>{
  console.log("onUpdated: coponentn updated because count change");
  
})
onUnmounted(()=>{
  console.log("onUnmounted: componentn amount when page change");
  
})

</script>