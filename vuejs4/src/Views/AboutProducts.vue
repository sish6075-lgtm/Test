<template>
  <div>

    <!-- FIXED HEADER -->
    <div class="top-bar">
      <span class="brand">
        TEN11 (1774 Items)
      </span>

      <button class="filter-btn">
        ☰ Filter
      </button>

      <div class="categories">
        <button>SALE (1100)</button>
        <button>WOMEN (960)</button>
        <button>MEN (815)</button>
      </div>

      <button class="sort-btn">
        ⬍ Sort by: Recommend
      </button>
    </div>

    <!-- PRODUCT PAGE -->
    <div class="product-page">
      <h1 class="title">
        🛍️ Trending Products
      </h1>

      <p class="subtitle">
        Discover premium products
        from Fake Store API
      </p>

      <!-- Loading -->
      <div
        v-if="loading"
        class="loading"
      >
        Loading products...
      </div>

      <!-- Error -->
      <div
        v-if="error"
        class="error"
      >
        {{ error }}
      </div>

      <!-- PRODUCTS -->
      <div class="product-grid">
        <div
          class="card"
          v-for="item in products"
          :key="item.id"
        >
          <div class="image-box">
            <img
              :src="item.image"
              :alt="item.title"
            />
          </div>

          <div class="content">
            <span class="category">
              {{ item.category }}
            </span>

            <h3 class="product-title">
              {{ item.title }}
            </h3>

            <div class="bottom">
              <h2 class="price">
                ${{ item.price }}
              </h2>

              <button
                class="btn"
                @click="goToSell(item)"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CONTACT SECTION -->
    <section class="contact-section">
      <div class="contact-wrapper">

        <div class="contact-title">
          <h1>Contact Us</h1>
          <div class="line"></div>
        </div>

        <div class="contact-grid">

          <!-- LEFT -->
          <div class="contact-info">
            <div class="item">
              📍 123 Campsite Avenue
            </div>

            <div class="item">
              ✉️ info@coffeeshop.com
            </div>

            <div class="item">
              📞 (123) 456-78909
            </div>

            <div class="item">
              🕒 Mon-Fri: 9AM - 5PM
            </div>

            <div class="item">
              🌐 codingnepalweb.com
            </div>
          </div>

          <!-- RIGHT -->
          <form class="contact-form">
            <input
              type="text"
              placeholder="Your name"
            />

            <input
              type="email"
              placeholder="Your email"
            />

            <textarea
              rows="5"
              placeholder="Your message"
            ></textarea>

            <button type="submit">
              Submit
            </button>
          </form>

        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const products = ref([]);
const loading = ref(true);
const error = ref("");

const getProducts = async () => {
  try {
    const res = await fetch(
      "https://fakestoreapi.com/products"
    );

    if (!res.ok) {
      throw new Error(
        "Failed to fetch products"
      );
    }

    products.value =
      await res.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const goToSell = (product) => {
  router.push({
    path: "/sell",
    query: {
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
    },
  });
};

onMounted(() => {
  getProducts();
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* PAGE */
.product-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 160px 30px 40px;
}

/* HEADER */
.top-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  background: white;
  padding: 20px 30px;

  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;

  box-shadow:
    0 4px 15px
    rgba(0,0,0,0.08);

  z-index: 1000;
}
.top-bar{
  margin-top: 90px;
}
.brand {
  font-size: 22px;
  font-weight: bold;
}

.categories {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.filter-btn,
.sort-btn,
.categories button {
  border: 1px solid #ddd;
  background: white;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

.filter-btn:hover,
.sort-btn:hover,
.categories button:hover {
  background: black;
  color: white;
}

/* TITLE */
.title {
  text-align: center;
  font-size: 40px;
  margin-top: 30px;
}

.subtitle {
  text-align: center;
  color: #666;
  margin: 15px 0 40px;
}

/* GRID */
.product-grid {
  display: grid;
  grid-template-columns:
    repeat(
      auto-fit,
      minmax(260px, 1fr)
    );
  gap: 25px;
}

/* CARD */
.card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  transition: .3s;
  box-shadow:
    0 6px 20px
    rgba(0,0,0,0.08);
}

.card:hover {
  transform:
    translateY(-8px);
}

.image-box {
  height: 250px;
  padding: 20px;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.content {
  padding: 20px;
}

.category {
  font-size: 12px;
  color: #777;
}

.product-title {
  margin: 12px 0;
  font-size: 18px;
  height: 55px;
  overflow: hidden;
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  color: crimson;
}

.btn {
  border: none;
  background: black;
  color: white;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
}

.btn:hover {
  background: crimson;
}

/* CONTACT */
.contact-section {
  background: #fff0f5;
  padding: 80px 20px;
}

.contact-wrapper {
  max-width: 1100px;
  margin: auto;
}

.contact-title {
  text-align: center;
  margin-bottom: 30px;
}

.line {
  width: 60px;
  height: 4px;
  background: orange;
  margin: auto;
}

.contact-grid {
  display: grid;
  grid-template-columns:
    1fr 1fr;
  gap: 30px;

  background: white;
  padding: 30px;
  border-radius: 20px;
}

.contact-info .item {
  margin-bottom: 15px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-form input,
.contact-form textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.contact-form button {
  border: none;
  background: black;
  color: white;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
}

/* MOBILE */
@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-page {
    padding: 220px 20px 30px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
  }

  .title {
    font-size: 30px;
  }
}
</style>