# Sport Shop — база данных магазина спортивных товаров

Учебный проект по дисциплине «Базы данных»: серверное приложение для учёта ассортимента
и продаж магазина спорттоваров. Приложение хранит иерархию категорий товаров, бренды,
товары, прайс-листы и чеки продаж в PostgreSQL и предоставляет к ним REST API.

**Какие задачи решает:**

- ведение каталога: категории любой вложенности (Командные виды спорта → Футбол → Мячи), бренды, товары с артикулом, размером и видом спорта;
- несколько прайс-листов (розница, акции) с историей цен;
- оформление продажи: выписка чека → оплата → выдача товара, с контролем времени оплаты;
- отчёты: состав и сумма чека, текущая цена товара, статистика по бренду, поиск по виду спорта.

![Схема базы данных Sport Shop](docs/db-schema.png)

База данных состоит из 7 таблиц и приведена к третьей нормальной форме.

## Технологии

| Компонент | Версия |
|-----------|--------|
| Node.js | 22 |
| Express | 4 |
| Sequelize (ORM) | 6 |
| PostgreSQL | 15 |
| Docker, docker compose | 24+ |
| Swagger (swagger-jsdoc, swagger-ui-express) | 6 / 5 |

## Структура проекта

```
sport-shop-project/
├── docker-compose.yml        # контейнеры БД и приложения
├── .env                      # переменные окружения
├── docs/db-schema.png        # схема БД
└── sport-shop-app/
    ├── Dockerfile
    ├── server.js             # точка входа, Swagger
    └── app/
        ├── config/           # подключение к БД
        ├── models/           # модели Sequelize и связи
        ├── controllers/      # логика API, raw-запросы
        └── routes/           # маршруты + Swagger-описания
```

## Установка

1. Установите [Docker Desktop](https://www.docker.com/products/docker-desktop/) и [Git](https://git-scm.com/downloads).
2. Клонируйте репозиторий:

```
git clone https://github.com/Nertack-2/sport-shop-bd.git
cd sport-shop-bd
```

3. При необходимости измените порты и пароль в файле `.env`:

```
POSTGRESDB_USER=postgres
POSTGRESDB_ROOT_PASSWORD=123456
POSTGRESDB_DATABASE=sport_shop_db
POSTGRESDB_LOCAL_PORT=5433
NODE_LOCAL_PORT=8080
```

4. Соберите и запустите контейнеры:

```
docker compose up -d --build
```

Проверка: `docker compose ps` — контейнеры `sport-shop-db` и `sport-shop-app` в статусе `running`.

## Использование

После запуска API доступно по адресу `http://localhost:8080`,
интерактивная документация — `http://localhost:8080/api-docs`.

Создать категорию, бренд и товар (Windows, PowerShell):

```powershell
$api = "http://localhost:8080/api"
function Post($path, $json) {
  $body = [System.Text.Encoding]::UTF8.GetBytes($json)
  Invoke-RestMethod -Method Post -Uri "$api/$path" -ContentType "application/json; charset=utf-8" -Body $body
}

Post goodsgroups '{"name": "Мячи футбольные"}'
Post brands '{"name": "Adidas", "country": "Германия"}'
Post goods '{"article": "ADI-UCL-5", "name": "Мяч футбольный Adidas UCL", "sportType": "Футбол", "goodsGroup": 1, "brandId": 1}'
```

То же на macOS и Linux:

```bash
curl -X POST http://localhost:8080/api/goodsgroups \
  -H "Content-Type: application/json" \
  -d '{"name": "Мячи футбольные"}'

curl -X POST http://localhost:8080/api/brands \
  -H "Content-Type: application/json" \
  -d '{"name": "Adidas", "country": "Германия"}'

curl -X POST http://localhost:8080/api/goods \
  -H "Content-Type: application/json" \
  -d '{"article": "ADI-UCL-5", "name": "Мяч футбольный Adidas UCL", "sportType": "Футбол", "goodsGroup": 1, "brandId": 1}'
```

Получить все товары: откройте в браузере `http://localhost:8080/api/goods`.

### Основные методы API

| Ресурс | URL | Методы |
|--------|-----|--------|
| Категории | `/api/goodsgroups` | CRUD, `GET /:id/goods` |
| Бренды | `/api/brands` | CRUD, `GET /:id/stats` |
| Товары | `/api/goods` | CRUD, `GET /paged`, `GET /search/bysport`, `GET /:id/goodsgroup`, `GET /:id/brand`, `GET /:id/price` |
| Списки цен | `/api/pricelists` | CRUD |
| Цены товаров | `/api/pricelistgoods` | CRUD |
| Продажи | `/api/purchases` | CRUD, `GET /:id/items`, `GET /:id/total` |
| Позиции чека | `/api/purchasegoods` | CRUD |

CRUD = `POST /`, `GET /`, `GET /:id`, `PUT /:id`, `DELETE /:id`, `DELETE /`.

Подключение к БД из pgAdmin: host `localhost`, port `5433`, user `postgres`, password из `.env`.

## Вклад в проект

1. Сделайте fork репозитория.
2. Создайте ветку: `git checkout -b feature/my-feature`.
3. Зафиксируйте изменения: `git commit -m "add my feature"`.
4. Отправьте ветку: `git push origin feature/my-feature`.
5. Откройте Pull Request с описанием изменений.

## Документация

- Swagger UI проекта: `http://localhost:8080/api-docs`
- [Sequelize](https://sequelize.org/docs/v6/)
- [Express](https://expressjs.com/)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [Docker Compose](https://docs.docker.com/compose/)

## Лицензия

Проект распространяется по лицензии MIT: код можно свободно использовать, изменять и распространять с указанием автора.

## Контакты

- Автор: **Султанов Алексей**, группа И-1-25
- GitHub: [Nertack-2](https://github.com/Nertack-2)
- Вопросы и ошибки — через раздел [Issues](../../issues) репозитория.

## Благодарности

- Преподавателю дисциплины «Базы данных» за методические указания к лабораторным работам.
- Пример структуры Node.js + Sequelize основан на материалах bezkoder.com.
