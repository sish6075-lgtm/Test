<template>
    <div>
        <h1 class="heading" >data biding</h1>
        <p>data biding is connect betweent js and html</p>
        <h2>data biding have 2 type </h2>
        <ul>
            <li>one way data biding </li>
            <li>two way data biding </li>
        </ul>
        <h1>1.one way data biding</h1>
        <h2>text biding</h2>
        <p>{{ message }}</p>
        <h1>{{ name }}</h1>
        <h1>{{ scour *3}}</h1>
        <h1>{{ scour>50 ?"pass" : "fail" }}</h1>
        <hr>
        <h1>atribute biding v-bind ,: </h1>
        <img width="400px" v-bind:src="url" alt="">
        <img width="400px" :src="url2" alt="">

        <h2>class and style biding</h2>
        <h2 :class="{active:isactive, underline: u}"> class biding</h2>

        <h1>2.two way data biding (v-model)</h1>
        <h2>if data change ui update</h2>
        <h2>ui change data update</h2>

        <input type="text" v-model="typing" placeholder="typing...">
        <h2> type: {{ typing }}</h2>
        <input type="checkbox" v-model="agree">
        <p>checkbox: {{ agree }}</p>

        <select name="" id="" v-model="selected">
            <option value="usa">usa</option>
            <option value="cambodia">cambodia</option>
        </select>
        <h1>select: {{ selected }}</h1>
        <input type="checkbox" v-model="skill" value="javascript"> <label for="javascript">javascript</label>
        <input type="checkbox" v-model="skill" value="python"> <label for="python">python</label>
        <input type="checkbox" v-model="skill" value="java"><label for="java">java</label>
        <h1>skill: {{ skill }}</h1>
    </div>
</template>
<!--vue 3 (composition opi)-->
<script setup>
import { ref } from 'vue';
const message =ref("hello vuejs!")
const name =ref("vid sloy!")
const scour =ref(100)
const url =ref("https://i.pinimg.com/1200x/aa/8d/00/aa8d0052b95e58be50103cb2c906a0bc.jpg")
const url2 =ref("https://i.pinimg.com/1200x/aa/8d/00/aa8d0052b95e58be50103cb2c906a0bc.jpg")
const isactive =ref(true)
const u =ref(true)
const typing =ref("")
const agree =ref(false)
const selected =ref("usa")
const skill =ref([])
</script>

<style scoped>
    div{
        text-align: center;
    }
   .heading{
    color: red;
    text-align: center;
    font-size: 40px;
    font-family: sans-serif;
    text-transform:uppercase;
}
 img{
    border-radius: 20px;
     margin-left: 20px;
     margin-right: 20px;
    /* margin: 10px; */
   }
   .active{
    color: green;
   }
   .underline{
    text-decoration: underline;
   }
</style>