/**
 * Обробка колекції товарів: пошук, фільтри, сортування, статистика.
 * Усі функції чисті: отримують масив і параметри, повертають новий
 * масив або значення, не звертаються до DOM, не змінюють аргументів
 * і не читають глобального стану. Масив з data.js лишається незмінним.
 */

const LOCALE = 'uk-UA';

/* ---------- Пошук і фільтри ---------- */

/** Рядок для порівняння: без пробілів по краях і в нижньому регістрі за правилами мови. */
export function normalize(text) {
  return String(text).trim().toLocaleLowerCase(LOCALE);
}

/** Чи містить назва, короткий або повний опис уже нормалізований запит. */
function containsNeedle(item, needle) {
  return [item.title, item.summary, item.description]
    .some((field) => normalize(field).includes(needle));
}

/** Чи підходить товар під запит. Порожній запит - без обмежень. */
export function matchesQuery(item, query) {
  const needle = normalize(query);
  return needle === '' || containsNeedle(item, needle);
}

/** Товари, що відповідають пошуковому запиту (запит нормалізується один раз). */
export function filterByQuery(items, query) {
  const needle = normalize(query);
  if (needle === '') {
    return items.slice();
  }
  return items.filter((item) => containsNeedle(item, needle));
}

/** Товари обраної категорії; 'all' - усі категорії. */
export function filterByCategory(items, category) {
  if (category === 'all') {
    return items.slice();
  }
  return items.filter((item) => item.category === category);
}

/** Лише товари в наявності, якщо onlyInStock; інакше всі. */
export function filterByAvailability(items, onlyInStock) {
  return onlyInStock ? items.filter((item) => item.inStock) : items.slice();
}
