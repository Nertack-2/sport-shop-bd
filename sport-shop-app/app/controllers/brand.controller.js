const db = require("../models");
const Brand = db.brand;
const Op = db.Sequelize.Op;

// Create and Save a new Brand
exports.create = (req, res) => {
  // Validate request
  if (req.body.name === undefined || req.body.name === null || req.body.name === "") {
    res.status(400).send({
      message: "Поле name не может быть пустым!"
    });
    return;
  }

  // Create a Brand
  const brandItem = {
    name: req.body.name,
    country: req.body.country,
    site: req.body.site
  };

  // Save Brand in the database
  Brand.create(brandItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Brand."
      });
    });
};

// Retrieve all Brand from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Brand.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Brand."
      });
    });
};

// Find a single Brand with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Brand.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Brand with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Brand with id=" + id
      });
    });
};

// Update a Brand by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Brand.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Brand was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Brand with id=${id}. Maybe Brand was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Brand with id=" + id
      });
    });
};

// Delete a Brand with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Brand.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Brand was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Brand with id=${id}. Maybe Brand was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Brand with id=" + id
      });
    });
};

// Delete all Brand from the database.
exports.deleteAll = (req, res) => {
  Brand.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Brand were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Brand."
      });
    });
};

// ===== ЛР12: нестандартные запросы =====
const { QueryTypes } = require('sequelize');

// 9. Goods count and price range by brand: /api/brands/:id/stats
exports.getStats = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT b.name, COUNT(DISTINCT g.id) AS goods_count, ' +
    'MIN(plg.price) AS min_price, MAX(plg.price) AS max_price ' +
    'FROM brands b ' +
    'LEFT JOIN goods g ON g.brand_id = b.id ' +
    'LEFT JOIN pricelistgoods plg ON plg.goods = g.id ' +
    'WHERE b.id = :id ' +
    'GROUP BY b.name', {
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send(result[0] || {});
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting brand stats."
      });
    });
};
