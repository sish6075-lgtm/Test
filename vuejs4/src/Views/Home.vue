<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from "vue";

let interval;

// SLIDER


const handleNext = () => {
  const list =
    document.querySelector(".list");

  const items =
    document.querySelectorAll(".item");

  list.appendChild(items[0]);
};

const handlePrev = () => {
  const list =
    document.querySelector(".list");

  const items =
    document.querySelectorAll(".item");

  list.prepend(
    items[items.length - 1]
  );
};

// ====================
// TYPING EFFECT
// ====================

const text = ref("WELCOME TO ");
const displayText = ref("");
const index = ref(0);
const isDeleting = ref(false);

const typeEffect = () => {
  if (!isDeleting.value) {
    // typing
    displayText.value =
      text.value.substring(
        0,
        index.value + 1
      );

    index.value++;

    if (
      index.value ===
      text.value.length
    ) {
      isDeleting.value = true;

      setTimeout(() => {
        typeEffect();
      }, 3000);

      return;
    }
  } else {
    // deleting
    displayText.value =
      text.value.substring(
        0,
        index.value - 1
      );

    index.value--;

    if (index.value === 0) {
      isDeleting.value = false;
    }
  }

  setTimeout(() => {
    typeEffect();
  }, isDeleting.value ? 80 : 120);
};

// ====================
// FOOTER DATA
// ====================

const loyaltyLinks = ref([
  {
    text: "Membership & Benefits",
    url: "#"
  }
]);

const socialLinks = ref([
  {
    text: "Facebook",
    url: "#",
    icon: "👤"
  },
  {
    text: "Instagram",
    url: "#",
    icon: "📷"
  },
  {
    text: "TikTok",
    url: "#",
    icon: "🎵"
  },
  {
    text: "Youtube",
    url: "#",
    icon: "📺"
  }
]);

const serviceLinks = ref([
  {
    text: "Online exchange policy",
    url: "#",
    icon: "❓"
  },
  {
    text: "Privacy Policy",
    url: "#",
    icon: "🛡️"
  },
  {
    text: "FAQs & guides",
    url: "#",
    icon: "💬"
  },
  {
    text: "Find a store",
    url: "#",
    icon: "📍"
  }
]);

const contactLinks = ref([
  {
    text:
      "customer.care@zandokh.com",
    url:
      "mailto:customer.care@zandokh.com",
    icon: "✉️"
  },
  {
    text:
      "(+855) 085 330 330",
    url:
      "tel:+855085330330",
    icon: "📞"
  },
  {
    text: "Telegram",
    url: "#",
    icon: "✈️"
  }
]);

const paymentMethods = ref([
  {
    name: "ABA Pay",
    src:
      "https://placehold.co/60x35/005a7c/fff?text=ABA"
  },
  {
    name: "Visa",
    src:
      "https://placehold.co/60x35/1a1f71/fff?text=Visa"
  },
  {
    name: "Mastercard",
    src:
      "https://placehold.co/60x35/eb001b/fff?text=MC"
  },
  {
    name: "UnionPay",
    src:
      "https://placehold.co/60x35/007a87/fff?text=UPI"
  },
  {
    name: "JCB",
    src:
      "https://placehold.co/60x35/003780/fff?text=JCB"
  },
  {
    name: "Bakong",
    src:
      "https://placehold.co/60x35/0c2340/fff?text=BK"
  },
  {
    name: "Wing Bank",
    src:
      "https://placehold.co/60x35/7cb342/fff?text=Wing"
  },
  {
    name: "Canadia",
    src:
      "https://placehold.co/60x35/00732f/fff?text=Canadia"
  }
]);

// ====================
// LIFECYCLE
// ====================

onMounted(() => {
  interval = setInterval(() => {
    handleNext();
  }, 5000);

  typeEffect();
});

onBeforeUnmount(() => {
  clearInterval(interval);
});
</script>

