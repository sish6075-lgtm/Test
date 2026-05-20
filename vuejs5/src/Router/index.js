import { createRouter ,createWebHashHistory} from "vue-router";
import HomePage from "../Page/HomePage.vue";
import AboutPage from "../Page/AboutPage.vue";
import MenuPage from "../Page/ContactPage.vue";
const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/menu',component: MenuPage}
]

const router =createRouter({
    history:createWebHashHistory(),
    routes
})
export default router