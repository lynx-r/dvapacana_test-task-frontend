<script lang="ts" setup>
import useSelectUserItems from "@/composables/useSelectUserItems";
import { MAX_ITEMS_SELECT } from "@/constants";
import ItemPreview from "./ItemPreview.vue";

const { selectedUserItems, selectedCount } = useSelectUserItems()
</script>

<template>
  <div class="items-wrapper">
    <div class="items">
      <ItemPreview v-for="item in selectedUserItems"
        :key="item.id"
        :item="item"
        class="item"
        prevent-select />
    </div>
    <div>
      Выбрано: {{ selectedCount }} / {{ MAX_ITEMS_SELECT }}
    </div>
  </div>
</template>


<style scoped>
.items-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.items {
  display: flex;
  flex-wrap: wrap;
}

.item {
  border: 2px solid black;
  padding: 4px;
  margin: 4px 4px 4px 0;
}

.item:last-child {
  margin-right: 0;
}
</style>