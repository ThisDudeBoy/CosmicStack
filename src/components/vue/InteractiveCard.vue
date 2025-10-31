<template>
  <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg shadow-lg">
    <h3 class="text-2xl font-bold mb-4">{{ title }}</h3>
    <p class="text-lg mb-6">{{ description }}</p>
    <button 
      @click="handleClick" 
      class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
    >
      {{ buttonText }}
    </button>
    <div v-if="clicked" class="mt-4 p-4 bg-blue-800 rounded-lg">
      <p>✨ Component Vue interactif activé !</p>
      <p class="text-sm opacity-80">Clics: {{ clickCount }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  title?: string
  description?: string
  buttonText?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Composant Vue Interactif',
  description: 'Exemple d\'un composant Vue intégré dans Astro avec Tailwind CSS',
  buttonText: 'Cliquer ici'
})

const clicked = ref(false)
const clickCount = ref(0)

const handleClick = () => {
  clicked.value = true
  clickCount.value++
}
</script>

<style scoped>
/* Styles additionnels si nécessaire */
</style>