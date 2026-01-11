<script lang="ts" setup>
import { type Item } from "@/types/Item";

const { item, preventSelect = false } = defineProps<{ item: Item, preventSelect?: boolean }>()
const emit = defineEmits(['selected'])

const onSelect = () => {
  if (!preventSelect) {
    emit('selected')
  }
}
</script>

<template>
  <div @click="onSelect">{{ item.name }}</div>
</template>
