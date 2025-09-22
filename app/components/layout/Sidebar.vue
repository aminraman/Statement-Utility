<template>
  <aside
    class="fixed left-0 bg-primary text-white p-4 flex flex-col font-brand z-40 transition-all duration-300 overflow-hidden"
    :style="{ width: sidebarWidth + 'px', top: headerHeight + 'px', height: `calc(100vh - ${headerHeight}px)` }"
  >
    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto">
      <ul class="space-y-2">
        <li v-for="item in menuItems" :key="item.label">
          <NuxtLink
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2 rounded transition-colors border-l-4"
            :class="[
              activeItem === item.label
                ? 'border-accent bg-accent/20 font-semibold'
                : 'border-transparent hover:border-accent hover:bg-accent/20'
            ]"
            @click="setActive(item)"
          >
            <component :is="item.icon" class="w-6 h-6" />
            <span v-if="!collapsed">{{ item.label }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <!-- Resize handle -->
    <div
      class="absolute top-0 right-0 h-full w-1 cursor-ew-resize"
      @mousedown.prevent="startResize"
    />
  </aside>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue'
import {
  HomeIcon,
  DocumentTextIcon,
  ClipboardDocumentIcon,
  DocumentCheckIcon,
  FolderIcon,
  Cog6ToothIcon
} from '@heroicons/vue/24/outline'

const props = defineProps({
  collapsed: { type: Boolean, default: false }
})
const emit = defineEmits(['menu-clicked'])

// Header height offset (adjust if header changes)
const headerHeight = 64

// Sidebar width changes when collapsed
const sidebarWidth = ref(props.collapsed ? 80 : 256)
watch(() => props.collapsed, (val) => {
  sidebarWidth.value = val ? 80 : 256
})

let isResizing = false
const activeItem = ref('Dashboard') // default active

const menuItems = [
  { label: 'Dashboard', to: '/', icon: HomeIcon },
  { label: 'Statements', to: '/statements', icon: DocumentTextIcon },
  { label: 'Admin Statements', to: '/adminstatement', icon: ClipboardDocumentIcon },
  { label: 'Stampify', to: '/stampify', icon: DocumentCheckIcon },
  { label: 'Other Docs', to: '/otherdocs', icon: FolderIcon },
  { label: 'Settings', to: '/settings', icon: Cog6ToothIcon }
]

const setActive = (item) => {
  activeItem.value = item.label
  emit('menu-clicked', item.label)
}

// Resize handlers
const startResize = () => {
  isResizing = true
  window.addEventListener('mousemove', resize)
  window.addEventListener('mouseup', stopResize)
}

const resize = (e) => {
  if (!isResizing) return
  const newWidth = e.clientX
  if (newWidth > 80 && newWidth < 400) sidebarWidth.value = newWidth
}

const stopResize = () => {
  isResizing = false
  window.removeEventListener('mousemove', resize)
  window.removeEventListener('mouseup', stopResize)
}
</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
.bg-primary { background-color: #003b70; }
.bg-accent { background-color: #00a859; }
.text-white { color: #ffffff; }

.font-brand { font-family: 'Poppins', sans-serif; }
</style>
