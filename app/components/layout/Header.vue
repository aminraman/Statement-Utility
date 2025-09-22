<template>
  <header
    class="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4 bg-primary text-white shadow-sm z-50"
  >
    <!-- Left: Toggle + Logo + Title -->
    <div class="flex items-center space-x-4">
      <!-- Sidebar toggle -->
      <button
        class="p-2 rounded-md hover:bg-primary/80 transition"
        @click="emit('toggle-sidebar')"
      >
        <Bars3Icon class="h-6 w-6 text-white" />
      </button>

      <!-- Logo -->
      <img src="~/assets/images/logo.png" alt="Bank Logo" class="h-10" >

      <!-- Page title -->
      <h1 class="text-xl font-semibold text-white ml-4">{{ title }}</h1>
    </div>

    <!-- Right: Profile + Logout -->
    <div class="flex items-center space-x-4">
      <!-- Profile avatar -->
      <NuxtLink to="/profile" class="relative group">
        <div
          v-if="!profileImage"
          class="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:ring-2 hover:ring-white transition"
        >
          RA
        </div>
        <img
          v-else
          :src="profileImage"
          alt="Profile"
          class="w-10 h-10 rounded-full object-cover cursor-pointer hover:ring-2 hover:ring-white transition"
        >
      </NuxtLink>

      <!-- Logout button -->
      <button
        aria-label="Logout"
        class="p-2 hover:bg-primary/80 rounded-full transition"
        @click="emit('logout')"
      >
        <ArrowRightOnRectangleIcon class="h-6 w-6 text-white hover:text-accent" />
      </button>
    </div>
  </header>
</template>

<script setup>
import { Bars3Icon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: { type: String, default: 'Dashboard' },
  profileImage: { type: String, default: '' }
})

const emit = defineEmits(['toggle-sidebar', 'logout'])
</script>

<style scoped>
.bg-primary { background-color: #003b70; }
.bg-accent { background-color: #00a859; }
.text-white { color: #ffffff; }
</style>
