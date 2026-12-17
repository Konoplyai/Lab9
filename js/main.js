/**
 * Точка входу сторінки каталогу: знаходить обов'язкові елементи,
 * реєструє обробник і з'єднує модулі. Сама нічого не обчислює й не форматує.
 */
import { products } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler } from './actions.js';
import { CATEGORY_CODES, formatFavoritesCount } from './format.js';
import { calculateStats, countByCategory } from './collection.js';
import { renderStats } from './stats.js';

const list = requireElement('#catalog-list');
const template = requireElement('#product-card-template');
const count = requireElement('#catalog-count');
const favoritesCounter = requireElement('#favorites-counter');
const statsList = requireElement('#stats-list');

// Один обробник на весь список: працює й для карток наступних рендерів
list.addEventListener('click', createCatalogClickHandler((favorites) => {
  favoritesCounter.textContent = formatFavoritesCount(favorites);
}));

count.value = String(renderCatalog(products, list, template, window.location.href));
renderStats(statsList, calculateStats(products), countByCategory(products, CATEGORY_CODES));
