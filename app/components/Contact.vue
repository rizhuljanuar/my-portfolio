<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation()

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const handleSubmit = async () => {
  if (loading.value) return

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const response = await $fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: {
        to: 'info@rizhuljanuar.com',
        name: form.name,
        email: form.email,
        message: form.message,
      },
    })

    successMessage.value = 'Message sent successfully! I\'ll get back to you soon.'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (error) {
    console.error('Error sending email:', error)
    errorMessage.value = 'Failed to send message. Please try again later.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section id="contact" ref="elementRef" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="max-w-2xl mx-auto transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <h2 class="text-4xl font-bold text-center mb-12">Get In Touch</h2>
        <!-- Success and Error Messages -->
        <div v-if="successMessage" class="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {{ successMessage }}
        </div>
        <div v-if="errorMessage" class="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {{ errorMessage }}
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              :class="loading ? 'opacity-50 cursor-not-allowed' : ''"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            />
          </div>
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              :class="loading ? 'opacity-50 cursor-not-allowed' : ''"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
            />
          </div>
          <div>
            <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              id="message"
              v-model="form.message"
              required
              rows="5"
              :class="loading ? 'opacity-50 cursor-not-allowed' : ''"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition resize-none"
            />
          </div>
          <UiButton type="submit" variant="primary" size="lg" class="w-full" :disabled="loading">
            <span v-if="loading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
            <span v-else>Send Message</span>
          </UiButton>
        </form>
      </div>
    </div>
  </section>
</template>