const db = require("../models");
const Purchase = db.purchase;
const Op = db.Sequelize.Op;

// Create and Save a new Purchase
exports.create = (req, res) => {
  // Validate request
  if (req.body.priceList === undefined || req.body.priceList === null || req.body.priceList === "") {
    res.status(400).send({
      message: "Поле priceList не может быть пустым!"
    });
    return;
  }

  // Create a Purchase
  const purchaseItem = {
    purchaseDate: req.body.purchaseDate,
    invoiceDate: req.body.invoiceDate,
    paymentDate: req.body.paymentDate,
    receiptDate: req.body.receiptDate,
    priceList: req.body.priceList
  };

  // Save Purchase in the database
  Purchase.create(purchaseItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Purchase."
      });
    });
};

// Retrieve all Purchase from the database.
exports.findAll = (req, res) => {
  var condition = null;

  Purchase.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Purchase."
      });
    });
};

// Find a single Purchase with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Purchase.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Purchase with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Purchase with id=" + id
      });
    });
};

// Update a Purchase by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Purchase.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Purchase was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Purchase with id=${id}. Maybe Purchase was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Purchase with id=" + id
      });
    });
};

// Delete a Purchase with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Purchase.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Purchase was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Purchase with id=${id}. Maybe Purchase was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Purchase with id=" + id
      });
    });
};

// Delete all Purchase from the database.
exports.deleteAll = (req, res) => {
  Purchase.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Purchase were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Purchase."
      });
    });
};

// ===== ЛР12: нестандартные запросы =====
const { QueryTypes } = require('sequelize');

// 7. Get items of the purchase (receipt): /api/purchases/:id/items
exports.getItems = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT g.article, g.name, pg.amount, plg.price, (pg.amount * plg.price) AS sum ' +
    'FROM purchasegoods pg ' +
    'JOIN purchases p ON p.id = pg.purchase_id ' +
    'JOIN goods g ON g.id = pg.goods ' +
    'JOIN pricelistgoods plg ON plg.goods = pg.goods AND plg.price_list = p.price_list ' +
    'WHERE pg.purchase_id = :id ' +
    'ORDER BY g.name', {
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send(result);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting purchase items."
      });
    });
};

// 8. Get total sum of the purchase: /api/purchases/:id/total
exports.getTotal = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT p.id, p.purchase_date, COALESCE(SUM(pg.amount * plg.price), 0) AS total ' +
    'FROM purchases p ' +
    'LEFT JOIN purchasegoods pg ON pg.purchase_id = p.id ' +
    'LEFT JOIN pricelistgoods plg ON plg.goods = pg.goods AND plg.price_list = p.price_list ' +
    'WHERE p.id = :id ' +
    'GROUP BY p.id, p.purchase_date', {
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      if (result.length) res.send(result[0]);
      else res.status(404).send({ message: `Purchase id=${id} not found.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting purchase total."
      });
    });
};
