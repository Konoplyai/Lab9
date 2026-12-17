/**
 * Тимчасові перевірки чистих функцій (ЛР 9). console.assert виводить
 * повідомлення лише для хибної умови; наприкінці - підсумок.
 * Модуль видаляється перед фінальним комітом.
 */
import { products } from './data.js';
import { CATEGORY_CODES } from './format.js';
import {
  applyFilters,
  calculateStats,
  compareByTitle,
  countByCategory,
  filterByQuery,
  getComparator,
} from './collection.js';
import { DEFAULT_STATE, buildFilterUrl, describeEmptyResult, parseFilterState } from './filters.js';

let total = 0;
let failed = 0;
function check(condition, message) {
  total += 1;
  if (!condition) {
    failed += 1;
  }
  console.assert(condition, message);
}

const ids = (items) => items.map((item) => item.id).join(',');
const titleOrder = (items) => items.map((item) => item.title);
const byTitle = titleOrder(applyFilters(products, DEFAULT_STATE));
const position = (start) => byTitle.findIndex((title) => title.startsWith(start));

// Пошук: регістр, пробіли, порожній запит
check(ids(filterByQuery(products, '  ТОМАТ ')) === '1', 'пошук «  ТОМАТ » знаходить лише товар 1');
check(ids(filterByQuery(products, 'томат')) === ids(filterByQuery(products, 'ТоМаТ')), 'пошук не залежить від регістру');
check(filterByQuery(products, '').length === products.length, 'порожній запит - усі товари');
check(filterByQuery(products, '   ').length === products.length, 'запит із пробілів - усі товари');
check(filterByQuery(products, 'бджіл').length === 1, 'пошук шукає й в описі (ехінацея)');

// Українська абетка
check(position('Гарбуз') < position('Ґрунт') && position('Ґрунт') < position('Добриво'), 'порядок Г, Ґ, Д');
check(position('Ехінацея') < position('Єрусалимський') && position('Єрусалимський') < position('Жоржини'), 'порядок Е, Є, Ж');
check(position('Ірис') < position('Їстівна'), 'порядок І, Ї');

// Незмінність вихідного масиву і новий масив на виході
const before = ids(products);
const sorted = applyFilters(products, { ...DEFAULT_STATE, sort: 'price-desc' });
check(ids(products) === before, 'applyFilters не змінює порядок вихідного масиву');
check(sorted !== products, 'applyFilters повертає новий масив');

// Стабільність: товари 1 і 9 мають однакову ціну 35 ₴
const byPrice = ids(applyFilters(products, { ...DEFAULT_STATE, sort: 'price-asc' })).split(',');
check(byPrice.indexOf('1') < byPrice.indexOf('9'), 'стабільне сортування: 1 перед 9 за однакової ціни');

// Статистика й граничні випадки
const empty = calculateStats([]);
check(empty.count === 0 && empty.average === null && empty.min === null && empty.max === null, 'статистика порожнього масиву - null');
const all = calculateStats(products);
check(all.count === 14 && all.inStock === 12 && all.min === 28 && all.max === 349, 'статистика всіх товарів');
check(countByCategory(products, CATEGORY_CODES).greenhouse === 0, 'countByCategory: 0 для категорії без товарів');

// Стан і адреса
check(getComparator('невідомий') === compareByTitle, 'невідомий ключ сортування - за назвою');
const parsed = parseFilterState('?category=hack&sort=drop&inStock=yes');
check(parsed.category === 'all' && parsed.sort === 'title-asc' && parsed.inStock === false, 'недопустимі значення з адреси замінено типовими');
check(buildFilterUrl(DEFAULT_STATE, 'https://example.com/Lab9/index.html?x=1') === 'https://example.com/Lab9/index.html', 'типовий стан не пишеться в адресу');
check(describeEmptyResult({ ...DEFAULT_STATE, query: 'кава', category: 'greenhouse' }) === 'За запитом «кава» у категорії «Теплиці та укриття» нічого не знайдено.', 'текст порожнього стану');

console.info(`checks.js: перевірок ${total}, провалено ${failed}`);
