<script setup lang="ts">
    import { ref } from 'vue'
    import { useRouter } from 'vue-router'
    import { useUserStore } from '../stores/userStore'
    import type { User } from '@/types'
    import { useNoficationStore } from '../stores/noficationStore'
    import AuthForm from '../components/authForm.vue'

    const router = useRouter()
    const store = useUserStore()
    const noficationStore = useNoficationStore()
    
    const signup = async ({username, password, confirmPassword}:any): Promise<void> => {
        console.log('Signup called', username, password, confirmPassword)
        if(password === confirmPassword){
            const newUser: Omit<User, 'id'> = {
                username: username,
                password: password,
                role: 'user'
            }
            const createdUser = await store.addUser(newUser)
            if(createdUser){
                store.login({username: username, password: password})
                noficationStore.notify('Successfully signed up', 'success')
                router.push('/')
            }
        }
        else{
            noficationStore.notify('Passwords do not match', 'error')
        }
    }
</script>

<template>
    <AuthForm 
        type="signup"
        title="Sign Up"
        submitLable="Sign Up"  
        @submit="signup">
        <template #footer>
            Already logged in? Go to <router-link to="/login">Login</router-link> 
        </template>
    </AuthForm>
</template>