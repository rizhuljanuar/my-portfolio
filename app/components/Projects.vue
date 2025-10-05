<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation()

const projects = [
  {
    title: 'Citra Banking System',
    description: "the central software platform that manages a bank's fundamental operations, including deposits, loans, and customer accounts.",
    tech: ['Jquery', 'Laravel', 'Postgres'],
    link: '#',
  },
  {
    title: 'AI Code Generator Document',
    description: "A tool that automatically creates documentation for source code by analyzing the code's structure, functions, and variables.",
    tech: ['Nuxt', 'Nodejs', 'Supabase'],
    link: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'Modern portfolio website with animations and responsive design',
    tech: ['Nuxt', 'Tailwind', 'TypeScript'],
    link: '#',
  },
]
</script>

<template>
  <section id="projects" ref="elementRef" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl font-bold text-center mb-12">Projects</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <UiCard
          v-for="(project, index) in projects"
          :key="index"
          :class="[
            'transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          ]"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >
          <h3 class="text-xl font-semibold mb-3">{{ project.title }}</h3>
          <p class="text-gray-600 mb-4">{{ project.description }}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="tech in project.tech"
              :key="tech"
              class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
            >
              {{ tech }}
            </span>
          </div>
          <a :href="project.link" class="text-primary-600 hover:text-primary-700 font-medium">
            View Project →
          </a>
        </UiCard>
      </div>
    </div>
  </section>
</template>