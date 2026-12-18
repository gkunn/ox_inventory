import { store } from '../store';
import { Slot } from '../typings';
import { fetchNui } from '../utils/fetchNui';

export const onTrash = (item: Slot) => {
  const {
    inventory: { itemAmount },
  } = store.getState();
  fetchNui('TrashItem', { slot: item.slot, count: itemAmount });
};
