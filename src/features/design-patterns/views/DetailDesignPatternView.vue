<script setup lang="ts">
import { useRoute } from 'vue-router'
import { designPatternsData } from '../data/designPatternsData.ts'
import { computed } from 'vue'

const route = useRoute()
const category = route.params.category as string
const pattern = route.params.pattern as string

const designPattern = computed(
  () =>
    designPatternsData.find((p) => p.route.includes(pattern) && p.category === category) ?? null,
)
</script>

<template>
  <div class="container py-5">
    <RouterLink to="/design-patterns" class="btn btn-sm btn-outline-secondary mb-4">
      Back
    </RouterLink>
    <component :is="designPattern.component" v-if="designPattern" />
    <p v-else>Design pattern not found.</p>
  </div>
</template>
