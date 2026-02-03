<script lang="ts">
import { ref, onMounted, defineComponent } from 'vue'

    export default defineComponent({
        name: 'AuthForm',
        props:{
            type: {
                type: String,
                required: true
            },
            title: {
                type: String,
                required: true
            },
            submitLable: {
                type: String,
                required: true
            }
        },
    data() {
        return {
            username: '',
            password: '',
            confirmPassword: ''
        }
    },
    methods: {
        handleSubmit() {
            this.$emit('submit', {
                username: this.username,
                password: this.password,
                confirmPassword: this.confirmPassword
            })
        }
    }
    })
</script>

<template>
    <v-container class="fill-height justify-center">
        <v-card width="100%" max-width="450" elevation="10" class="pa-8 rounded-lg text-center">   
            <h2 class="text-h4 font-weight-bold mb-6 text-primary">{{ title }}</h2> 
            <v-form class="d-flex flex-column">
                <v-text-field
                    v-model="username"
                    label="Username"
                    variant="outlined"
                    density="comfortable"
                    color="primary"
                    prepend-inner-icon="mdi-account"
                    class="mb-4"
                ></v-text-field>
                <v-text-field
                    v-model="password"
                    label="Password"
                    type="password"
                    variant="outlined"
                    density="comfortable"
                    color="primary"
                    prepend-inner-icon="mdi-lock"
                    class="mb-6"
                ></v-text-field>
                <v-text-field v-if="type === 'signup'"
                    v-model="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    variant="outlined"
                    density="comfortable"
                    color="primary"
                    prepend-inner-icon="mdi-lock"
                    class="mb-6"
                ></v-text-field>
                <v-btn
                    color="primary"
                    height="54"
                    elevation="2"
                    @click="handleSubmit"
                    block
                    class="text-none text-subtitle-1"
                >{{ submitLable }}</v-btn>
            </v-form>
            <v-divider class="my-6"></v-divider>   
            <div class="text-caption text-grey-darken-1">
                <slot name="footer"></slot>
            </div>        
        </v-card>
    </v-container>
</template>