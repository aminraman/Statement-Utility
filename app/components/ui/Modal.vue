<template>
  <teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <!-- Overlay -->
      <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity" @click="emitClose" />

      <!-- Modal content -->
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md mx-4 transform transition-all duration-300 scale-100 relative">
        <!-- Close button -->
        <button
          class="absolute top-2 right-2 text-muted hover:text-accent"
          aria-label="Close"
          @click="emitClose"
        >
          <XMarkIcon class="h-6 w-6" />
        </button>

        <!-- Title slot -->
        <h2 class="text-xl font-bold mb-4">
          <slot name="title" />
        </h2>

        <!-- Default slot -->
        <div>
          <slot />
        </div>

        <!-- Actions -->
        <div class="mt-4 flex justify-end space-x-2">
          <Button variant="secondary" @click="emitClose">Cancel</Button>
          <Button @click="emit('confirm')">Confirm</Button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { XMarkIcon } from '@heroicons/vue/24/outline'


defineProps({
  isOpen: { type: Boolean, default: false }
})


const emit = defineEmits(['close', 'confirm'])


const emitClose = () => {
  emit('close')
}
</script>
