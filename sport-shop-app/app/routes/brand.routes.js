module.exports = app => {
  const brand = require("../controllers/brand.controller.js");

  var router = require("express").Router();

  // Create a new Brand
  router.post("/", brand.create);

  // Retrieve all Brand
  router.get("/", brand.findAll);

  // Retrieve a single Brand with id
  router.get("/:id", brand.findOne);

  // Update a Brand with id
  router.put("/:id", brand.update);

  // Delete a Brand with id
  router.delete("/:id", brand.delete);

  // Delete all Brand
  router.delete("/", brand.deleteAll);

  // Статистика бренда: число товаров, мин. и макс. цена (ЛР12)
  router.get("/:id/stats", brand.getStats);

  app.use('/api/brands', router);
  console.log('router for /api/brands initialized');
};
