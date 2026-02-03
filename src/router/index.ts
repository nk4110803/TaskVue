import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import TodoManager from '../views/TodoManager.vue'
import TaskDetails from '../views/taskDetails.vue'
import Login from '../views/login.vue'
import Signup from '../views/signup.vue'
import { useUserStore } from '../stores/userStore'
const routes: RouteRecordRaw[] = [
    { 
        path: '/',
        name: 'Home',
        component: TodoManager 
    },
    { 
        path: '/task/:id', 
        name: 'TaskDetails',
        component: TaskDetails, 
        props: true 
    },
    {
        path: '/login', 
        name: 'Login',
        component: Login, 
    },
    {
        path: '/signup', 
        name: 'Signup',
        component: Signup, 
    }
]
const router=createRouter({
    history:createWebHistory(),
    routes
})
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const isAuthenticated = !!userStore.currentUser
  if (!isAuthenticated && to.path !== '/signup' && to.path !== '/login') {
    next('/signup')
  } 
  else if (isAuthenticated && (to.path === '/signup' || to.path === '/login')) {
    next('/')
  }
  else {
    next()
  }
})
export default router