<template>
  <div class="carousel">

      <!-- BUTTONS -->
    <button class="nav prev" @click="handlePrev">‹</button>
    <button class="nav next" @click="handleNext">›</button>

    <div class="list">


      <!-- Slide 1 -->
      <div
        class="item"
        style="background-image: url('https://theformalclub.in/cdn/shop/articles/India_Best_Shirt_Brand_75344fee-3e74-4c12-b1cc-9445ca507847.jpg?v=1775716406&width=1200');"
      >
        <div class="overlay"></div>

        <div class="content">
          <div class="title">Coffee</div>

          <div class="name">
            Hot Coffee
          </div>

          <div class="des">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis!
             Lorem ipsum dolor sit amet consectetur adipisicing elit.
           <br> Ipsa, perferendis <br>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae nemo ratione dolores culpa libero placeat molestiae saepe? Perspiciatis, in. Fuga.
          
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

      <!-- Slide 2 -->
      <div
        class="item"
        style="background-image: url('data:image/jpeg;base64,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');"
      >
        <div class="overlay"></div>

        <div class="content">
          <div class="title">Latte</div>

          <div class="name">
            Fresh Latte
          </div>

          <div class="des">
            Enjoy delicious creamy latte coffee with premium beans. <br>   Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis!
             Lorem ipsum dolor sit amet consectetur adipisicing elit.
           <br> Ipsa, perferendis <br>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae nemo ratione dolores culpa libero placeat molestiae saepe? Perspiciatis, in. Fuga.
          
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

      <!-- Slide 3 -->
      <div
        class="item"
        style="background-image: url('https://www.shutterstock.com/image-vector/stay-cool-shine-modern-typography-260nw-2209811073.jpg');"
      >
        <div class="overlay"></div>
         <div class="overlay"></div>

        <div class="content">
          <div class="title">Coffee</div>

          <div class="name">
            Hot Coffee
          </div>

          <div class="des">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis!   Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis!
             Lorem ipsum dolor sit amet consectetur adipisicing elit.
           <br> Ipsa, perferendis <br>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae nemo ratione dolores culpa libero placeat molestiae saepe? Perspiciatis, in. Fuga.
          
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

      <!-- Slide 4 -->
      <div
        class="item"
        style="background-image: url('https://sharpmagazine.com/wp-content/uploads/2017/08/Graphic-tees.jpg');"
      >
        <div class="overlay"></div>
         <div class="overlay"></div>

        <div class="content">
          <div class="title">Coffee</div>

          <div class="name">
            Hot Coffee
          </div>

          <div class="des">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi iusto obcaecati non,  <br>
            nemo inventore delectus facere eveniet repudiandae quam deserunt.
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

      <!-- Slide 5 -->
      <div
        class="item"
        style="background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjbplB3mQ_oYprWyhJ7bhB2SkcyQrwOADJGFMTAlBEbQ&s');"
      >
        <div class="overlay"></div>

        <div class="content">
          <div class="title">Coffee</div>

          <div class="name">
            Hot Coffee
          </div>

          <div class="des">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis <br>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae nemo ratione dolores culpa libero placeat molestiae saepe? Perspiciatis, in. Fuga.
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

      <!-- Slide 6 -->
      <div
        class="item"
        style="background-image: url('https://app.dropinblog.com/uploaded/blogs/34237239/files/Nike_top_10.png');"
      >
        <div class="overlay"></div>
          <div class="content">
          <div class="title">Coffee</div>

          <div class="name">
            Hot Coffee
          </div>

          <div class="des">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ipsa, perferendis!
             Lorem ipsum dolor sit amet consectetur adipisicing elit.
           <br> Ipsa, perferendis <br>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae nemo ratione dolores culpa libero placeat molestiae saepe? Perspiciatis, in. Fuga.
          
          </div>

          <div class="btn">
            <button>See More</button>
            <button>Order Now</button>
          </div>
        </div>
      </div>

    </div>
  </div>
    
  <!-- About section -->
       <!-- <div class="about-section">
        <div class="section-contant">
          <div class="about-imge-wrapper">
            <img src="https://img.freepik.com/premium-psd/coffee-shop-drink-menu-promotion-social-media-instagram-post-banner-template-design_505751-6443.jpg" alt=""
            class="about-image">
          </div>
          <div class="about-datails">
            <h2 class="section-tittle">About us</h2>
            <p >Lorem cipsum dolor sit amet consectetur adipisicing elit.
               Natus, consequuntur porro blanditiis rerum itaque eligendi optio sapiente tenetur accusantium, eos magnam. 
               Quidem dolor maxime possimus perspiciatis, ipsum sunt blanditiis at minus provident saepe maiores necessitatibus est, 
               mollitia ex nam odit? Ad quae consectetur placeat reiciendis voluptas nostrum facilis consequatur non.</p>
            <div class="social-link-link">
            <i class="bi bi-facebook"></i>
            <i class="bi bi-messenger"></i>
            <i class="bi bi-meta"></i>
            <i class="bi bi-whatsapp"></i>
            </div>
          </div> 
        </div>
       </div> -->

  <!-- Mennu section -->
       <div class="container">

  <!-- Top Category Bar -->
  <div class="top-bar">
    <span class="brand">TEN11 (1774 Items)</span>

    <button class="filter-btn">☰ Filter</button>

    <div class="categories">
      <button>SALE (1100)</button>
      <button>WOMEN (960)</button>
      <button>MEN (815)</button>
    </div>

    <button class="sort-btn">⬍ Sort by: Recommend</button>
  </div>

  <!-- Product Section -->
  <div class="menu-section">
    <h2 class="section-title">Our Shirts</h2>

    <div class="section-content">
      <ul class="menu-list">

        <!-- Card 1 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Black T-Shirt"
          >

          <h3 class="name">Black T-Shirt</h3>
          <p class="price">$25.00</p>

          <p class="text">
            Premium cotton t-shirt with soft fabric and modern fit.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>

        <!-- Card 2 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="White T-Shirt"
          >

          <h3 class="name">White T-Shirt</h3>
          <p class="price">$29.00</p>

          <p class="text">
            Stylish oversized white t-shirt for everyday comfort.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>

        <!-- Card 3 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 4-->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 5 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 6 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 7 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 8 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 9 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 10 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 11 -->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>
        <!-- Card 12-->
        <li class="menu-item">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
            class="menu-image"
            alt="Fashion Shirt"
          >

          <h3 class="name">Fashion Shirt</h3>
          <p class="price">$35.00</p>

          <p class="text">
            Trendy fashion shirt with premium material.
          </p>

          <button class="buy-btn">Buy Now</button>
        </li>

      </ul>
    </div>
  </div>

