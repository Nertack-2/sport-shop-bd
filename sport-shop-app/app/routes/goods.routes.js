module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Goods:
   *       type: object
   *       required: [article, name, goodsGroup, brandId]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         article:
   *           type: string
   *           description: "Артикул (AK)"
   *           example: "ADI-UCL-5"
   *         name:
   *           type: string
   *           description: "Название"
   *           example: "Мяч футбольный Adidas UCL"
   *         description:
   *           type: string
   *           description: "Описание"
   *           example: "Официальный мяч, размер 5"
   *         sportType:
   *           type: string
   *           description: "Вид спорта"
   *           example: "Футбол"
   *         size:
   *           type: string
   *           description: "Размер"
   *           example: "5"
   *         certificate:
   *           type: string
   *           description: "Номер сертификата"
   *           example: "ЕАЭС RU С-DE.АБ12.В.00123"
   *         goodsGroup:
   *           type: integer
   *           description: "Код категории (FK)"
   *           example: 3
   *         brandId:
   *           type: integer
   *           description: "Код бренда (FK)"
   *           example: 1
   *         createdAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   *         updatedAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   */

  // Create a new Goods
  /**
   * @swagger
   * /api/goods:
   *   post:
   *     summary: "Создать товар"
   *     tags: [Goods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   *       "400":
   *         description: "Не заполнено обязательное поле"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   *       "500":
   *         description: "Ошибка БД / валидации"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.post("/", goods.create);

  // Retrieve all Goods
  /**
   * @swagger
   * /api/goods:
   *   get:
   *     summary: "Получить список товаров"
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *         example: ""
   *         description: "Фильтр по подстроке (ILIKE)"
   *     responses:
   *       "200":
   *         description: "Список записей"
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/", goods.findAll);

  // Retrieve paged list of goods
  /**
   * @swagger
   * /api/goods/paged:
   *   get:
   *     summary: "Получить список товаров постранично"
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *         example: 1
   *         description: "Номер страницы (с 1)"
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *         example: 10
   *         description: "Размер страницы"
   *     responses:
   *       "200":
   *         description: "Страница списка"
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 totalItems: {type: integer, example: 25}
   *                 totalPages: {type: integer, example: 3}
   *                 currentPage: {type: integer, example: 1}
   *                 items:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Goods'
   */
  router.get("/paged", goods.findAllPaged);

  // Поиск товаров по виду спорта
  /**
   * @swagger
   * /api/goods/search/bysport:
   *   get:
   *     summary: "Поиск товаров по виду спорта"
   *     tags: [Goods]
   *     parameters:
   *       - in: query
   *         name: sport
   *         required: true
   *         schema:
   *           type: string
   *         example: "футбол"
   *         description: "Вид спорта (часть названия, без учёта регистра)"
   *     responses:
   *       "200":
   *         description: "Результат запроса"
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/search/bysport", goods.findBySport);

  // Retrieve a single Goods with id
  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     summary: "Получить товар по id"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Найденная запись"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", goods.findOne);

  // Update a Goods with id
  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     summary: "Изменить товар по id"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       "200":
   *         description: "Результат обновления"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.put("/:id", goods.update);

  // Delete a Goods with id
  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     summary: "Удалить товар по id"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Результат удаления"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   *       "500":
   *         description: "Ошибка БД (например, есть ссылки)"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/:id", goods.delete);

  // Delete all Goods
  /**
   * @swagger
   * /api/goods:
   *   delete:
   *     summary: "Удалить все записи (товаров)"
   *     tags: [Goods]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", goods.deleteAll);

  // Получить название категории товара (ЛР12)
  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     summary: "Получить название категории товара"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Результат запроса"
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name: {type: string, example: Мячи футбольные}
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/goodsgroupname", goods.getGoodsGroupName);

  // Получить категорию товара целиком (ЛР12)
  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     summary: "Получить категорию товара целиком"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Результат запроса"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/GoodsGroup'
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/goodsgroup", goods.getGoodsGroup);

  // Получить бренд товара (ЛР12)
  /**
   * @swagger
   * /api/goods/{id}/brand:
   *   get:
   *     summary: "Получить бренд товара"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Результат запроса"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Brand'
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/brand", goods.getBrand);

  // Получить текущую (последнюю) цену товара (ЛР12)
  /**
   * @swagger
   * /api/goods/{id}/price:
   *   get:
   *     summary: "Получить текущую (последнюю) цену товара"
   *     tags: [Goods]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор записи
   *     responses:
   *       "200":
   *         description: "Результат запроса"
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name: {type: string, example: Мяч футбольный Adidas UCL}
   *                 price: {type: string, example: '4990.00'}
   *                 category: {type: string, example: Розница}
   *                 date: {type: string, format: date, example: '2026-12-01'}
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/price", goods.getCurrentPrice);

  app.use('/api/goods', router);
  console.log('router for /api/goods initialized');
};
