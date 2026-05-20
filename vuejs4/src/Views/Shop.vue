<template>
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"
  />

  <div>
    <!-- NAVBAR -->
    <div class="nav">
      <div class="menu">

        <!-- LOGO -->
        <div class="logo">
          <img
            src="https://img.magnific.com/premium-vector/t-shirt-logo-design-concept-clothing-fashion-business-logo-design-template-shirt-logo-template_808775-2470.jpg?semt=ais_hybrid&w=740&q=80"
            alt=""
          />
        </div>

        <!-- MENU -->
        <div class="router" :class="{ active: isOpen }">
          <router-link to="/">
            Home
            <i class="bi bi-house-door-fill"></i>
          </router-link>

          <router-link to="/about-products">
            About Products
            <i class="bi bi-file-person-fill"></i>
          </router-link>

          <router-link to="/menu">
            Menu
            <i class="bi bi-menu-down"></i>
          </router-link>
        </div>

        <!-- RIGHT -->
        <div class="auth">
          <div class="search">
           <input type="search" placeholder="Search products..." />
              <i class="bi bi-search"></i>
           </div>
          <i class="bi bi-bell-fill"></i>
          <i class="bi bi-suit-heart-fill"></i>
          <i class="bi bi-shop-window"></i>
         <router-link to="/login">
            Login
          </router-link>
        </div>

        <!-- HAMBURGER -->
        <div class="icon">
          <router-link to="/login">
            Login
          </router-link>
          <i
            class="bi bi-list menu-icon"
            @click="isOpen = !isOpen"
          ></i>
        </div>

      </div>
    </div>

    <!-- PAGE -->
    <router-view />
  </div>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);
</script>
