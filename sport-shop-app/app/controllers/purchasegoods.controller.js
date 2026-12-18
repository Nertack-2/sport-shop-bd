const db = require("../models");
const PurchaseGoods = db.purchaseGoods;
const Op = db.Sequelize.Op;

// Create and Save a new PurchaseGoods
exports.create = (req, res) => {
  // Validate request
  if (req.body.amount === undefined || req.body.amount === null || req.body.amount === "") {
    res.status(400).send({
      message: "Поле amount не может быть пустым!"
    });
    return;
  }

  // Create a PurchaseGoods
  const purchaseGoodsItem = {
    amount: req.body.amount,
    purchaseId: req.body.purchaseId,
    goods: req.body.goods
  };

  // Save PurchaseGoods in the database
  PurchaseGoods.create(purchaseGoodsItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the PurchaseGoods."
      });
    });
};

// Retrieve all PurchaseGoods from the database.
exports.findAll = (req, res) => {
  var condition = null;

  PurchaseGoods.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving PurchaseGoods."
      });
    });
};

// Find a single PurchaseGoods with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  PurchaseGoods.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find PurchaseGoods with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving PurchaseGoods with id=" + id
      });
    });
};

// Update a PurchaseGoods by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  PurchaseGoods.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PurchaseGoods was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update PurchaseGoods with id=${id}. Maybe PurchaseGoods was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating PurchaseGoods with id=" + id
      });
    });
};

// Delete a PurchaseGoods with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  PurchaseGoods.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PurchaseGoods was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete PurchaseGoods with id=${id}. Maybe PurchaseGoods was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete PurchaseGoods with id=" + id
      });
    });
};

// Delete all PurchaseGoods from the database.
exports.deleteAll = (req, res) => {
  PurchaseGoods.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} PurchaseGoods were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all PurchaseGoods."
      });
    });
};
