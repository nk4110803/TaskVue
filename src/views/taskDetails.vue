<script setup lang="ts">
    import { onMounted, ref, computed } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useTaskStore } from '../stores/taskStore'
    import { useUserStore } from '../stores/userStore'
    import type { Task } from '@/types'
    const route = useRoute()
    const router=useRouter()
    const store = useTaskStore()
    const userStore=useUserStore()
    const dateMenu = ref<boolean>(false)
    const loading=ref(true)
    const edit=ref(false)
    const task = computed((): Task | undefined => store.tasks.find(t => t.id === route.params.id))
    const datePicker = ref(new Date(task.value?.deadline || ''))
    const onchangeDate =(newDate:Date|null):void=>{
      const formattedDate = newDate!.toISOString().split('T')[0]
      task.value!.deadline=formattedDate
      dateMenu.value=false
    }
    const saveChanges = async (): Promise<void> => {
        if (task.value) {
            await store.updateTask(task.value)
            router.push('/')
            edit.value = false
        }
    }
    onMounted(async (): Promise<void> => {
    if (store.tasks.length === 0) {
        await store.fetchTasks()
    }
    loading.value = false
    })
    const goBack = (): void => {
        router.push('/')
    }
</script>

<template>
  <v-container class="py-10">
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6"> 
        <v-btn 
          variant="text" 
          prepend-icon="mdi-arrow-right" 
          @click="goBack" 
          class="mb-4 text-none color-grey-darken-1"
        >Home</v-btn>
        <v-card v-if="loading" class="pa-10 text-center" rounded="xl" elevation="2">
          <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
          <div class="mt-4 text-h6 text-grey">loading data...</div>
        </v-card>
        <v-card v-else-if="task" rounded="xl" elevation="4" class="overflow-hidden">
          <v-sheet color="primary-lighten-5" class="pa-6 d-flex align-center">
            <v-icon icon="mdi-clipboard-text-outline" size="32" color="primary" class="mr-3"></v-icon>
            <v-card-title class="pa-0 text-h5 font-weight-bold text-primary">
              {{ task.text }}
            </v-card-title>
          </v-sheet>
          <v-divider></v-divider>
          <v-card-text class="pa-8">
            <div class="mb-8">
              <v-select          
                v-model="task.assignedTo"
                :items="userStore.users"
                item-title="username"
                item-value="id"                
                label="Assigned To"
                :readonly="!userStore.isOwner(task)"
                variant="outlined"
                density="compact"
                hide-details>
              </v-select>
              <div class="d-flex align-center mb-2">
                <v-icon icon="mdi-text-subject" size="20" class="mr-2 text-grey-darken-1"></v-icon>
                <span class="text-subtitle-1 font-weight-medium">Description</span>
                <v-spacer></v-spacer>
                <v-btn 
                  v-if="!edit && userStore.isOwner(task)" 
                  size="small" 
                  variant="tonal" 
                  icon="mdi-pencil" 
                  @click="edit = true"
                ></v-btn>
              </div>
              <v-expand-transition>
                <div v-if="!edit" class="pa-4 bg-grey-lighten-4 rounded-lg text-body-1">
                  {{ task.description || 'no description..' }}
                </div>
                <v-textarea v-else
                  v-model="task.description"
                  label="edit description"
                  variant="outlined"
                  auto-grow
                  rows="3"
                  color="primary"
                  persistent-placeholder
                  @blur="edit = false"
                  autofocus
                ></v-textarea>
              </v-expand-transition>
            </div>
            <v-row align="center" no-gutters>
              <v-col cols="12" sm="6">
                <div class="d-flex align-center">
                  <v-menu v-model="dateMenu" :close-on-content-click="false">
                    <template v-slot:activator="{ props }">
                      <v-text-field
                        v-bind="props"
                        v-model="task.deadline"
                        label="Deadline"
                        prepend-inner-icon="mdi-calendar"
                        readonly
                        variant="outlined"
                        :disabled="!userStore.isAdmin" 
                        hint="Only admins can change the deadline"
                        :persistent-hint="!userStore.isAdmin"
                      ></v-text-field>
                    </template>
                    
                    <v-date-picker
                      v-model="datePicker"
                      @update:model-value="onchangeDate"
                      color="primary"
                    ></v-date-picker>
                  </v-menu>
                  </div>
              </v-col>
            </v-row>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions v-if ="userStore.isOwner(task)" class="pa-6 bg-grey-lighten-5" >
            <v-spacer></v-spacer>
            <v-btn
              color="primary"
              variant="elevated"
              size="large"
              prepend-icon="mdi-check"
              class="px-8 text-none"
              rounded="pill"
              @click="saveChanges" 
            >Save Changes</v-btn>
          </v-card-actions>
        </v-card>
        <v-alert v-else
          type="error"
          variant="tonal"
          title="oops!"
          text="the task you requested was not found in the system."
          icon="mdi-alert-circle"
          rounded="xl"
        ></v-alert> 
      </v-col>
    </v-row>
  </v-container>
</template>
<style scoped> 
</style>