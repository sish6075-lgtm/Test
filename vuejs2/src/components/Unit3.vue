    <template>
        <div>
            <div v-if="islogIn">

                <h1>welcomme to back</h1>
                <button @click="logOut">logout</button>
            </div>

            <div v-else >
                <h2>plese log in</h2>
                <div class="input-col">
                    <input v-model="email" type="email" placeholder="input your email">
                <input v-model="password" type="password" placeholder="input your passeord">
                </div>
                <button @click="logIn">login</button>
               <p v-show="error" >{{ error }}</p> 
            </div>
        </div>
    </template>

    <script setup>
    import {ref} from 'vue';
    const islogIn = ref(false);
    const email = ref('')
    const password =ref('')
    const error=ref('')

    
    function logIn(){
        if(email.value ==="addmin@gmail.com" && password.value==="123"){
            islogIn.value=true;
            error.value="";
        }else{
            error.value="invalid email or password unsuccessful";
        }
    }
    function logOut(){
        islogIn.value=false;
        
    }
    </script>

<style scoped>
 div{
  text-align: center;
  }
.input-col {
  display: flex;
  flex-direction: column;
  gap: 50px;
  align-items: center;
}

.input-col input {
  padding: 8px;
  width: 220px;
}

button {
  margin-top: 50px;
  padding: 8px 15px;
  cursor: pointer;
  background-color: blue;
}

.error {
  color: blue;
  font-size: 20px;
  text-align: center;
}
        
    </style>