<template>
  <div class="checkout-page">
    <div class="checkout-card">

      <!-- LEFT -->
      <div class="image-section">
        <img
          :src="route.query.image"
          alt="product"
        />
      </div>

      <!-- RIGHT -->
      <div class="info-section">

        <span class="category">
          {{ route.query.category }}
        </span>

        <h1 class="title">
          {{ route.query.title }}
        </h1>

        <h2 class="price">
          ${{ route.query.price }}
        </h2>

        <div class="quantity-box">
          <label>Quantity</label>
          <input
            type="number"
            min="1"
            v-model="quantity"
          />
        </div>

        <div class="total">
          Total:
          <span>${{ totalPrice }}</span>
        </div>

        <button class="pay-btn">
           Pay Now
        </button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const quantity = ref(1);

const totalPrice = computed(() => {
  return (
    Number(route.query.price || 0) *
    quantity.value
  ).toFixed(2);
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

/* RESET */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

/* PAGE (NO SCROLL FIX) */
.checkout-page {
  height: 100vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(
    135deg,
    #dbeafe,
    #eef2ff,
    #f5f3ff
  );

  /* padding: 20px; */
  margin-top:70px;
}
/* CARD */
.checkout-card {
  width: 100%;
  max-width: 1100px;
  height: 90vh;
  max-height: 700px;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px);
  border-radius: 35px;
  display: flex;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

/* LEFT SIDE */
.image-section {
  flex: 1;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
}

.image-section img {
  width: 100%;
  max-width: 350px;
  height: 350px;
  object-fit: contain;
  transition: 0.4s ease;
}

.image-section img:hover {
  transform: scale(1.08);
}

/* RIGHT SIDE */
.info-section {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* CATEGORY */
.category {
  display: inline-block;
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
  color: white;
  padding: 10px 18px;
  border-radius: 50px;
  font-size: 14px;
  width: fit-content;
}

/* TITLE */
.title {
  font-size: 32px;
  margin: 20px 0;
  color: #111827;
  line-height: 1.4;
}

/* PRICE */
.price {
  color: #10b981;
  font-size: 42px;
  font-weight: bold;
  margin-bottom: 25px;
}

/* QUANTITY */
.quantity-box {
  margin-bottom: 25px;
}

.quantity-box label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
}

.quantity-box input {
  width: 120px;
  padding: 12px;
  border-radius: 12px;
  border: 2px solid #ddd;
  font-size: 18px;
}

/* TOTAL */
.total {
  font-size: 26px;
  font-weight: bold;
  margin-bottom: 25px;
}

.total span {
  color: #6366f1;
}

/* BUTTON */
.pay-btn {
  border: none;
  padding: 16px;
  border-radius: 16px;
  background: linear-gradient(
    135deg,
    #6366f1,
    #8b5cf6
  );
  color: white;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s ease;
}

.pay-btn:hover {
  transform: translateY(-5px);
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .checkout-card {
    flex-direction: column;
  }

  .image-section img {
    height: 250px;
  }

  .title {
    font-size: 26px;
  }

  .price {
    font-size: 34px;
  }
}

@media (max-width: 480px) {
  .checkout-page {
    padding: 10px;
  }

  .info-section {
    padding: 25px;
  }

  .pay-btn {
    font-size: 18px;
  }
}
</style>