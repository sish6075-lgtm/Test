<template>
    <div>
        <h1>v-for</h1>
        <h2>v-for use for loop array or object</h2>
        <ul>
            <li v-for="(fruit, index) in fruit" :key="index">{{ fruit }}</li>
        </ul>
        <ul>
            <li v-for="(user, index) in user" :key="index">{{ user.name}}, {{ user.age }}</li>
        </ul>
        <h1>v-for with v-if</h1>
        <ul>
            <li v-if="(uses, index) in users" key="users.id">
                <p v-if="users.age">25{{ users.name }}</p>
            </li>
        </ul>
        <h1>Nestes v-for</h1>
        <div v-for="(category, index) in categories" :key="index">
            <h2>{{ category.categoryName }}</h2>
        </div>
        <ul>
            <li v-for="(item, index) in category" :key="index">
                <h2>{{ categoryName }}</h2>
            </li>
        </ul>
    </div>
</template>
<script setup>
import{ref} from"vue";
const fruit = ref(["apple","banana" ,"orang" ,"grape"]);

const user = ref([
    {id:1, name:"vid", age:20},
    {id:2, name:"heang", age:30},
    {id:3, name:"sal", age:40}
]);
const users =ref([
    {id:1, name:"vid", age:20},
    {id:2, name:"heang", age:30},
    {id:3, name:"sal", age:40}
]);
const gategories = ref([   
    {categoryName: "fruit", items: ["apple","banana" ,"orang" ,"grape"]},
    {categoryName: "vegetable", items: ["photo","carot","tomato","potato"]}
    
]);
</script>