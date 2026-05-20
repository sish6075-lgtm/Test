<template>
   <header>
        <nav class="navbar">
            <div class="logo">BURGER<span>LAB</span></div>
            <ul class="nav-links" id="navLinks">
                <li><a href="#home">Home</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <div class="burger-menu" id="hamburger">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
    </header>

    <main>
        <!-- Hero Section -->
        <section id="home" class="hero">
            <div class="hero-content">
                <h1>Bite Into Heaven</h1>
                <p>Premium beef, secret spices, and locally sourced buns.</p>
                <button class="btn-primary">Order Delivery</button>
            </div>
        </section>

        <!-- Menu Section -->
        <section id="menu" class="menu-section">
            <h2>Our Signature Burgers</h2>
            <div class="menu-grid" id="burger-container">
                <!-- Burger Cards will be injected here by JS or hardcoded -->
                <div class="card">
                    <div class="price">$14</div>
                    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500" alt="Burger">
                    <h3>The Classic</h3>
                    <p>Cheddar, lettuce, tomato, and onion.</p>
                    <button class="btn-add">Add to Order</button>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Burger Lab. Stay Hungry.</p>
    </footer>
  </template>

  <style  >
  :root {
    --primary: #ff6600;
    --dark: #1a1a1a;
    --light: #f4f4f4;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body { font-family: 'Poppins', sans-serif; line-height: 1.6; background: var(--light); }

/* Navigation */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 5%;
    background: var(--dark);
    color: white;
    position: sticky;
    top: 0;
    z-index: 100;
}

.logo { font-family: 'Bangers', cursive; font-size: 2rem; color: var(--primary); }
.logo span { color: white; }

.nav-links { display: flex; list-style: none; }
.nav-links li a { color: white; text-decoration: none; margin-left: 2rem; transition: 0.3s; }
.nav-links li a:hover { color: var(--primary); }

/* Hero */
.hero {
    height: 90vh;
    background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
                url('https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2000');
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
}

.hero h1 { font-family: 'Bangers'; font-size: 5rem; margin-bottom: 1rem; }

/* Menu Cards */
.menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    padding: 4rem 5%;
}

.card {
    background: white;
    padding: 1.5rem;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    position: relative;
}

.card img { width: 100%; border-radius: 10px; margin-bottom: 1rem; }
.price { 
    position: absolute; top: 10px; right: 10px; 
    background: var(--primary); color: white; 
    padding: 5px 15px; border-radius: 20px; font-weight: bold;
}

.btn-primary, .btn-add {
    background: var(--primary);
    color: white;
    border: none;
    padding: 0.8rem 2rem;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    margin-top: 1rem;
}

/* Mobile Menu */
@media (max-width: 768px) {
    .nav-links { display: none; } /* Add JS to toggle this */
    .hero h1 { font-size: 3rem; }
}
 </style>