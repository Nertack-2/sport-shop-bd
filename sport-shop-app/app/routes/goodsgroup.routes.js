module.exports = app => {
  const goodsgroup = require("../controllers/goodsgroup.controller.js");

  var router = require("express").Router();

  // Create a new GoodsGroup
  router.post("/", goodsgroup.create);

  // Retrieve all GoodsGroup
  router.get("/", goodsgroup.findAll);

  // Retrieve a single GoodsGroup with id
  router.get("/:id", goodsgroup.findOne);

  // Update a GoodsGroup with id
  router.put("/:id", goodsgroup.update);

  // Delete a GoodsGroup with id
  router.delete("/:id", goodsgroup.delete);

  // Delete all GoodsGroup
  router.delete("/", goodsgroup.deleteAll);

  // Получить все товары категории (ЛР12)
  router.get("/:id/goods", goodsgroup.getGoods);

  app.use('/api/goodsgroups', router);
  console.log('router for /api/goodsgroups initialized');
};
