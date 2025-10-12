export const useScrollAnimation = () => {
  const isVisible = ref(false)
  const elementRef = ref<HTMLElement | null>(null)

  const initIntersectionObserver = () => {
    if (!elementRef.value) return

    try {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              isVisible.value = true
            }
          })
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px',
        }
      )

      observer.observe(elementRef.value)

      onUnmounted(() => {
        if (elementRef.value && observer) {
          observer.unobserve(elementRef.value)
        }
      })
    } catch (error) {
      console.warn('IntersectionObserver not supported, using fallback')
      isVisible.value = true
    }
  }

  onMounted(() => {
    initIntersectionObserver()
  })

  return {
    isVisible,
    elementRef,
  }
}