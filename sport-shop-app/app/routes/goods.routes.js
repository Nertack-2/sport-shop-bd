module.exports = app => {
  const goods = require("../controllers/goods.controller.js");

  var router = require("express").Router();

  // Create a new Goods
  router.post("/", goods.create);

  // Retrieve all Goods
  router.get("/", goods.findAll);

  // Retrieve a single Goods with id
  router.get("/:id", goods.findOne);

  // Update a Goods with id
  router.put("/:id", goods.update);

  // Delete a Goods with id
  router.delete("/:id", goods.delete);

  // Delete all Goods
  router.delete("/", goods.deleteAll);

  app.use('/api/goods', router);
  console.log('router for /api/goods initialized');
};
