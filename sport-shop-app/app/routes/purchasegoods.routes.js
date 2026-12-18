module.exports = app => {
  const purchasegoods = require("../controllers/purchasegoods.controller.js");

  var router = require("express").Router();

  // Create a new PurchaseGoods
  router.post("/", purchasegoods.create);

  // Retrieve all PurchaseGoods
  router.get("/", purchasegoods.findAll);

  // Retrieve a single PurchaseGoods with id
  router.get("/:id", purchasegoods.findOne);

  // Update a PurchaseGoods with id
  router.put("/:id", purchasegoods.update);

  // Delete a PurchaseGoods with id
  router.delete("/:id", purchasegoods.delete);

  // Delete all PurchaseGoods
  router.delete("/", purchasegoods.deleteAll);

  app.use('/api/purchasegoods', router);
  console.log('router for /api/purchasegoods initialized');
};
