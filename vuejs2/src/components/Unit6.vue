<template>
    <div>
    <h1>event modifier</h1>
    <form @click.prevent="handlSaubmit" action="">
        <button type="submit">submit</button>
    </form>
    <h2>outer use for click child not confic parent</h2>
    <div @click="outer" class="box">
        outer
        <button @click.stop="inner">click me</button>
    </div>
    <div @click.once="oneTrager">click one trager</div>
    <div @click.self="clickSelf" class="box">
        parent(div)
        <button>click me child</button>
    </div>
    </div>
</template>
<script setup>
function handlSubmit(){
    console.log("hello submit handle");
    
}
function inner(){
    console.log("inner call");
    
}
function outer(){
    console.log("outer called");
    
}
function oneTrager(){
    console.log("only one ");
    
}
function clickSelf(){
    console.log("click self");
    
}
</script>
<style>

div{
    text-align: center;
}
.box{
    background-color: darkblue;
    padding: 10px;

}
</style>