</div>
  <!-- Gallery section -->
    <section class="gallery-section">
         <h2 class="section-tittle">Gallery</h2>

  <ul class="gallery-list">
    <li class="gallery-item">
      <img src="https://img.freepik.com/premium-vector/coffee-shop-poster-template-flat-design_618890-269.jpg" class="gallery-image">
    </li>
     
    <li class="gallery-item">
      <img src="https://foodal.com/wp-content/uploads/2024/02/Five-of-the-Easiest-Coffee-Hacks-for-a-Tastier-Brew-Feature.jpg" class="gallery-image">
    </li>
    <li class="gallery-item">
      <img src="https://media.istockphoto.com/id/990319924/photo/coffee-on-a-brown-background-with-copy-space.jpg?s=1024x1024&w=is&k=20&c=t6YOBqR1RRFfnSk2JzDj20chRYLl86nUQYgSHm7WpxQ=  " class="gallery-image">
    </li>
    <li class="gallery-item">
      <img src="https://radiant.edu.np/wp-content/uploads/2025/11/istockphoto-1179920110-612x612-1.jpg" class="gallery-image">
    </li>
    <li class="gallery-item">
      <img src="https://www.astronauts.id/blog/wp-content/uploads/2023/03/Ragam-Jenis-Kopi-di-Indonesia-yang-Mendunia-1024x683.jpg" class="gallery-image">
    </li>
    <li class="gallery-item">
      <img src="https://static.vecteezy.com/system/resources/previews/060/265/506/non_2x/coffee-with-smoky-aroma-and-coffee-beans-on-wooden-table-with-black-background-photo.jpg  " class="gallery-image">
    </li>
    
  </ul>
    </section>
     <div>
        <footer class="zando-footer">
    <div class="footer-grid">
      
      <div class="footer-col">
        <h3 class="col-title">Zando App</h3>
        <div class="qr-container">
          <img src="https://placehold.co/120x120?text=QR+Code" alt="Zando App" class="qr-code" />
        </div>
      </div>

      <div class="footer-col">
        <h3 class="col-title">Loyalty</h3>
        <ul class="link-list">
          <li v-for="link in loyaltyLinks" :key="link.text">
            <a :href="link.url" class="footer-link">
              <span class="icon">❤️</span> {{ link.text }}
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="col-title">Follow Us</h3>
        <ul class="link-list">
          <li v-for="link in socialLinks" :key="link.text">
            <a :href="link.url" class="footer-link">
              <span class="icon">{{ link.icon }}</span> {{ link.text }}
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="col-title">Customer Services</h3>
        <ul class="link-list">
          <li v-for="link in serviceLinks" :key="link.text">
            <a :href="link.url" class="footer-link">
              <span class="icon">{{ link.icon }}</span> {{ link.text }}
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3 class="col-title">Contact Us</h3>
        <ul class="link-list">
          <li v-for="link in contactLinks" :key="link.text">
            <a :href="link.url" class="footer-link">
              <span class="icon">{{ link.icon }}</span> {{ link.text }}
            </a>
          </li>
        </ul>
      </div>

    </div>

    <div class="payment-section">
      <h3 class="col-title">We Accept</h3>
      <div class="payment-flex">
        <div v-for="gate in paymentMethods" :key="gate.name" class="logo-box">
          <img :src="gate.src" :alt="gate.name" />
        </div>
        
        <div class="text-payment-box">
          <span class="icon">🏛️</span> Bank Transfer
        </div>
        <div class="text-payment-box">
          <span class="icon">💵</span> Cash on Delivery
        </div>
      </div>
    </div>
  </footer>
    </div>
