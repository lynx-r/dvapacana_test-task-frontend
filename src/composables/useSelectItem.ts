import { type Item } from '@/types/Item'
import { ref } from 'vue'

const selectedItem = ref<Item | null>(null)

const useSelectItem = () => {
  const selectItem = (item: Item) => {
    selectedItem.value = item
    console.log(item)
  }

  return {
    selectedItem,
    selectItem,
  }
}

export default useSelectItem
