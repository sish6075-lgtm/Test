<template>
  <header>
    <main>
      <div class="hero-section">

        <div class="section-content">

          <!-- LEFT -->
          <div class="hero-details">
             <h2 class="title">
              {{ displayText }}<span class="cursor">|</span>
            </h2><br>
            <h3 class="subtitle">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem, dolor!. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Molestiae, sint.
            </h3><br>

            <div class="button">
              <a href="#" class="button order-now">Order Now</a>
              <a href="#" class="button contact-us">Contact Us</a>
            </div>
          </div>

          <!-- RIGHT -->
          <div class="hero-image-wrapper">
            <img src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/801c75165402919.64070b1c19a36.jpg" alt="">
          </div>

        </div>
      </div>
      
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
    
    </main>
  </header>
</template>

<script>
import { ref } from "vue";

export default {
  data() {
    return {
      text: "WELCOME TO ",
      displayText: "",
      index: 0,
      isDeleting: false,

      loyaltyLinks: [
        { text: "Membership & Benefits", url: "#" }
      ],

      socialLinks: [
        { text: "Facebook", url: "#", icon: "👤" },
        { text: "Instagram", url: "#", icon: "📷" },
        { text: "TikTok", url: "#", icon: "🎵" },
        { text: "Youtube", url: "#", icon: "📺" }
      ],

      serviceLinks: [
        { text: "Online exchange policy", url: "#", icon: "❓" },
        { text: "Privacy Policy", url: "#", icon: "🛡️" },
        { text: "FAQs & guides", url: "#", icon: "💬" },
        { text: "Find a store", url: "#", icon: "📍" }
      ],

      contactLinks: [
        {
          text: "customer.care@zandokh.com",
          url: "mailto:customer.care@zandokh.com",
          icon: "✉️"
        },
        {
          text: "(+855) 085 330 330",
          url: "tel:+855085330330",
          icon: "📞"
        },
        { text: "Telegram", url: "#", icon: "✈️" }
      ],

      paymentMethods: [
        {
          name: "ABA Pay",
          src: "https://placehold.co/60x35/005a7c/fff?text=ABA"
        },
        {
          name: "Visa",
          src: "https://placehold.co/60x35/1a1f71/fff?text=Visa"
        },
        {
          name: "Mastercard",
          src: "https://placehold.co/60x35/eb001b/fff?text=MC"
        },
        {
          name: "UnionPay",
          src: "https://placehold.co/60x35/007a87/fff?text=UPI"
        },
        {
          name: "JCB",
          src: "https://placehold.co/60x35/003780/fff?text=JCB"
        },
        {
          name: "Bakong",
          src: "https://placehold.co/60x35/0c2340/fff?text=BK"
        },
        {
          name: "Wing Bank",
          src: "https://placehold.co/60x35/7cb342/fff?text=Wing"
        },
        {
          name: "Canadia",
          src: "https://placehold.co/60x35/00732f/fff?text=Canadia"
        }
      ]
    };
  },

  mounted() {
    this.typeEffect();
  },

  methods: {
    typeEffect() {
      if (!this.isDeleting) {
        // typing
        this.displayText = this.text.substring(0, this.index + 1);
        this.index++;

        if (this.index === this.text.length) {
          this.isDeleting = true;

          setTimeout(() => {
            this.typeEffect();
          }, 3000);

          return;
        }
      } else {
        // deleting
        this.displayText = this.text.substring(0, this.index - 1);
        this.index--;

        if (this.index === 0) {
          this.isDeleting = false;
        }
      }

      setTimeout(() => {
        this.typeEffect();
      }, this.isDeleting ? 80 : 120);
    }
  }
};
</script>
<style>
:root {
  background: #fff0f5;
  --white: #fff;
  --dark: #111;
  --primary: #ff7a00;
}



* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow-x: hidden;
  font-family: Arial, Helvetica, sans-serif;
}



.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 80px 60px;
}

.section-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 60px;
}



.hero-details {
  flex: 1;
  max-width: 650px;
}

.hero-details .title {
  font-size: 64px;
  font-weight: 800;
  color: var(--dark);
  line-height: 1.2;
}

.subtitle {
  font-size: 20px;
  line-height: 1.8;
  color: #333;
}


.cursor {
  animation: blink 0.8s infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.button {
  display: flex;
  gap: 20px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.button a {
  padding: 14px 32px;
  border-radius: 40px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s ease;
  display: inline-block;
}

.order-now {
  background: orange;
  color: black;
}

.contact-us {
  background: blue;
  color: white;
}

.order-now:hover,
.contact-us:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

/* ===== */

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
