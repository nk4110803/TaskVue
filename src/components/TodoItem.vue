<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import type { Task } from '@/types'
import { computed } from 'vue';
const userStore=useUserStore()
const props = defineProps<{ task: Task }>()
console.log('Task value is:', props.task)
const emit = defineEmits<{
    (e:'removeTask',id: string): void
    (e:'updateTask',task: Task): void
}>()
const router = useRouter()
const computedPriority = computed(() => {
    if(props.task.completed) return 'grey';
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dueDate = new Date(props.task.deadline);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays <= 1) return 'high'
    if (diffDays <= 3) return 'medium'; 
        return 'low';
});
const toggleEdit = (changes: Partial<Task>): void => {
    emit('updateTask', {...props.task, ...changes})
}
const goToDetails = (): void => {
    router.push(`/task/${props.task.id}`)
}
</script>

<template>
    <v-list-item class="border-b-sm mb-3 align-center" 
        :class="{
                'bg-red-lighten-5': computedPriority === 'high',
                'bg-orange-lighten-5': computedPriority === 'medium',
                'bg-green-lighten-5': computedPriority === 'low',
                'bg-grey-lighten-3': computedPriority === 'grey'
        }"
     @click="goToDetails">
        <template v-slot:prepend>
            <v-checkbox-btn
            :model-value="props.task.completed"
            @click.stop
            :disabled="!userStore.isAssigned(props.task)"
            :readonly="!userStore.isAssigned(props.task)"
            @change.stop="toggleEdit({completed:!props.task.completed})"
            color="primary">
            </v-checkbox-btn>
        </template>
        <v-list-item-title>
            <span v-if="!props.task.isEdditing" @dblclick.stop="toggleEdit({isEdditing:true})"
                @click.stop
                :class="{'text-decoration-line-through text-grey': props.task.completed}"
                style="cursor: pointer; user-select: none;">
            {{ props.task.text }}
            </span>
            <v-text-field 
                v-else v-model="props.task.text" 
                @keyup.enter.stop="toggleEdit({isEdditing:false})" 
                @blur.stop="toggleEdit({isEdditing:false})"
                @click.stop
                variant="underlined"
                density="compact"
                hide-details
                autofocus
            ></v-text-field>
        </v-list-item-title>
        <template v-slot:append>
            <v-icon
                class="mr-2"
                :color="computedPriority === 'grey' ? 'grey' : (computedPriority === 'high' ? 'red' : computedPriority === 'medium' ? 'orange' : 'green')"
                :icon="computedPriority === 'high' ? 'mdi-chevron-double-up' : computedPriority === 'medium' ? 'mdi-chevron-up' : 'mdi-chevron-down'"            ></v-icon>
            <v-btn
                icon="mdi-information-outline"
                variant="text"
                color="info"
                size="small"
                class="mr-1"
                @click.stop="goToDetails"
    >       </v-btn>
            <v-btn
                icon="mdi-delete-outline"
                variant="text"
                color="error"
                size="small"
                @click.stop="$emit('removeTask', props.task.id)"
                :readonly="!userStore.isAdmin"
            ></v-btn>
        </template>
    </v-list-item>
</template>

<style scoped>
</style>