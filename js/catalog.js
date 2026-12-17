/**
 * Рендер каталогу: картки з масиву або порожній стан.
 */
import { createCard } from './card.js';

const EMPTY_MESSAGE = 'Нічого не знайдено. Змініть запит або оберіть іншу категорію.';

/**
 * Порожній стан. Без класу catalog__item, щоб на нього не поширювалась
 * підсітка картки; у сітці займає всю ширину (grid-column: 1 / -1, ЛР 7).
 */
export function createEmptyState(message = EMPTY_MESSAGE) {
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  item.textContent = message;
  return item;
}

/**
 * Замінює вміст списку одним викликом replaceChildren і повертає
 * кількість відрендерених карток (0 - показано порожній стан).
 */
export function renderCatalog(items, list, template, baseHref, options = {}) {
  const { favorites = new Set(), emptyMessage = EMPTY_MESSAGE } = options;
  if (items.length === 0) {
    list.replaceChildren(createEmptyState(emptyMessage));
    return 0;
  }
  list.replaceChildren(...items.map((item) => createCard(item, template, baseHref, {
    favorite: favorites.has(item.id),
  })));
  return items.length;
}
