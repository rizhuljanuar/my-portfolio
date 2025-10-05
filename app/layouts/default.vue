<script setup lang="ts">
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    isMenuOpen.value = false
  }
}
</script>

<template>
  <div class="min-h-screen">
    <!-- Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <a href="#" class="text-xl font-bold text-primary-600">My Portfolio</a>

          <!-- Desktop Menu -->
          <div class="hidden md:flex space-x-8">
            <button @click="scrollToSection('hero')" class="text-gray-700 hover:text-primary-600 transition-colors">
              Home
            </button>
            <button @click="scrollToSection('about')" class="text-gray-700 hover:text-primary-600 transition-colors">
              About
            </button>
            <button @click="scrollToSection('projects')" class="text-gray-700 hover:text-primary-600 transition-colors">
              Projects
            </button>
            <button @click="scrollToSection('skills')" class="text-gray-700 hover:text-primary-600 transition-colors">
              Skills
            </button>
            <button @click="scrollToSection('contact')" class="text-gray-700 hover:text-primary-600 transition-colors">
              Contact
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button @click="toggleMenu" class="md:hidden p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div v-if="isMenuOpen" class="md:hidden py-4">
            <button @click="scrollToSection('hero')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Home
            </button>
            <button @click="scrollToSection('about')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              About
            </button>
            <button @click="scrollToSection('projects')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Projects
            </button>
            <button @click="scrollToSection('skills')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Skills
            </button>
            <button @click="scrollToSection('contact')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
              Contact
            </button>
          </div>
        </Transition>
      </div>
    </nav>

    <!-- Main Content -->
    <slot />

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p>&copy; {{ new Date().getFullYear() }} Rizhul Januar Ramadhan. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>