<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation()

const skills = [
  { name: 'Vue.js / Nuxt', level: 90 },
  { name: 'React / Next.js', level: 85 },
  { name: 'TypeScript', level: 88 },
  { name: 'Node.js', level: 82 },
  { name: 'PHP / Laravel', level: 95 },
]
</script>

<template>
  <section id="skills" ref="elementRef" class="py-20 bg-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl font-bold text-center mb-12">Skills</h2>
      <div class="max-w-3xl mx-auto space-y-6">
        <div
          v-for="(skill, index) in skills"
          :key="skill.name"
          class="transition-all duration-700"
          :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >
          <div class="flex justify-between mb-2">
            <span class="font-medium text-gray-700">{{ skill.name }}</span>
            <span class="text-gray-600">{{ skill.level }}%</span>
          </div>
          <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-1000 ease-out"
              :style="{ width: isVisible ? `${skill.level}%` : '0%' }"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>