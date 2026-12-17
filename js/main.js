/**
 * Точка входу сторінки каталогу: знаходить обов'язкові елементи,
 * реєструє обробник і з'єднує модулі. Сама нічого не обчислює й не форматує.
 */
import { products } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler } from './actions.js';
import { formatFavoritesCount } from './format.js';

const list = requireElement('#catalog-list');
const template = requireElement('#product-card-template');
const count = requireElement('#catalog-count');
const favoritesCounter = requireElement('#favorites-counter');

// Один обробник на весь список: працює й для карток наступних рендерів
list.addEventListener('click', createCatalogClickHandler((favorites) => {
  favoritesCounter.textContent = formatFavoritesCount(favorites);
}));

count.value = String(renderCatalog(products, list, template, window.location.href));
