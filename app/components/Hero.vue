<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation();

const isMenuOpen = ref(false);

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    isMenuOpen.value = false
  }
}

const downloadCV = () => {
  const link = document.createElement('a')
  link.href = '/CV - Rizhul Januar Ramadhan.pdf'
  link.download = 'CV - Rizhul Januar Ramadhan.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>

<template>
  <section
    id="hero"
    ref="elementRef"
    class="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-primary-50 to-blue-100"
  >
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="text-center transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
          Hi, I'm <span class="text-primary-600">Rizhul Januar Ramadhan</span>
        </h1>
        <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Full Stack Developer & Creative Problem Solver
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <UiButton variant="primary" size="lg" @click="downloadCV">
            Download CV
          </UiButton>
          <UiButton  variant="secondary" size="lg" @click="scrollToSection('contact')">
            Contact Me
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>