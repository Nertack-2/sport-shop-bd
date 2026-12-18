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