</template>

<style scoped>
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.carousel{
  width: 100%;
  height: 100vh;
  overflow: hidden;
  position: relative;
  background: #000;
}

.list{
  width: 100%;
  height: 100%;
  position: relative;
}

/* SLIDES */
.carousel .list .item{
  width: 180px;
  height: 250px;

  position: absolute;

  top: 78%;
  left: 70%;

  transform: translateY(-70%);

  border-radius: 20px;
  overflow: hidden;

  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  box-shadow: 0 25px 50px rgba(0,0,0,0.4);

  transition: 1s ease;
}

/* DARK OVERLAY */
.overlay{
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0,0,0,0.7),
    rgba(0,0,0,0.2)
  );
}

/* ACTIVE SLIDES */
.carousel .list .item:nth-child(1),
.carousel .list .item:nth-child(2){
  width: 100%;
  height: 100%;

  top: 0;
  left: 0;

  transform: translate(0,0);

  border-radius: 0;
}

/* PREVIEW CARDS */
.carousel .list .item:nth-child(3){
  left: 67%;
}

.carousel .list .item:nth-child(4){
  left: calc(67% + 200px);
}

.carousel .list .item:nth-child(5){
  left: calc(67% + 400px);
}

.carousel .list .item:nth-child(6){
  left: calc(67% + 600px);
}

/* HIDDEN */
.carousel .list .item:nth-child(n+7){
  left: calc(67% + 800px);
  opacity: 0;
}

/* CONTENT */
.item .content{
  position: absolute;

  top: 50%;
  left: 100px;

  transform: translateY(-50%);

  width: 500px;

  color: white;

  display: none;

  z-index: 2;

  animation: animate 1s ease;
}

/* SHOW CONTENT */
.item:nth-child(2) .content{
  display: block;
}

