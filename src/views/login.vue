<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import { useRouter } from 'vue-router'
    import { useUserStore } from '../stores/userStore'
    import { useNoficationStore } from '../stores/noficationStore'
    import AuthForm from '../components/authForm.vue'

    const router = useRouter()    
    const store = useUserStore()
    const noficationStore = useNoficationStore()
    onMounted(async (): Promise<void> => {
        await store.fetchUsers();
    });
    const handleLogin = ({username, password}:any): void => {
        if(store.login({username: username, password: password})){
            console.log('Login called if=============', username, password)
            noficationStore.notify('Successfully logged in', 'success')
            router.push('/')        
        }
        else{            
            console.log('Login called else=============', username, password)
            noficationStore.notify('Please enter correct username and password', 'error')
        }
    }
</script>

<template>
    <AuthForm 
        type="login" 
        title="Login" 
        submitLable="Login"
        @submit="handleLogin">
        <template #footer> 
            First time with us? Go to <router-link to="/signup">Sign Up</router-link>
        </template>
    </AuthForm>
</template>