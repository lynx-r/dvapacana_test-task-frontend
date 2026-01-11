<script lang="ts" setup>
import ItemsBlock from "./components/ItemsBlock.vue";
import ItemSelected from "./components/ItemSelected.vue";
import UserItemsBlock from "./components/UserItemsBlock.vue";
import UserItemsSelected from "./components/UserItemsSelected.vue";
</script>

<template>
  <div class="selected-items">
    <UserItemsSelected />
    <ItemSelected />
  </div>
  <div class="blocks">
    <UserItemsBlock />
    <ItemsBlock />
  </div>
</template>

<style scoped>
.blocks {
  display: flex;
}

.blocks>div {
  width: 300px;
}

.selected-items {
  display: flex;
  margin-bottom: 20px;
}

.selected-items>div {
  width: 300px;
}
</style>
