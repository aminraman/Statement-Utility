<script setup>
import { ref } from 'vue'
import Sidebar from '~/components/layout/Sidebar.vue'
import Header from '~/components/layout/Header.vue'
import Footer from '~/components/layout/Footer.vue'

const isSidebarCollapsed = ref(false)
const currentTitle = ref('Dashboard') // reactive header title

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value
}

const updateTitle = (label) => {
  currentTitle.value = label
}
</script>

<template>
  <div class="bg-secondary flex min-h-screen">
    <!-- Sidebar -->
    <Sidebar
      :collapsed="isSidebarCollapsed"
      @menu-clicked="updateTitle"
    />

    <!-- Main content wrapper -->
    <div
      :class="[
        'flex flex-col flex-1 transition-all duration-300',
        isSidebarCollapsed ? 'ml-20' : 'ml-64'
      ]"
    >
      <!-- Header (fixed) -->
      <Header
        :title="currentTitle"
        @toggle-sidebar="toggleSidebar"
      />

      <!-- Main content -->
      <main class="flex-grow overflow-auto p-6 pt-20">
        <slot />
      </main>

      <Footer />
    </div>
  </div>
</template>
