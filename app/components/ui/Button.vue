<!-- eslint-disable vue/require-explicit-emits -->
<template>
  <button
    :class="['px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2', variantClasses]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script>
export default {
  props: {
    variant: { type: String, default: 'primary' },
    disabled: { type: Boolean, default: false },
  },
  computed: {
    variantClasses() {
      return {
        primary: 'bg-[#0061A8] text-white hover:bg-[#004F86] disabled:bg-gray-300',
        secondary: 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200 disabled:bg-gray-200',
      }[this.variant];
    },
  },
};
</script>
