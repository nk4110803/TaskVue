import { defineStore } from 'pinia'
import { useUserStore } from './userStore'
import { ref ,computed,watch, onMounted} from 'vue'
import type { Task } from '@/types'
export const useTaskStore = defineStore('tasks', () => {
    // State
    const userStore = useUserStore()
    const tasks = ref<Task[]>([])
    const filter = ref<'all' | 'completed' | 'pending'>('all')
    const searchQuery = ref('')
    const assignedTo = ref<string | null>(null)
    const API_URL = 'http://localhost:3000/tasks'

    // Actions
    const fetchTasks = async (): Promise<void> => {
        try{
            const response = await fetch(API_URL)
            const data: Task[] = await response.json()
            tasks.value = data
        }catch(error){
            console.error('Error fetching tasks from API:', error)
        }
    }
    const addTask = async (newTTask:string): Promise<void> => {
        if (newTTask.trim() !== '') {
            const date = new Date();
            date.setDate(date.getDate() + 7);
            const defaultDeadline = date.toISOString().split('T')[0];
            const newTask: Omit<Task, 'id'> = {
                text: newTTask,
                description:`${newTTask}: `,
                deadline:defaultDeadline,
                completed: false,
                isEdditing: false,
                ownerId: userStore.currentUser ? userStore.currentUser.id : null,
                assignedTo: assignedTo.value
            }
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTask)
            })
            const createdTask: Task = await response.json()
            tasks.value.push(createdTask)
        }
    }
    const removeTask = async (id: string): Promise<void> => {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        tasks.value = tasks.value.filter(task => task.id !== id)
    }
    const updateTask = async (updatedTask: Task): Promise<void> => {
        await fetch(`${API_URL}/${updatedTask.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedTask)
        })
        const index = tasks.value.findIndex(task => task.id === updatedTask.id)
        if (index !== -1) {
            tasks.value[index] = updatedTask
        }
    }
        const cleanCompletedTasks = async (): Promise<void> => {
        const complatedTasks = tasks.value.filter(task => task.completed)
        for(const t of complatedTasks){
            try{
                await fetch(`${API_URL}/${t.id}`, { method: 'DELETE' })
            }
            catch(error){
                console.error(`Failed to delete task ${t.id}:`, error)
            }
            tasks.value=tasks.value.filter(task=>!task.completed)   
        }
    }
    // Getters
    const filteredTasks = computed((): Task[] => {
        let result = tasks.value
        if (filter.value === 'completed') result = result.filter(t => t.completed)
        if (filter.value === 'pending') result = result.filter(t => !t.completed)
        if (searchQuery.value.trim()) {
            const query = searchQuery.value.toLowerCase()
            result = result.filter(t => t.text.toLowerCase().includes(query))
        }
        return result
    })
    const notcompletedTasks = computed(():Task[] => {
        return tasks.value.filter(task => !task.completed)
    })
    const getUserStates=(userId:string|null):any=>{
        const relevantTasks = userId 
            ? tasks.value.filter(t => t.assignedTo === userId) 
            : tasks.value; 
            const completed=relevantTasks.filter(t => t.completed).length;
            const pending=relevantTasks.filter(t => !t.completed).length;
            return {
                completed,
                pending,
                total: relevantTasks.length
            }
        }

    //Helpers
    const confirmRemoveTask = (id: string): void => {
        if(window.confirm("Are you sure you want to delete this task?")){
            removeTask(id)
        }
    }
    return{
        fetchTasks,
        filter,
        filteredTasks,
        addTask,
        confirmRemoveTask,
        updateTask,
        notcompletedTasks,
        cleanCompletedTasks,
        tasks,
        searchQuery,
        assignedTo,
        getUserStates
        
    }
})

