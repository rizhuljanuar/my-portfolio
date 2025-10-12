<script setup lang="ts">
definePageMeta({
  layout: 'project'
})

const route = useRoute()
const { id } = route.params

const projects = [
  {
    id: 'citra-banking',
    title: 'Citra Banking System',
    description: "the central software platform that manages a bank's fundamental operations, including deposits, loans, and customer accounts.",
    image: '/images/projects/citra-banking-system.png',
    content: `
      <h3>Overview</h3>
      <p>Citra Banking System is a comprehensive banking platform designed to handle core banking operations efficiently and securely.</p>

      <h3>Key Features</h3>
      <ul>
        <li>Customer account management</li>
        <li>Loan processing and tracking</li>
        <li>Transaction management</li>
        <li>Real-time reporting</li>
      </ul>

      <h3>Technical Implementation</h3>
      <p>Built using modern web technologies to ensure scalability, security, and performance.</p>
    `,
    tech: ['Jquery', 'Laravel', 'Postgres'],
    link: 'https://github.com/example/citra-banking'
  },
  {
    id: 'ai-code-generator',
    title: 'AI Code Generator Document',
    description: "A tool that automatically creates documentation for source code by analyzing the code's structure, functions, and variables.",
    image: '/images/projects/ai-code-generator.png',
    content: `
      <h3>Overview</h3>
      <p>An intelligent documentation generation tool that leverages AI to analyze source code and create comprehensive documentation automatically.</p>

      <h3>Key Features</h3>
      <ul>
        <li>Automatic code analysis</li>
        <li>Documentation generation</li>
        <li>Multi-language support</li>
        <li>Export to multiple formats</li>
      </ul>

      <h3>Technical Implementation</h3>
      <p>Utilizes advanced AI algorithms to understand code structure and generate meaningful documentation.</p>
    `,
    tech: ['Nuxt', 'Typescript', 'Postgres'],
    link: 'https://github.com/rizhuljanuar/ai-document-generator'
  },
  {
    id: 'soulbound-certificate-platform',
    title: 'Soulbound Certificate Platform',
    description: 'A decentralized platform for issuing and verifying educational certificates as non-transferable Soulbound Tokens (SBTs) on the blockchain.',
    image: '/images/projects/sertifikasi-pendidikanku.jpg',
    content: `
      <h3>Overview</h3>
      <p>A Web3 application that allows institutions to issue tamper-proof educational certificates as Soulbound Tokens (SBTs). SBTs are a new type of NFT that cannot be transferred, ensuring they are permanently and uniquely bound to the recipient's wallet, providing a robust solution for digital credentials.</p>

      <h3>Key Features</h3>
      <ul>
        <li><strong>Non-Transferable Certificates (SBT):</strong> Implemented by overriding transfer functions in the ERC-721 smart contract.</li>
        <li><strong>Decentralized Metadata:</strong> Certificate details are stored on IPFS, ensuring permanence and censorship resistance.</li>
        <li><strong>Dual-Page Interface:</strong> A secure page for issuers to mint certificates and a public page for anyone to verify credentials.</li>
        <li><strong>Wallet Integration:</strong> Seamless connection with MetaMask and other Web3 wallets using Wagmi and RainbowKit.</li>
      </ul>

      <h3>Technical Implementation</h3>
      <p>The project is built on the Polygon testnet for cost-effective transactions. The core logic is a Solidity smart contract using OpenZeppelin's ERC-721 standard, developed with the Hardhat framework. The frontend is a Next.js application with TypeScript, utilizing Wagmi for blockchain interactions and IPFS (via Pinata) for storing off-chain certificate metadata.</p>
    `,
    tech: ['Solidity', 'Hardhat', 'Next.js', 'IPFS', 'Wagmi', 'Polygon'],
    link: 'https://github.com/rizhuljanuar/Soulbound-Certificate-Platform'
  }
]

const project = projects.find(p => p.id === id) || projects[0]

useHead({
  title: project ? `${project.title} - Portfolio` : 'Portfolio',
  meta: [
    { name: 'description', content: project?.description || '' }
  ]
})

const isVisible = ref(true)
const elementRef = ref<HTMLElement | null>(null)

// Set visibility to true immediately for better UX
onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 50)
})
</script>

<template>
  <div v-if="project" class="min-h-screen bg-gray-50">
    <div
      ref="elementRef"
      class="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      style="transition: all 0.6s ease-out;"
    >
      <div class="max-w-4xl mx-auto">
        <NuxtLink
          to="/"
          class="inline-flex items-center text-primary-600 mb-8 transition-colors"
        >
          ← Back to Home
        </NuxtLink>

        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div class="grid md:grid-cols-2 gap-8 p-8">
            <div class="space-y-6 fade-in" style="animation-delay: 0.1s;">
              <div>
                <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ project.title }}</h1>
                <p class="text-gray-600 leading-relaxed">{{ project.description }}</p>
              </div>

              <div>
                <h2 class="text-xl font-semibold mb-3">Technologies Used</h2>
                <div class="flex flex-wrap gap-3">
                  <span
                    v-for="tech in project.tech"
                    :key="tech"
                    class="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <div v-if="project.link" class="pt-4">
                <a
                  :href="project.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                  View on GitHub →
                </a>
              </div>
            </div>

            <div class="flex items-center justify-center fade-in" style="animation-delay: 0.2s;">
              <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>

          <div class="border-t border-gray-200 p-8">
            <div
              class="prose prose-lg max-w-none"
              v-html="project.content"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>