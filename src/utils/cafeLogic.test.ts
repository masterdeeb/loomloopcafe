import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/cafeData';
import {
  filterMenuItems,
  formatPriceSar,
  groupItemsByCategory,
} from './cafeLogic';

test('filterMenuItems filters by YallaQR categories and Arabic search query', () => {
  const coldDrip = filterMenuItems(MENU_ITEMS, 'cold-drip', '');
  assert.equal(coldDrip.length, 6);
  assert.ok(coldDrip.every((item) => item.category === 'cold-drip'));

  const matchaResults = filterMenuItems(MENU_ITEMS, 'all', 'ماتشا');
  assert.ok(matchaResults.length >= 6);
  assert.ok(matchaResults.some((item) => item.id === 'cloud-matcha'));

  const noteMatch = filterMenuItems(MENU_ITEMS, 'all', 'حساوي');
  assert.equal(noteMatch.length, 1);
  assert.equal(noteMatch[0].id, 'hasawi-lemon-smoothie');

  const empty = filterMenuItems(MENU_ITEMS, 'all', 'صنف غير موجود');
  assert.equal(empty.length, 0);
});

test('formatPriceSar formats priced items to 2 decimals and handles unpriced items', () => {
  assert.equal(formatPriceSar(17), '17.00 ر.س');
  assert.equal(formatPriceSar(59), '59.00 ر.س');
  assert.equal(formatPriceSar(undefined), 'متوفر في الفرع');
});

test('groupItemsByCategory preserves all 9 menu categories cleanly', () => {
  const grouped = groupItemsByCategory(MENU_ITEMS);
  assert.equal(grouped.size, 9);
  assert.equal(grouped.get('tea')?.length, 3);
  assert.equal(grouped.get('gatherings')?.[0].id, 'coffee-day-box');
});
