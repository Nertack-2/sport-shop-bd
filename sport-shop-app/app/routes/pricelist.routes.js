module.exports = app => {
  const pricelist = require("../controllers/pricelist.controller.js");

  var router = require("express").Router();

  // Create a new Pricelist
  router.post("/", pricelist.create);

  // Retrieve all Pricelist
  router.get("/", pricelist.findAll);

  // Retrieve a single Pricelist with id
  router.get("/:id", pricelist.findOne);

  // Update a Pricelist with id
  router.put("/:id", pricelist.update);

  // Delete a Pricelist with id
  router.delete("/:id", pricelist.delete);

  // Delete all Pricelist
  router.delete("/", pricelist.deleteAll);

  app.use('/api/pricelists', router);
  console.log('router for /api/pricelists initialized');
};
