<template>
  <div class="bg-white p-4 rounded-lg shadow-md">
    <h3 v-if="$slots.title" class="text-lg font-semibold text-text mb-2">
      <slot name="title" />
    </h3>

    <div v-if="$slots.content" class="text-3xl font-bold text-text">
      <slot name="content" />
    </div>

    <div v-if="$slots.default">
      <slot />
    </div>
  </div>
</template>