.nav {
  position: absolute;
  top: 50%;
   top: calc(50% + 300px);
  transform: translateY(-50%);
  z-index: 10;

  width: 50px;
  height: 50px;

  border-radius: 50%;
  border: none;

  font-size: 30px;
  cursor: pointer;

  background: rgba(255,255,255,0.2);
  color: white;
}

/* CENTER GROUP */
.prev {
  left: 50%;
  transform: translate(-120%, -50%);
}

.next {
  left: 50%;
  transform: translate(20%, -50%);
}



@keyframes animate{
  from{
    opacity: 0;
    transform: translateY(-40%);
    filter: blur(10px);
  }
  to{
    opacity: 1;
    transform: translateY(-50%);
    filter: blur(0);
  }
}

.content .title{
  font-size: 70px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.content .name{
  font-size: 45px;
  font-weight: bold;

  color: #ffb347;

  margin: 10px 0 20px;
}

.content .des{
  font-size: 16px;
  line-height: 1.8;

  margin-bottom: 30px;

  color: rgba(255,255,255,0.85);
}
.content .btn{
  display: flex;
  gap: 15px;
}

.content .btn button{
  padding: 13px 30px;

  border: none;
  outline: none;

  border-radius: 40px;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;
}

.content .btn button:first-child{
  background: white;
  color: black;
}

.content .btn button:last-child{
  background: transparent;
  border: 2px solid white;
  color: white;
}

.content .btn button:hover{
  transform: translateY(-5px);
}


@media(max-width: 768px){

  .item .content{
    left: 25px;
    width: 85%;
  }

  .content .title{
    font-size: 40px;
  }

  .content .name{
    font-size: 28px;
  }

  .content .des{
    font-size: 14px;
  }

  .carousel .list .item{
    width: 110px;
    height: 170px;
  }

  .carousel .list .item:nth-child(3){
    left: 58%;
  }

  .carousel .list .item:nth-child(4){
    left: calc(58% + 120px);
  }

  .carousel .list .item:nth-child(5),
  .carousel .list .item:nth-child(6){
    opacity: 0;
  }
}


 /* <!-- About section --> */
 /* .section-tittle{
  color: black;
  text-align: center;
  padding: 50px 0 50px;
  text-transform: uppercase;
}
.section-tittle {
  color: black;
  font-size: 30px;
  font-size: Rage Italic;

}
.section-tittle::after{
  content: "";
  width: 80px;
  height: 5px;
  display: block;
  margin: 10px auto 0;
  border-radius: 5px;
  background-color: #ff7a00;
}
.about-datails p {
  font-size: 18px;
  line-height: 1.9;
  background:black;
  padding: 25px;
  border-radius: 18px;
  margin-top: 30px;
}
  .about-section{
   background: #fff0f5;
  }
.about-section {
  padding: 80px 20px;
}
.about-section .about-datails p {
  font-size: 25px;      
  line-height: 1.8;     
  color:white;         
  font-family: Arial, sans-serif; 
}
.about-section .section-contant {
  display: flex;
  gap: 50px;
  align-items: center;
  justify-content: space-between;
}
.about-section .about-imge-wrapper .about-image {
  width: 500px;
  height: 500px;
  object-fit: cover;
  border-radius: 50%;
}

.about-section .about-datails {
  max-width: 600px;
  line-height: 1.7;
  font-size: 18px;
}

.about-section .social-link-link {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}


.contact-page {
  min-height: 100vh;
  background: #fff0f5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.title {
  text-align: center;
  margin-bottom: 40px;
}

.section-tittle p {
  background-color: blue;
  font-size: 32px;
  font-weight: bold;
  text-transform: uppercase;
  color: #111;
}

.line {
  width: 60px;
  height: 4px;
  background: orange;
  margin: 8px auto 0;
  border-radius: 10px;
}
 
.container {
  width: 100%;
  max-width: 1100px;
  background: white;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.left {
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: #444;
}

.item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.item i {
  font-size: 18px;
  color: #333;
}

.right {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.right input,
.right textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
  font-size: 14px;
}

.right input:focus,
.right textarea:focus {
  border-color: orange;
  box-shadow: 0 0 5px rgba(255,165,0,0.5);
}

.right button {
  background: #4b0f1b;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: 0.3s;
}

.right button:hover {
  background: #6a1425;
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .about-section .section-contant {
    flex-direction: column;
    text-align: center;
  }

  .about-section .about-imge-wrapper .about-image {
    width: 250px;
    height: 250px;
  }
}

@media (max-width: 480px) {
  .about-section {
    padding: 50px 15px;
  }

  .about-section .about-imge-wrapper .about-image {
    width: 200px;
    height: 200px;
  }

  .about-section .about-datails {
    font-size: 16px;
  }

  .about-section .social-link-link {
    justify-content: center;
    gap: 15px;
  }
}
 */

/* ================ */

.container {
  width: 95%;
  margin: auto;
  padding: 20px 0;
}

/* Top Bar */
.top-bar {
  background: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  padding: 15px 20px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.08);
  /* position: fixed; */
}

