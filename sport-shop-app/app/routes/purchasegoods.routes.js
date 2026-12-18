module.exports = app => {
  const purchasegoods = require("../controllers/purchasegoods.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PurchaseGoods:
   *       type: object
   *       required: [amount, purchaseId, goods]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           description: "Идентификатор (PK)"
   *           example: 1
   *         amount:
   *           type: integer
   *           minimum: 1
   *           description: "Количество (> 0)"
   *           example: 2
   *         purchaseId:
   *           type: integer
   *           description: "Номер продажи (FK)"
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

  // Create a new PurchaseGoods
  /**
   * @swagger
   * /api/purchasegoods:
   *   post:
   *     summary: "Создать позицию чека"
   *     tags: [PurchaseGoods]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PurchaseGoods'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PurchaseGoods'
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
  router.post("/", purchasegoods.create);

  // Retrieve all PurchaseGoods
  /**
   * @swagger
   * /api/purchasegoods:
   *   get:
   *     summary: "Получить список позиций чека"
   *     tags: [PurchaseGoods]
   *     responses:
   *       "200":
   *         description: "Список записей"
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PurchaseGoods'
   */
  router.get("/", purchasegoods.findAll);

  // Retrieve a single PurchaseGoods with id
  /**
   * @swagger
   * /api/purchasegoods/{id}:
   *   get:
   *     summary: "Получить позицию чека по id"
   *     tags: [PurchaseGoods]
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
   *               $ref: '#/components/schemas/PurchaseGoods'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", purchasegoods.findOne);

  // Update a PurchaseGoods with id
  /**
   * @swagger
   * /api/purchasegoods/{id}:
   *   put:
   *     summary: "Изменить позицию чека по id"
   *     tags: [PurchaseGoods]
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
   *             $ref: '#/components/schemas/PurchaseGoods'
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
  router.put("/:id", purchasegoods.update);

  // Delete a PurchaseGoods with id
  /**
   * @swagger
   * /api/purchasegoods/{id}:
   *   delete:
   *     summary: "Удалить позицию чека по id"
   *     tags: [PurchaseGoods]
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
  router.delete("/:id", purchasegoods.delete);

  // Delete all PurchaseGoods
  /**
   * @swagger
   * /api/purchasegoods:
   *   delete:
   *     summary: "Удалить все записи (позиций чека)"
   *     tags: [PurchaseGoods]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", purchasegoods.deleteAll);

  app.use('/api/purchasegoods', router);
  console.log('router for /api/purchasegoods initialized');
};
