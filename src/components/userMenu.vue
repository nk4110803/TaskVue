<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
const router = useRouter()
const store = useUserStore()
const logout = (): void => {
    store.logout()
    router.push('/login')
}
</script>

<template>
  <v-menu v-if="store.currentUser">
    <template v-slot:activator="{ props }">
      <v-btn icon v-bind="props">
        <v-avatar color="primary" size="small">
          <v-icon icon="mdi-account"></v-icon>
        </v-avatar>
      </v-btn>
    </template>
    <v-list>
      <v-list-item>
        <v-list-item-title class="font-weight-bold">
          {{ store.currentUser.username }}
        </v-list-item-title>
      </v-list-item>
      <v-divider></v-divider>
      <v-list-item @click="logout" prepend-icon="mdi-logout" title="Log Out" color="error">
      </v-list-item>
    </v-list>
  </v-menu>
</template>
