<script setup lang="ts">
import { computed } from 'vue';
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js'
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
const props = defineProps<{
    title: string,
    labels: string[],
    completedData: number[],
    pendingData: number[]
}>()
const chartData = computed(() => {
    return {
        labels: props.labels,
        datasets: [
            {
                label: 'Completed',
                backgroundColor: '#4CAF50',
                data: props.completedData
            },
            {
                label: 'Pending Tasks',
                backgroundColor: '#FF5252',
                data: props.pendingData
            }
        ]
    }
})
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: { x: { stacked: true }, y: { stacked: true } } // גרף עמודות נערם (Stacked)
}

</script>

<template>
  <v-card class="pa-4" elevation="2">
    <v-card-title>{{ title }}</v-card-title>
    <div style="height: 300px;">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </v-card>
</template>