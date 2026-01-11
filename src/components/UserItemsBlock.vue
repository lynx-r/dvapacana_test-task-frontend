<script lang="ts" setup>
import useSelectUserItems from "@/composables/useSelectUserItems";
import useUserItems from "@/composables/useUserItems";
import { type Item } from "@/types/Item";
import ItemsArea from "./ItemsArea.vue";

const userItems = useUserItems()
const { selectUserItem } = useSelectUserItems()

const onSelect = (item: Item) => {
  selectUserItem(item)
}
</script>

<template>
  <ItemsArea :items="userItems"
    @selected="onSelect" />
</template>
