module.exports = app => {
  const brand = require("../controllers/brand.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Brand:
   *       type: object
   *       required: [name]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         name:
   *           type: string
   *           description: "Название бренда (AK)"
   *           example: "Adidas"
   *         country:
   *           type: string
   *           description: "Страна"
   *           example: "Германия"
   *         site:
   *           type: string
   *           description: "Сайт"
   *           example: "adidas.ru"
   *         createdAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   *         updatedAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   */

  // Create a new Brand
  /**
   * @swagger
   * /api/brands:
   *   post:
   *     summary: "Создать бренд"
   *     tags: [Brands]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Brand'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Brand'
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
  router.post("/", brand.create);

  // Retrieve all Brand
  /**
   * @swagger
   * /api/brands:
   *   get:
   *     summary: "Получить список брендов"
   *     tags: [Brands]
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
   *                 $ref: '#/components/schemas/Brand'
   */
  router.get("/", brand.findAll);

  // Retrieve a single Brand with id
  /**
   * @swagger
   * /api/brands/{id}:
   *   get:
   *     summary: "Получить бренд по id"
   *     tags: [Brands]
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
   *               $ref: '#/components/schemas/Brand'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", brand.findOne);

  // Update a Brand with id
  /**
   * @swagger
   * /api/brands/{id}:
   *   put:
   *     summary: "Изменить бренд по id"
   *     tags: [Brands]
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
   *             $ref: '#/components/schemas/Brand'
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
  router.put("/:id", brand.update);

  // Delete a Brand with id
  /**
   * @swagger
   * /api/brands/{id}:
   *   delete:
   *     summary: "Удалить бренд по id"
   *     tags: [Brands]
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
  router.delete("/:id", brand.delete);

  // Delete all Brand
  /**
   * @swagger
   * /api/brands:
   *   delete:
   *     summary: "Удалить все записи (брендов)"
   *     tags: [Brands]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", brand.deleteAll);

  // Статистика бренда: число товаров, мин. и макс. цена (ЛР12)
  /**
   * @swagger
   * /api/brands/{id}/stats:
   *   get:
   *     summary: "Статистика бренда: число товаров, мин. и макс. цена"
   *     tags: [Brands]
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
   *                 name: {type: string, example: Adidas}
   *                 goods_count: {type: string, example: '3'}
   *                 min_price: {type: string, example: '2490.00'}
   *                 max_price: {type: string, example: '11990.00'}
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/stats", brand.getStats);

  app.use('/api/brands', router);
  console.log('router for /api/brands initialized');
};
