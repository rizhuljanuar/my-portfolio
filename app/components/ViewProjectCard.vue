<script setup lang="ts">
interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  image: string
  content: string
  link?: string
}

const props = defineProps<{
  project: Project
}>()

const { isVisible, elementRef } = useScrollAnimation()
</script>

<template>
  <UiCard
    ref="elementRef"
    :class="[
      'transition-all duration-700 transform',
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    ]"
    style="transition-delay: 0ms"
  >
    <div class="flex flex-col h-full">
      <div class="mb-4">
        <img
          :src="project.image"
          :alt="project.title"
          class="w-full h-48 object-cover rounded-lg"
        />
      </div>
      <h3 class="text-xl font-semibold mb-3">{{ project.title }}</h3>
      <p class="text-gray-600 mb-4 flex-grow">{{ project.description }}</p>
      <div class="flex flex-wrap gap-2 mb-4">
        <span
          v-for="tech in project.tech"
          :key="tech"
          class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
        >
          {{ tech }}
        </span>
      </div>
      <NuxtLink
        :to="`/project/${project.id}`"
        class="text-primary-600 hover:text-primary-700 font-medium transition-colors"
      >
        View Project →
      </NuxtLink>
    </div>
  </UiCard>
</template>