.brand {
  font-size: 22px;
  font-weight: bold;
}

.filter-btn,
.sort-btn,
.categories button {
  padding: 10px 20px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

.filter-btn:hover,
.sort-btn:hover,
.categories button:hover {
  background: #000;
  color: #fff;
}

.categories {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

/* Section */
.section-title {
  text-align: center;
  margin-bottom: 30px;
  font-size: 32px;
  font-weight: bold;
}

/* Cards */
.menu-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  list-style: none;
}

.menu-item {
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  padding: 20px;
  text-align: center;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  transition: transform 0.3s ease;
}

.menu-item:hover {
  transform: translateY(-8px);
}

.menu-image {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 12px;
}

.name {
  margin-top: 15px;
  font-size: 22px;
  font-weight: bold;
}

.price {
  color: #ff4d4d;
  font-size: 20px;
  margin: 10px 0;
  font-weight: bold;
}

.text {
  color: #666;
  font-size: 14px;
  margin-bottom: 18px;
}

.buy-btn {
  width: 100%;
  padding: 12px;
  border: none;
  background: black;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

.buy-btn:hover {
  background: #ff4d4d;
}

/* Responsive */
@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: flex-start;
  }

  .brand {
    font-size: 18px;
  }

  .section-title {
    font-size: 26px;
  }
}

/* =================== */
/* Menu Section ..*/
.menu-section {
  padding: 60px 20px;
  background: #f8f8f8;
}

.section-title {
  text-align: center;
  font-size: 40px;
  margin-bottom: 40px;
  color: #222;
}

.menu-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 30px;
  list-style: none;
}

.menu-item {
  background: #fff;
  padding: 20px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  transition: 0.3s;
}

.menu-item:hover {
  transform: translateY(-10px);
}

.menu-image {
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 15px;
}

.name {
  font-size: 24px;
  margin-top: 15px;
  color: #111;
}

.price {
  color: #ff6600;
  font-size: 22px;
  font-weight: bold;
  margin: 10px 0;
}

.text {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.buy-btn {
  padding: 12px 25px;
  border: none;
  background: #ff6600;
  color: white;
  border-radius: 30px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

.buy-btn:hover {
  background: #222;
}

/* Gallery-section */

.gallery-section{
  background-color: rgb(79, 47, 53);
}
.gallery-section {
  padding: 50px 20px;
}

/* grid layout */
.gallery-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 0;
}

.gallery-item {
  list-style: none;
  overflow: hidden;
  border-radius: 10px;
}

/* image */
.gallery-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: 0.3s;
}

/* hover effect */
.gallery-item:hover .gallery-image {
  transform: scale(1.1);
}

