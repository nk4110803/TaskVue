
<script setup lang="ts">
    export type taskShow = 'my-tasks' | 'all-tasks';
    import { ref, onMounted, computed } from 'vue'
    import todoItem from '../components/TodoItem.vue'
    import { useTaskStore } from '../stores/taskStore'
    import { useUserStore } from '../stores/userStore'
    import taskChart from '@/components/taskChart.vue';
    import type { Task } from '@/types'
    const newTTask = ref<string>('')  
    const store = useTaskStore()
    const userStore=useUserStore()
    const currentTab = ref<taskShow>('my-tasks')
    const isChartVisible = ref(false);
    const myStats = computed(() => store.getUserStates(userStore.currentUser?.id || null));    onMounted((): void => {
    store.fetchTasks()
    userStore.fetchUsers()
    })
    const allUsersLabels = computed(() => userStore.users.map(u => u.username));

    const allUsersCompleted = computed(() => 
        userStore.users.map(u => store.getUserStates(u.id).completed)
    )

    const allUsersPending = computed(() => 
        userStore.users.map(u => store.getUserStates(u.id).pending)
    )
    const notcompletedUserTasks = computed((): number => {
        if(currentTab.value==='my-tasks' && userStore.currentUser){
            return store.notcompletedTasks.filter(t=>t.assignedTo===userStore.currentUser?.id).length
        }
        return store.notcompletedTasks.length
    })
    const displayedTasks = computed((): Task[] => {
        let baseTasks = store.filteredTasks 
        if (currentTab.value === 'my-tasks' && userStore.currentUser) {
            return baseTasks.filter(t =>  
                t.assignedTo === userStore.currentUser?.id
            )
        }
        return baseTasks
    })
    const handleAddTask = (): void => {
        if (newTTask.value.trim() !== '') {
            store.addTask(newTTask.value.trim())
            newTTask.value = ''
        }
    }
</script>

<template>
    <v-container class="fill-height justify-center">
        <v-card width="100%" max-width="500" elevation="10" class="pa-6 rounded-lg">
            <v-tabs v-model="currentTab" grow color="primary" class="mb-4">
                <v-tab value="my-tasks" prepend-icon="mdi-account">My Tasks</v-tab>
                <v-tab value="all-tasks" prepend-icon="mdi-earth">All Tasks</v-tab>
            </v-tabs>
            <v-row dense :align="'center'">
                <v-col cols="8">
                    <v-text-field 
                        v-model="store.searchQuery"
                        label="Search tasks..."
                        variant="outlined"
                        density="compact"
                        hide-details
                    ></v-text-field>
                </v-col>
                <v-col cols="4">
                    <v-select
                        v-model="store.filter"
                        :items="['all', 'completed', 'pending']"
                        variant="outlined"
                        density="compact"
                        hide-details
                    ></v-select>
                </v-col>
            </v-row>
            <v-form v-if="userStore.isAdmin" @submit.prevent="handleAddTask" class="d-flex align-center mt-6">
                <v-text-field
                    v-model="newTTask"
                    placeholder="Add a new task"
                    variant="filled"
                    density="comfortable"
                    hide-details
                    class="mr-2"
                ></v-text-field>
                <v-btn
                    color="primary" 
                    height="48"
                    :disabled="!newTTask.trim()"
                    @click="handleAddTask" 
                    elevation="2"
                >Add Task</v-btn>
            </v-form>
            <v-divider class="my-6"></v-divider>
            <div v-if="(displayedTasks.length===0)" class="text-center text-grey font-italic my-4">no tasks!</div>
            <v-list v-else class="pa-0">
                <todoItem v-for="task in displayedTasks" :key="task.id" 
                :task="task"
                @updateTask="store.updateTask"
                @removeTask="store.confirmRemoveTask"
                />
            </v-list>
            <v-card-actions class="justify-space-between mt-4 px-0">
                <span class="text-caption text-grey-darken-1 font-italic">
                    Remaining tasks: {{ notcompletedUserTasks }}
                </span>
                <v-btn 
                    v-if="userStore.isAdmin"
                    variant="text"
                    color="error"
                    size="small"
                    class="text-none"
                    @click="store.cleanCompletedTasks"
                >Clear Completed</v-btn>
            </v-card-actions>
        </v-card>
    </v-container>  
    <v-btn
        icon="mdi-chart-bar"
        color="primary"
        size="large"
        elevation="8"
        position="fixed"
        location="bottom right"
        class="ma-6"
        @click="isChartVisible = true"
        style="z-index: 100"
    ></v-btn>
    <v-dialog v-model="isChartVisible" max-width="600">
        <v-card rounded="m" class="pa-4">
            <v-card-title class="d-flex justify-space-between align-center">
                <span>Performance Statistics</span>
                <v-btn icon="mdi-close" variant="text" @click="isChartVisible = false"></v-btn>
            </v-card-title>
            <v-card-text>
                <taskChart 
                    v-if="currentTab === 'my-tasks' && userStore.currentUser"
                    :title="`Your Progress: ${userStore.currentUser.username}`"
                    :labels="[userStore.currentUser.username]"
                    :completedData="[myStats.completed]"
                    :pendingData="[myStats.pending]"
                />
                <taskChart 
                    v-if="currentTab === 'all-tasks'"
                    title="Team Workload Overview"
                    :labels="allUsersLabels"
                    :completedData="allUsersCompleted"
                    :pendingData="allUsersPending"
                />
             </v-card-text>
        </v-card>
    </v-dialog>
</template>


<style scoped>

</style>