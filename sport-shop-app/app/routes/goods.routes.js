module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  var router = require("express").Router();

  // Create a new Goods
  router.post("/", goods.create);

  // Retrieve all Goods
  router.get("/", goods.findAll);

  // Поиск товаров по виду спорта
  router.get("/search/bysport", goods.findBySport);

  // Retrieve a single Goods with id
  router.get("/:id", goods.findOne);

  // Update a Goods with id
  router.put("/:id", goods.update);

  // Delete a Goods with id
  router.delete("/:id", goods.delete);

  // Delete all Goods
  router.delete("/", goods.deleteAll);

  // Получить название категории товара (ЛР12)
  router.get("/:id/goodsgroupname", goods.getGoodsGroupName);

  // Получить категорию товара целиком (ЛР12)
  router.get("/:id/goodsgroup", goods.getGoodsGroup);

  // Получить бренд товара (ЛР12)
  router.get("/:id/brand", goods.getBrand);

  // Получить текущую (последнюю) цену товара (ЛР12)
  router.get("/:id/price", goods.getCurrentPrice);

  app.use('/api/goods', router);
  console.log('router for /api/goods initialized');
};
