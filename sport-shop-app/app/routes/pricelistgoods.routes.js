module.exports = app => {
  const pricelistgoods = require("../controllers/pricelistgoods.controller.js");

  var router = require("express").Router();

  // Create a new PricelistGoods
  router.post("/", pricelistgoods.create);

  // Retrieve all PricelistGoods
  router.get("/", pricelistgoods.findAll);

  // Retrieve a single PricelistGoods with id
  router.get("/:id", pricelistgoods.findOne);

  // Update a PricelistGoods with id
  router.put("/:id", pricelistgoods.update);

  // Delete a PricelistGoods with id
  router.delete("/:id", pricelistgoods.delete);

  // Delete all PricelistGoods
  router.delete("/", pricelistgoods.deleteAll);

  app.use('/api/pricelistgoods', router);
  console.log('router for /api/pricelistgoods initialized');
};
