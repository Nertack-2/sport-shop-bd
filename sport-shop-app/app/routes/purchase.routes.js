module.exports = app => {
  const purchase = require("../controllers/purchase.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Purchase:
   *       type: object
   *       required: [purchaseDate, invoiceDate, priceList]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         purchaseDate:
   *           type: string
   *           format: date
   *           description: "Дата продажи"
   *           example: "2026-12-10"
   *         invoiceDate:
   *           type: string
   *           format: date-time
   *           description: "Время выписки чека"
   *           example: "2026-12-10T10:00:00"
   *         paymentDate:
   *           type: string
   *           format: date-time
   *           nullable: true
   *           description: "Время оплаты (не позднее 1 ч после выписки)"
   *           example: "2026-12-10T10:05:00"
   *         receiptDate:
   *           type: string
   *           format: date-time
   *           nullable: true
   *           description: "Время получения товара"
   *           example: "2026-12-10T10:10:00"
   *         priceList:
   *           type: integer
   *           description: "Номер списка цен (FK)"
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

  // Create a new Purchase
  /**
   * @swagger
   * /api/purchases:
   *   post:
   *     summary: "Создать продажу"
   *     tags: [Purchases]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Purchase'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Purchase'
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
  router.post("/", purchase.create);

  // Retrieve all Purchase
  /**
   * @swagger
   * /api/purchases:
   *   get:
   *     summary: "Получить список продаж"
   *     tags: [Purchases]
   *     responses:
   *       "200":
   *         description: "Список записей"
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Purchase'
   */
  router.get("/", purchase.findAll);

  // Retrieve a single Purchase with id
  /**
   * @swagger
   * /api/purchases/{id}:
   *   get:
   *     summary: "Получить продажу по id"
   *     tags: [Purchases]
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
   *               $ref: '#/components/schemas/Purchase'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", purchase.findOne);

  // Update a Purchase with id
  /**
   * @swagger
   * /api/purchases/{id}:
   *   put:
   *     summary: "Изменить продажу по id"
   *     tags: [Purchases]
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
   *             $ref: '#/components/schemas/Purchase'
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
  router.put("/:id", purchase.update);

  // Delete a Purchase with id
  /**
   * @swagger
   * /api/purchases/{id}:
   *   delete:
   *     summary: "Удалить продажу по id"
   *     tags: [Purchases]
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
  router.delete("/:id", purchase.delete);

  // Delete all Purchase
  /**
   * @swagger
   * /api/purchases:
   *   delete:
   *     summary: "Удалить все записи (продаж)"
   *     tags: [Purchases]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", purchase.deleteAll);

  // Состав чека: товары, количество, цена, сумма (ЛР12)
  /**
   * @swagger
   * /api/purchases/{id}/items:
   *   get:
   *     summary: "Состав чека: товары, количество, цена, сумма"
   *     tags: [Purchases]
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
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   article: {type: string, example: ADI-UCL-5}
   *                   name: {type: string, example: Мяч футбольный Adidas UCL}
   *                   amount: {type: integer, example: 2}
   *                   price: {type: string, example: '4990.00'}
   *                   sum: {type: string, example: '9980.00'}
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/items", purchase.getItems);

  // Итоговая сумма чека (ЛР12)
  /**
   * @swagger
   * /api/purchases/{id}/total:
   *   get:
   *     summary: "Итоговая сумма чека"
   *     tags: [Purchases]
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
   *                 id: {type: integer, example: 1}
   *                 purchase_date: {type: string, format: date, example: '2026-12-10'}
   *                 total: {type: string, example: '9980.00'}
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/total", purchase.getTotal);

  app.use('/api/purchases', router);
  console.log('router for /api/purchases initialized');
};