/* Tablet */
@media (max-width: 768px) {
  .gallery-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile → 1 column (1 row = 1 item per row) */
@media (max-width: 480px) {
  .gallery-list {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 480px) {
  .gallery-image {
    height: 200px;
  }
}
@media (max-width: 600px) {

  .hero-section {
    padding: 30px 15px;
  }

  .hero-details h2 {
    font-size: 24px;
  }

  .hero-details h3 {
    font-size: 14px;
  }

  .hero-image-wrapper img {
    width: 220px;
  }

  .button-group {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 80%;
    text-align: center;
  }
}
@media (max-width: 992px) {
  .menu-list {
    grid-template-columns: repeat(2, 1fr);
  }

  .section-title {
    font-size: 32px;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .menu-list {
    grid-template-columns: 1fr;
  }

  .menu-item {
    padding: 15px;
  }

  .menu-image {
    height: 220px;
  }

  .section-title {
    font-size: 26px;
  }
}
 
.hero-image-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
}

.hero-image-wrapper img {
  width: 100%;
  max-width: 1000px;
  border-radius: 20px;
  transition: 0.3s ease;
  filter: drop-shadow(0 15px 20px rgba(0, 0, 0, 0.25));
}

.hero-image-wrapper img:hover {
  transform: translateY(-10px);
}


.zando-footer {
  width: 100%;
  background: #ffffff;
  color: #111111;
  padding: 50px 60px;
  border-top: 1px solid #e5e7eb;
}

.footer-grid {
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.col-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 18px;
  text-transform: uppercase;
}

.link-list {
  list-style: none;
}

.link-list li {
  margin-bottom: 12px;
}

.footer-link {
  color: #333;
  text-decoration: none;
  font-size: 14px;
  transition: 0.3s;
  display: flex;
  align-items: center;
}

.footer-link:hover {
  color: var(--primary);
}

.icon {
  margin-right: 8px;
}


.qr-container {
  width: 120px;
  height: 120px;
  border: 1px solid #ddd;
  padding: 5px;
}

.qr-code {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.payment-section {
  max-width: 1200px;
  margin: auto;
  border-top: 1px solid #eee;
  padding-top: 30px;
}

.payment-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.logo-box {
  border: 1px solid #ddd;
  border-radius: 6px;
  overflow: hidden;
  height: 38px;
}

.logo-box img {
  height: 100%;
  object-fit: contain;
}

.text-payment-box {
  display: flex;
  align-items: center;
  gap: 5px;
  border: 1px solid #ddd;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 13px;
}

@media (max-width: 1024px) {
  .hero-section {
    padding: 120px 40px 60px;
  }

  .section-content {
    gap: 40px;
  }

  .hero-details .title {
    font-size: 50px;
  }

  .subtitle {
    font-size: 18px;
  }

  .hero-image-wrapper img {
    max-width: 420px;
  }

  .footer-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 110px 20px 50px;
  }

  .section-content {
    flex-direction: column-reverse;
    text-align: center;
    gap: 40px;
  }

  .hero-details {
    max-width: 100%;
  }

  .hero-details .title {
    font-size: 42px;
  }

  .subtitle {
    font-size: 16px;
    line-height: 1.7;
  }

  .button {
    justify-content: center;
  }

  .button a {
    width: 200px;
    text-align: center;
  }

  .hero-image-wrapper img {
    max-width: 320px;
  }

  .zando-footer {
    padding: 40px 20px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
  }
}

@media (max-width: 500px) {
  .hero-details .title {
    font-size: 32px;
  }

  .subtitle {
    font-size: 15px;
  }

  .hero-image-wrapper img {
    max-width: 250px;
  }

  .button {
    flex-direction: column;
    align-items: center;
  }

  .button a {
    width: 100%;
    max-width: 250px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
  }

  .payment-flex {
    gap: 8px;
  }

  .text-payment-box {
    width: 100%;
    justify-content: center;
  }
}


@media (max-width: 360px) {
  .hero-details .title {
    font-size: 28px;
  }

  .subtitle {
    font-size: 14px;
  }

  .hero-image-wrapper img {
    max-width: 210px;
  }

  .button a {
    font-size: 14px;
    padding: 12px 20px;
  }
}

</style>
