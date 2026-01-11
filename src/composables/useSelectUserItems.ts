import { MAX_ITEMS_SELECT } from '@/constants'
import { type Item } from '@/types/Item'
import { ref } from 'vue'

const selectedUserItems = ref<Item[]>([])
const selectedCount = ref(0)

const useSelectUserItems = () => {
  const selectUserItem = (item: Item) => {
    const selectedIdx = selectedUserItems.value.indexOf(item)
    if (selectedIdx > -1) {
      selectedUserItems.value.splice(selectedIdx, 1)
    } else if (selectedUserItems.value.length < MAX_ITEMS_SELECT) {
      selectedUserItems.value.push(item)
    }
    selectedCount.value = selectedUserItems.value.length
  }

  return {
    selectedUserItems,
    selectedCount,
    selectUserItem,
  }
}

export default useSelectUserItems
