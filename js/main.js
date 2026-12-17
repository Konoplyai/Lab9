/**
 * Точка входу сторінки каталогу: знаходить елементи, зберігає стан,
 * реєструє обробники й викликає функцію оновлення. Сторінка завжди
 * відповідає формулі: відображення = render(applyFilters(дані, стан)).
 */
import { products } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler } from './actions.js';
import { CATEGORY_CODES, formatFavoritesCount, formatFoundCount } from './format.js';
import { applyFilters, calculateStats, countByCategory } from './collection.js';
import { renderStats } from './stats.js';
import { debounce } from './debounce.js';
import {
  DEFAULT_STATE,
  buildFilterUrl,
  describeEmptyResult,
  parseFilterState,
  readFilterState,
  writeFilterState,
} from './filters.js';

const SEARCH_DELAY_MS = 250;

const form = requireElement('#filters-form');
const list = requireElement('#catalog-list');
const template = requireElement('#product-card-template');
const foundCount = requireElement('#catalog-count');
const statsList = requireElement('#stats-list');
const favoritesCounter = requireElement('#favorites-counter');

// Стан інтерфейсу - один об'єкт; початкове значення - з адреси (або DEFAULT_STATE)
let state = parseFilterState(window.location.search);
const favorites = new Set();
writeFilterState(form, state);

/** Єдина функція оновлення: обробка даних за станом і повний рендер. */
function update() {
  const items = applyFilters(products, state);
  renderCatalog(items, list, template, window.location.href, {
    favorites,
    emptyMessage: describeEmptyResult(state),
  });
  renderStats(statsList, calculateStats(items), countByCategory(items, CATEGORY_CODES));
  foundCount.textContent = formatFoundCount(items.length);
  window.history.replaceState(null, '', buildFilterUrl(state, window.location.href));
}

function setState(nextState) {
  state = nextState;
  update();
}

// Пошук - з відкладенням, щоб не перебудовувати каталог на кожен символ
const applySearchLater = debounce(() => setState(readFilterState(form)), SEARCH_DELAY_MS);

form.addEventListener('input', (event) => {
  if (event.target.name === 'query') {
    applySearchLater();
  }
});

// Категорія, «Лише в наявності» й сортування - одразу після вибору
form.addEventListener('change', (event) => {
  if (event.target.name !== 'query') {
    setState(readFilterState(form));
  }
});

// Enter у полі пошуку надсилає форму: скасовуємо перезавантаження сторінки
form.addEventListener('submit', (event) => {
  event.preventDefault();
  setState(readFilterState(form));
});

// Під час події reset поля ще мають старі значення, тому стан - з константи
form.addEventListener('reset', () => {
  setState({ ...DEFAULT_STATE });
});

list.addEventListener('click', createCatalogClickHandler((id, pressed) => {
  if (pressed) {
    favorites.add(id);
  } else {
    favorites.delete(id);
  }
  favoritesCounter.textContent = formatFavoritesCount(favorites.size);
}));

update();
