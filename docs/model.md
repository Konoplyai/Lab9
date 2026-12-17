# Словник полів моделі «Товар» (Product)

Ці назви — значення атрибута `name` у формах. Без змін вони використовуватимуться в JavaScript-валідації (ЛР 10), в інтерфейсі TypeScript і в ключах JSON під час обміну з API.

| Поле (`name`) | Зміст | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `id` | ідентифікатор товару | ціле число | `input type="hidden"` | лише у формі редагування; призначає сервер |
| `title` | назва товару | рядок | `input type="text"` | `required`, `minlength="3"`, `maxlength="80"` |
| `sku` | артикул | рядок | `input type="text"` | `required`, `pattern="[A-Z]{2}-[0-9]{4}"` (дві латинські великі літери, дефіс, чотири цифри, напр. `NS-0001`), `maxlength="7"` |
| `category` | категорія | рядок-перелік | `select` | `required`; значення: `seeds`, `seedlings`, `soil`, `tools`, `watering`, `greenhouse` (з ЛР 9; поки без товарів) |
| `price` | ціна, ₴ | дробове число | `input type="number"` | `required`, `min="1"`, `max="50000"`, `step="0.01"` |
| `stock` | кількість на складі, шт. | ціле число | `input type="number"` | `required`, `min="0"`, `max="10000"`, `step="1"` |
| `addedAt` | дата надходження | дата (ISO `РРРР-ММ-ДД`) | `input type="date"` | `required`, `min="2020-01-01"`, `max="2026-12-31"` |
| `image` | зображення | файл | `input type="file"` | `accept="image/jpeg,image/png,image/webp"`; обов'язкове лише під час додавання |
| `description` | опис | рядок | `textarea` | `required`, `minlength="20"`, `maxlength="500"` |
| `inStock` | є в наявності | логічне | `input type="checkbox" value="true"` | без обмежень; невідмічений прапорець не надсилається (означає `false`) |

### Поля, додані в ЛР 8 (дані каталогу в `js/data.js`)

У формах цих полів поки немає: їх заповнює розробник у модулі даних, а з ЛР 14-15 вони надходитимуть з API.

| Поле | Зміст | Тип даних | Обмеження |
|---|---|---|---|
| `image` | у даних - назва файлу зображення без розміру й розширення, напр. `tomato-seeds`; скрипт будує з неї `images/products/tomato-seeds-400.jpg` і `-800.jpg` | рядок | латинські малі літери, цифри й дефіс |
| `imageAlt` | альтернативний текст зображення: що на ньому зображено, а не назва товару | рядок | обов'язкове, до 150 символів |
| `priceUnit` | уточнення до ціни: за що вона (`за пакет (0,2 г)`, `за мішок`) | рядок | може бути порожнім |
| `summary` | короткий опис для картки каталогу (одне речення) | рядок | до 80 символів |
| `specs` | додаткові характеристики для сторінки деталей | масив об'єктів `{ name, value }` | `name` і `value` - непорожні рядки |
| `packages` | фасування для таблиці на сторінці деталей | масив об'єктів `{ label, contents, price }` | `label` - назва фасування, `contents` - вміст (`≈ 50 насінин`, `10 л`), `price` - ціна, ₴, як у полі `price` |

## Форма відгуку (Review)

| Поле (`name`) | Зміст | Тип даних | Елемент керування | Обмеження |
|---|---|---|---|---|
| `productId` | товар, до якого відгук | ціле число | `input type="hidden"` | — |
| `authorName` | ім'я | рядок | `input type="text"` | `maxlength="60"`, `autocomplete="name"` |
| `email` | пошта | рядок | `input type="email"` | `required`, `autocomplete="email"` |
| `phone` | телефон | рядок | `input type="tel"` | необов'язкове, `pattern="\+380[0-9]{9}"`, `autocomplete="tel"` |
| `rating` | оцінка | ціле 1–5 | 5 × `input type="radio"` | `required` |
| `growingPlace` | де вирощували | рядок | `input type="text"` + `datalist` | `maxlength="40"` |
| `comment` | коментар | рядок | `textarea` | `required`, `minlength="10"`, `maxlength="1000"` |
| `agree` | згода з правилами | логічне | `input type="checkbox" value="true"` | `required` |
