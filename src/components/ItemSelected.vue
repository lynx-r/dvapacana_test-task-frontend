<script lang="ts" setup>
import useSelectItem from "@/composables/useSelectItem";
import ItemPreview from "./ItemPreview.vue";

const { selectedItem } = useSelectItem()
</script>

<template>
  <div class="item-wrapper">
    <div class="item-container">
      <ItemPreview v-if="selectedItem"
        :item="selectedItem"
        prevent-select
        class="item" />
      <div v-else
        class="empty-item">
        Выберите вещь
      </div>
    </div>
  </div>
</template>

<style scoped>
.item-wrapper {
  display: flex;
  justify-content: end;
}

.item-container {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid black;
  width: 100px;
  height: 90px;
}

.item {
  text-align: center;
}

.empty-item {
  text-align: center;
}
</style>