import { readStored, useStored, writeStored } from './local-store.js';
import { mergeItems } from './merge-items.js';

const KEY = 'shoppingList';
const EMPTY = [];

const current = () => {
  const stored = readStored(KEY, EMPTY);
  return Array.isArray(stored) ? stored : [];
};

export function useShoppingList() {
  const items = useStored(KEY, EMPTY);
  return Array.isArray(items) ? items : EMPTY;
}

export const addToShoppingList = (additions) => writeStored(KEY, mergeItems(current(), additions));

export const toggleBought = (key) =>
  writeStored(KEY, current().map((i) => (i.key === key ? { ...i, bought: !i.bought } : i)));

export const removeItem = (key) => writeStored(KEY, current().filter((i) => i.key !== key));

export const clearShoppingList = () => writeStored(KEY, []);
