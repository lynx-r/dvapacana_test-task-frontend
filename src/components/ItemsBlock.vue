<script lang="ts" setup>
import useItems from "@/composables/useItems";
import useSelectItem from "@/composables/useSelectItem";
import { type Item } from "@/types/Item";
import ItemsArea from "./ItemsArea.vue";

const items = useItems()
const { selectItem } = useSelectItem()

const onSelect = (item: Item) => {
  selectItem(item)
}
</script>

<template>
  <ItemsArea :items="items"
    @selected="onSelect" />
</template>
