
<template>
  <div class="login-page">
    <div class="login-card">
      <!-- Login Form -->
      <div class="login-form-section">
        <h1>Welcome Back </h1>
        <p>Please login to continue</p>

        <form @submit.prevent="handleLogin">
          <!-- Email -->
          <div class="input-group">
            <label>Email</label>
            <input
              type="email"
              v-model="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- Password -->
          <div class="input-group">
            <label>Password</label>
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <!-- Options -->
          <div class="options">
            <label>
              <input type="checkbox" v-model="remember" />
              Remember me
            </label>

            <a href="#">Forgot Password?</a>
          </div>

          <!-- Button -->
          <button type="submit" class="login-btn">
            Login
          </button>

          <!-- Toggle Password -->
          <button
            type="button"
            class="show-btn"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? 'Hide Password' : 'Show Password' }}
          </button>
        </form>

        <!-- Footer -->
        <div class="footer-text">
          Don't have an account?
          <a href="#">Register</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)

const handleLogin = () => {
  if (!email.value || !password.value) {
    alert('Please fill all fields')
    return
  }

  alert(`Welcome ${email.value}`)

  console.log({
    email: email.value,
    password: password.value,
    remember: remember.value,
  })
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Poppins', sans-serif;
}

.login-page {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  /* background: linear-gradient(135deg, #ff7a00, #ffb347); */
  background: #fff0f5; 
  padding: 20px;
  margin-top: 43px;
}

.login-card {
  width: 450px;
  max-width: 100%;
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}



.login-form-section {
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-form-section h1 {
  font-size: 34px;
  color: #222;
  margin-bottom: 10px;
}

.login-form-section p {
  color: #777;
  margin-bottom: 30px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.input-group input {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  font-size: 15px;
  transition: 0.3s ease;
}

.input-group input:focus {
  border-color: blue;
  outline: none;
  box-shadow: 0 0 0 4px rgba(255, 122, 0, 0.15);
}

.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  font-size: 14px;
}

.options a {
  color: red;
  text-decoration: none;
  font-weight: 500;
}

.login-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 14px;
  /* background: #ff7a00; */
  background-color: blue;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s ease;
  margin-bottom: 15px;
}

.login-btn:hover {
  /* background: #e56d00; */
  transform: translateY(-2px);
}

.show-btn {
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #ff7a00;
  background: transparent;
  /* color: #ff7a00; */
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s ease;
}

.show-btn:hover {
  background: #fff3e8;
}

.footer-text {
  margin-top: 25px;
  text-align: center;
  color: #666;
}

.footer-text a {
  color: red;
  text-decoration: none;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 500px) {
  .login-form-section {
    padding: 35px 25px;
  }

  .login-form-section h1 {
    font-size: 28px;
  }

  .options {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
<Login />

