<script lang="ts" setup>
import { type Item } from "@/types/Item";
import ItemPreview from "./ItemPreview.vue";

const { items } = defineProps<{
  items: Item[]
}>()
</script>

<template>
  <div class="items">
    <ItemPreview v-for="item in items"
      :key="item.id"
      :item="item"
      class="item"
      @selected="$emit('selected', item)" />
  </div>
</template>

<style scoped>
.items {
  display: flex;
  flex-wrap: wrap;
  height: 100%;
}

.item {
  padding: 4px;
  margin: 2px;
  border: 2px solid black;
}
</style>