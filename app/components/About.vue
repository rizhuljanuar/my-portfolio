<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation()
</script>

<template>
  <section id="about" ref="elementRef" class="py-20 bg-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="transition-all duration-700 delay-100"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <h2 class="text-4xl font-bold text-center mb-12">About Me</h2>
        <div class="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div class="space-y-4 text-gray-600">
            <p class="text-lg leading-relaxed">
              I'm a passionate developer with experience in building modern web applications.
              I love creating beautiful, functional, and user-friendly digital experiences.
            </p>
            <p class="text-lg leading-relaxed">
              With a strong foundation in both frontend and backend technologies,
              I bring ideas to life through clean code and creative solutions.
            </p>
          </div>
          <div class="bg-gradient-to-br from-primary-100 to-blue-200 rounded-2xl h-80 flex items-center justify-center overflow-hidden">
            <img src="/images/my-profile.png" alt="Profile" class="w-full h-full object-cover cursor-move draggable">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>