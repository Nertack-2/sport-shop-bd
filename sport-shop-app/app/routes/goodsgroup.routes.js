module.exports = app => {
  const goodsgroup = require("../controllers/goodsgroup.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     GoodsGroup:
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
   *           description: "Название категории (AK)"
   *           example: "Мячи футбольные"
   *         description:
   *           type: string
   *           description: "Описание"
   *           example: "Мячи для футбола и мини-футбола"
   *         baseGoodsGroup:
   *           type: integer
   *           nullable: true
   *           description: "Код родительской категории (FK)"
   *           example: 2
   *         createdAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   *         updatedAt:
   *           type: string
   *           format: date-time
   *           readOnly: true
   *     Message:
   *       type: object
   *       properties:
   *         message:
   *           type: string
   *           example: Операция выполнена успешно
   */

  // Create a new GoodsGroup
  /**
   * @swagger
   * /api/goodsgroups:
   *   post:
   *     summary: "Создать категорию товара"
   *     tags: [GoodsGroups]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/GoodsGroup'
   *     responses:
   *       "200":
   *         description: "Запись создана"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/GoodsGroup'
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
  router.post("/", goodsgroup.create);

  // Retrieve all GoodsGroup
  /**
   * @swagger
   * /api/goodsgroups:
   *   get:
   *     summary: "Получить список категорий"
   *     tags: [GoodsGroups]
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
   *                 $ref: '#/components/schemas/GoodsGroup'
   */
  router.get("/", goodsgroup.findAll);

  // Retrieve a single GoodsGroup with id
  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   get:
   *     summary: "Получить категорию товара по id"
   *     tags: [GoodsGroups]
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
   *               $ref: '#/components/schemas/GoodsGroup'
   *       "404":
   *         description: "Запись не найдена"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id", goodsgroup.findOne);

  // Update a GoodsGroup with id
  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   put:
   *     summary: "Изменить категорию товара по id"
   *     tags: [GoodsGroups]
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
   *             $ref: '#/components/schemas/GoodsGroup'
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
  router.put("/:id", goodsgroup.update);

  // Delete a GoodsGroup with id
  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   delete:
   *     summary: "Удалить категорию товара по id"
   *     tags: [GoodsGroups]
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
  router.delete("/:id", goodsgroup.delete);

  // Delete all GoodsGroup
  /**
   * @swagger
   * /api/goodsgroups:
   *   delete:
   *     summary: "Удалить все записи (категорий)"
   *     tags: [GoodsGroups]
   *     responses:
   *       "200":
   *         description: "Число удалённых записей"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.delete("/", goodsgroup.deleteAll);

  // Получить все товары категории (ЛР12)
  /**
   * @swagger
   * /api/goodsgroups/{id}/goods:
   *   get:
   *     summary: "Получить все товары категории"
   *     tags: [GoodsGroups]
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
   *                 $ref: '#/components/schemas/Goods'
   *       "500":
   *         description: "Ошибка БД"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.get("/:id/goods", goodsgroup.getGoods);

  app.use('/api/goodsgroups', router);
  console.log('router for /api/goodsgroups initialized');
};
