module.exports = app => {
  const pricelistgoods = require("../controllers/pricelistgoods.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PricelistGoods:
   *       type: object
   *       required: [price, priceList, goods]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         price:
   *           type: number
   *           description: "Цена"
   *           example: 4990.0
   *         priceList:
   *           type: integer
   *           description: "Номер списка цен (FK)"
   *           example: 1
   *         goods:
   *           type: integer
   *           description: "Код товара (FK)"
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

  // Create a new PricelistGoods
  /**
   * @swagger
   * /api/pricelistgoods:
   *   post:
   *     summary: "Создать товар в списке цен"
   *     tags: [PricelistGoods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PricelistGoods'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PricelistGoods'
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
  router.post("/", pricelistgoods.create);

  // Retrieve all PricelistGoods
  /**
   * @swagger
   * /api/pricelistgoods:
   *   get:
   *     summary: "Получить список товаров в списках цен"
   *     tags: [PricelistGoods]
   *     responses:
   *       "200":
   *         description: "Список записей"
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PricelistGoods'
   */
  router.get("/", pricelistgoods.findAll);

  // Retrieve a single PricelistGoods with id
  /**
   * @swagger
   * /api/pricelistgoods/{id}:
   *   get:
   *     summary: "Получить товар в списке цен по id"
   *     tags: [PricelistGoods]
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
   *               $ref: '#/components/schemas/PricelistGoods'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", pricelistgoods.findOne);

  // Update a PricelistGoods with id
  /**
   * @swagger
   * /api/pricelistgoods/{id}:
   *   put:
   *     summary: "Изменить товар в списке цен по id"
   *     tags: [PricelistGoods]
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
   *             $ref: '#/components/schemas/PricelistGoods'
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
  router.put("/:id", pricelistgoods.update);

  // Delete a PricelistGoods with id
  /**
   * @swagger
   * /api/pricelistgoods/{id}:
   *   delete:
   *     summary: "Удалить товар в списке цен по id"
   *     tags: [PricelistGoods]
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
  router.delete("/:id", pricelistgoods.delete);

  // Delete all PricelistGoods
  /**
   * @swagger
   * /api/pricelistgoods:
   *   delete:
   *     summary: "Удалить все записи (товаров в списках цен)"
   *     tags: [PricelistGoods]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", pricelistgoods.deleteAll);

  app.use('/api/pricelistgoods', router);
  console.log('router for /api/pricelistgoods initialized');
};
