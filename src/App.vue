
<script setup lang="ts">

import UserMenu from './components/userMenu.vue';
import { useNoficationStore } from './stores/noficationStore';
const noficationStore = useNoficationStore();
</script>

<template>
<v-app>
    <v-app-bar elevation="1">
      <v-app-bar-title>Tasks</v-app-bar-title>
        <v-spacer></v-spacer> 
        <UserMenu />
    </v-app-bar>
    <v-main>
      <router-view />
    </v-main>
    <v-snackbar
      v-model="noficationStore.show"
      :color="noficationStore.color"
      timeout="3000"
      >{{ noficationStore.message }}
      <template v-slot:actions>
        <v-btn
          text
          @click="noficationStore.show = false"
        > Close
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>
