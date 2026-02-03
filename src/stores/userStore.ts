import { defineStore } from 'pinia'
import { ref ,computed, onMounted} from 'vue'
import type { User,Task } from '@/types'

export const useUserStore = defineStore('users', () => {
    // State
    const users = ref<User[]>([])
    const currentUser = ref<User | null>(JSON.parse(localStorage.getItem('currentUser') || 'null'))
    const API_URL = 'http://localhost:3000/users'

    // Actions
    const fetchUsers = async (): Promise<void> => {
        try {
            const response = await fetch(API_URL)
            if (!response.ok) {
                throw new Error(`Server responded with ${response.status}`);
            }
            const data: User[] = await response.json()
            users.value = data
        } catch (error) {
            console.error('Error fetching users from API:', error)
        }
    }   
    const addUser = async(newUser: Omit<User, 'id'>): Promise<User|null> => {
        try{
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            })
            const createdUser: User = await response.json()
            users.value.push(createdUser)
            return createdUser;
        }
        catch(error){
            console.error('Error adding user to API:', error)
            return null;
        }
    }    

     // Getters
    const isAdmin = computed((): boolean => currentUser.value?.role === 'admin')

    // Helpers
    const login = (user: Omit<User, 'id' | 'role'>): boolean => {
        const userExists = users.value.find(u => u.username === user.username && u.password === user.password)
        if (userExists) {
            currentUser.value = userExists
            localStorage.setItem('currentUser', JSON.stringify(userExists))
            return true
        }
        return false
    }
    const logout = (): void => {
        currentUser.value = null
        localStorage.removeItem('currentUser')
    }
    const isOwner = (task:Task): boolean => {
        if (!currentUser.value || !task) return false;
        return currentUser.value.id === task.ownerId;
    }
    const isAssigned = (task:Task): boolean => {
        if (!currentUser.value || !task) return false;
        return currentUser.value.id === task.assignedTo;
    }

    return {
        users,
        fetchUsers,
        addUser,
        login,
        currentUser,
        isOwner,
        isAdmin,
        isAssigned,
        logout
    }
})
