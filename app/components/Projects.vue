<script setup lang="ts">
const { isVisible, elementRef } = useScrollAnimation()

const projects = [
  {
    id: 'citra-banking',
    title: 'Citra Banking System',
    description: "the central software platform that manages a bank's fundamental operations, including deposits, loans, and customer accounts.",
    image: "/images/projects/citra-banking-system.png",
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
  },
  {
    id: "soulbound-certificate-platform",
    title: "Soulbound Certificate Platform",
    description: "A decentralized platform for issuing and verifying educational certificates as non-transferable Soulbound Tokens (SBTs) on the blockchain.",
    image: "/images/projects/sertifikasi-pendidikanku.png",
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
    tech: ["Solidity", "Hardhat", "Next.js", "IPFS", "Wagmi", "Polygon"]
  },
]
</script>

<template>
  <section id="projects" ref="elementRef" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-4xl font-bold text-center mb-12">Projects</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <ViewProjectCard
          v-for="(project, index) in projects"
          :key="project.id"
          :project="project"
          :class="[
            'transition-all duration-700',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          ]"
          :style="{ transitionDelay: `${index * 100}ms` }"
        />
      </div>
    </div>
  </section>
</template>