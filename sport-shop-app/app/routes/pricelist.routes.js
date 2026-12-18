module.exports = app => {
  const pricelist = require("../controllers/pricelist.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Pricelist:
   *       type: object
   *       required: [category, date]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         category:
   *           type: string
   *           description: "Категория списка цен"
   *           example: "Розница"
   *         date:
   *           type: string
   *           format: date
   *           description: "Дата введения цен"
   *           example: "2026-12-01"
   *         createdAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   *         updatedAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   */

  // Create a new Pricelist
  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     summary: "Создать список цен"
   *     tags: [Pricelists]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Pricelist'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Pricelist'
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
  router.post("/", pricelist.create);

  // Retrieve all Pricelist
  /**
   * @swagger
   * /api/pricelists:
   *   get:
   *     summary: "Получить список списков цен"
   *     tags: [Pricelists]
   *     parameters:
   *       - in: query
   *         name: category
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
   *                 $ref: '#/components/schemas/Pricelist'
   */
  router.get("/", pricelist.findAll);

  // Retrieve a single Pricelist with id
  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     summary: "Получить список цен по id"
   *     tags: [Pricelists]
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
   *               $ref: '#/components/schemas/Pricelist'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", pricelist.findOne);

  // Update a Pricelist with id
  /**
   * @swagger
   * /api/pricelists/{id}:
   *   put:
   *     summary: "Изменить список цен по id"
   *     tags: [Pricelists]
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
   *             $ref: '#/components/schemas/Pricelist'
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
  router.put("/:id", pricelist.update);

  // Delete a Pricelist with id
  /**
   * @swagger
   * /api/pricelists/{id}:
   *   delete:
   *     summary: "Удалить список цен по id"
   *     tags: [Pricelists]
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
  router.delete("/:id", pricelist.delete);

  // Delete all Pricelist
  /**
   * @swagger
   * /api/pricelists:
   *   delete:
   *     summary: "Удалить все записи (списков цен)"
   *     tags: [Pricelists]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", pricelist.deleteAll);

  app.use('/api/pricelists', router);
  console.log('router for /api/pricelists initialized');
};
